# Cryonex Study

## Project
- Next.js App Router application using TypeScript, React, Tailwind CSS, and Supabase.
- Use `pnpm` for package management.
- Local development: `pnpm dev`.
- Available scripts: `pnpm build`, `pnpm typecheck`, and `pnpm test`.

## Maintenance
- Read relevant files and callers before editing. Keep changes focused and reuse existing patterns.
- Keep validation, accessible labels, and error handling at trust boundaries.
- Do not commit `.env` files, credentials, or personal textbook PDFs under `public/books/`.
- Do not claim that local browser storage syncs across accounts or devices.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
