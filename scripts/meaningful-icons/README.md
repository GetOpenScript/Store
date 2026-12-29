# Meaningful Icons for GitHub

Replaces GitHub's generic file and folder icons with Material icons that show what each file is.

![A repository's file list with Material icons](screenshot.png)

- Recognizes file names, extensions, folders, submodules, symlinks and GitHub Actions workflows.
- Works in file lists, the file tree and release downloads.
- Follows GitHub's light and dark themes, and keeps working as you move between pages.
- Downloads only the icons a page needs, then keeps them in the script's own storage.

## Where the icons come from

The icons are the unmodified files of the [`material-icon-theme` 5.41.0](https://www.npmjs.com/package/material-icon-theme/v/5.41.0) npm package. They load from this script's own folder, with the same package on jsDelivr as a fallback.

Based on [Material Icons for GitHub](https://github.com/material-extensions/material-icons-browser-extension) and [Material Icon Theme](https://github.com/material-extensions/vscode-material-icon-theme), both under the [MIT License](LICENSE-MIT.txt). Many of the icons come from Material Design Icons and Material Symbols, which generally use the [Apache License 2.0](LICENSE-APACHE-2.0.txt). Logos belong to their owners and may have their own terms.
