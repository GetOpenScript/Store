# Meaningful Icons for GitHub

Replaces GitHub's generic file and folder icons with Material icons that show what each file is.

![A repository's file list with Material icons](screenshot.png)

- Recognizes file names, extensions, folders, submodules, symlinks and GitHub Actions workflows.
- Works in file lists, the file tree and release downloads.
- Follows GitHub's light and dark themes, and keeps working as you move between pages.
- Downloads only the icons a page needs, then keeps them in the script's own storage.

## Where the icons come from

Icons load from [GitHub.openscript](https://github.com/GetOpenScript/GitHub.openscript/tree/main/meaningful-icons), with the pinned `material-icon-theme@5.38.1` npm package on jsDelivr as a fallback.

Based on [Material Icons for GitHub](https://github.com/material-extensions/material-icons-browser-extension) and [Material Icon Theme](https://github.com/material-extensions/vscode-material-icon-theme), both under the MIT License.
