# Display Repo Info and File Sizes for GitHub

Adds the details GitHub leaves out of a repository page.

- Total size and age of the repository in the **About** sidebar. Hover over or tap either one for the exact value.
- A size beside each file, in the root and in folders.
- Commits from the past 30 days in orange.
- Keeps working as you move between pages.

## Private repositories

Add a GitHub token with read access to them as `GH_PAT`. It is only sent to `api.github.com`. A token also raises GitHub's hourly request limit.
