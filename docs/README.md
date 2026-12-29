# OpenScript Store

The scripts shown in the **Browse** tab of [OpenScript](https://github.com/GetOpenScript/OpenScript).

```
scripts/<id>/script.os.js   the script
scripts/<id>/README.md      shown on its page in the store
index.json                  the list OpenScript loads, made by build.mjs
```

## Add or update a script

1. Put `script.os.js` and `README.md` in `scripts/<id>/`. Images go in the same folder; the store only shows images from this repo.
2. Raise `@version` when the code changes. OpenScript updates by version.
3. Pin an exact version in each `@require`.
4. Run `node build.mjs` and commit `index.json` too.

An update that adds a site, library or secret waits for each user to accept it, even with auto-update on.
