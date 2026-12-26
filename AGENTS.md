# Yash's portfolio

Next.js (App Router), Tailwind 4 and MDX. Dark only. Yash is a full stack engineer who graduated in 2026.

## Where things are

- `content/site.ts`: all home page text and links
- `content/projects/*.mdx`: one file per project; the file name is the address
- `src/components/`: `Flow` (steps) and `Shot` (screenshot) can be used inside MDX
- `DESIGN.md`: read it before changing how anything looks
- `CONTENT-TODO.md`: open questions about facts and permissions

## Rules

1. Never invent a fact, number, user count or result. If something is missing, ask Yash. If he is not sure, leave it out.
2. Describe only what the code really does. Say which part Yash built when others worked on it.
3. Never put a phone number, password, key, client data or private screenshot in this repo.
4. A project stays `draft: true` until its facts and permissions are confirmed.
5. Write in plain first person: short sentences, no "passionate", "seamless" or "cutting-edge".
6. Text changes go in `content/`, not in components.
7. MDX props must be plain strings. `{...}` expressions are removed by the MDX renderer.
8. Run `npm run check` before saying a change is done, and report what it printed.
9. Commit or push only when Yash asks.

## The is-a.dev domain

The is-a.dev maintainers do not accept AI-generated pull requests. Do not write the registration files, fork their repo, or open the pull request. You may explain their documentation. Yash writes and submits it himself. See `START-HERE.md`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
