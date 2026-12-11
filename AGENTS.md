# Zeynalabdin Code

- Keep the ChatGPT Sites remote `sites` and the GitHub remote `github` configured separately. Continue to use the existing Sites workflow for publishing to chatgpt.site.
- After each completed site change, run the project's available checks. At minimum, run `npm run build`, which includes the TypeScript check. Commit the verified changes and push them to `github/main` with `git push github HEAD:main`.
- Before ending a task that changes the site, verify that the commit reached GitHub. Compare `git ls-remote github refs/heads/main` with the pushed commit SHA. If the branch has advanced, confirm that the commit is in its history. Include the GitHub commit link in the final response. Report any failed check or blocked push explicitly.
- For GitHub Pages, also run `npm run build -- --base=/zeynalabdin-code/` and confirm the Pages workflow succeeds for the pushed commit. Stage only project files and exclude credentials, dependencies, build output, and temporary files.
- Preserve unrelated work and existing remote history. Resolve any upstream changes before pushing.
