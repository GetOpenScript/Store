// Writes index.json from the scripts folder. `--check` fails if it is out of date.
// usage: node build.mjs [--check] [folder]
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';

const args = process.argv.slice(2);
const root = args.find(a => a !== '--check') || import.meta.dirname;
const file = `${root}/index.json`;
const before = existsSync(file) ? readFileSync(file, 'utf8') : '';
const old = Object.fromEntries((before ? JSON.parse(before).scripts : []).map(s => [s.id, s]));
const problems = [];
const AsyncFunction = (async () => {}).constructor;

const scripts = readdirSync(`${root}/scripts`).sort().map(id => {
  const need = (ok, text) => ok || problems.push(`${id}: ${text}`);
  const path = name => `${root}/scripts/${id}/${name}`;
  need(/^[\w-]+$/.test(id), 'the folder name can only use letters, digits, - and _');
  need(existsSync(path('README.md')), 'README.md is missing');
  const code = readFileSync(path('script.os.js'), 'utf8');
  const block = code.match(/\/\/ ==UserScript==([\s\S]*?)\/\/ ==\/UserScript==/)?.[1] || '';
  const all = key => [...block.matchAll(new RegExp(`//\\s*@${key}\\s+(.*)`, 'g'))].map(m => m[1].trim());
  const secrets = all('secret').map(line => {
    const [, required, key = required, fallback = '', description = ''] = line.match(
      /^(?:(\w+)|\[(\w+)(?:=([^\]]*))?\])(?:\s+-\s+(.*))?$/,
    ) || [];
    need(key, `cannot read "@secret ${line}"`);
    return { key: key?.toUpperCase(), optional: !required, default: fallback.trim(), description: description.trim() };
  });
  const [name, version, description] = ['name', 'version', 'description'].map(key => all(key)[0]);
  const [matches, requires] = [all('match'), all('require')];
  need(name && version && description && matches.length, '@name, @version, @description and @match are required');
  requires.forEach(url => need(/^https:.*@\d+\.\d+\.\d+/.test(url), `pin an exact version in ${url}`));
  try {
    new AsyncFunction('OpenScript', 'env', code); // only parses it, nothing runs
  } catch (error) {
    need(false, error.message);
  }
  const hash = createHash('sha256').update(code).digest('hex');
  need(!old[id] || old[id].hash === hash || old[id].version !== version, 'the code changed, so raise @version');
  return { id, name, version, description, matches, requires, secrets, hash };
});

const index = `${JSON.stringify({ schema: 1, scripts }, null, 2)}\n`;
if (args.includes('--check') && index !== before) problems.push('index.json is out of date, run `node build.mjs`');
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
writeFileSync(file, index);
console.log(`${scripts.length} scripts`);
