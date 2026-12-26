---
name: add-project
description: Add a new project to the portfolio, or change a project's card, links, order or screenshot. Use when Yash says add a project, show this repo, or change a project's details. For writing the long text, use write-project-story.
---

# Add a project

1. Ask for the repo link or local folder. Read the README, the main files and `git shortlog -sn HEAD`.
2. Ask what you can't learn from the code: who else worked on it, which part was his, whether anyone uses it, and whether he may show it. Client or company work needs permission.
3. Create `content/projects/<short-name>.mdx`:

```yaml
---
title: Name
kind: Two or three words, such as Multi-tenant SaaS
summary: One sentence on what it does for the person using it. No tech names.
year: "2026"
role: Built alone / Built with a teammate
stack: Four or five names at most
repo: ""
live: ""
cover: ""        # optional, /images/name.png
coverAlt: ""     # required with a cover; say what the picture shows
flow: Step one | Step two | Step three   # shown when there is no cover
order: 4         # lower comes first
draft: true
---
```

4. Check that the live link opens. If it only shows a login page, leave the cover empty: `flow` explains more.
5. Screenshots must be 1440x900, use made-up data and go in `public/images/`.
6. Keep `draft: true`. Drafts show in `npm run dev` and are hidden when published.
7. Continue with the `write-project-story` skill.
