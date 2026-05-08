# AGENTS.md

## Cursor Cloud specific instructions

### Overview

Chatbox is a cross-platform Electron desktop AI chat client. In a headless cloud environment, the full Electron dev server (`pnpm dev`) cannot run because it requires a GPU-capable display. Use the renderer-only Vite dev server instead.

### Running the app (Cloud Agent)

Use the standalone Vite renderer config to start only the web renderer:

```bash
npx vite --config vite.renderer.config.ts
```

This starts the renderer at `http://localhost:1212/` without launching Electron. The app works as a web SPA in Chrome.

### Standard commands (from README/package.json)

| Task | Command |
|------|---------|
| Install deps | `pnpm install` |
| Lint | `pnpm lint` |
| Lint fix | `pnpm lint:fix` |
| Unit tests | `pnpm test` |
| Type check | `pnpm check` |
| Format | `pnpm format` |

### Known issues in this codebase

- `src/shared/providers/definitions/github-copilot.ts` — This file was missing from the community edition (referenced in `index.ts` but not synced from the Pro repo). A stub has been added.
- `src/renderer/packages/translation/index.ts` — Similarly missing; a no-op stub was added.
- `src/shared/oauth/index.ts` — The `OAuthIpcChannels` export was missing; a stub constant was added.
- Some unit tests have pre-existing failures (12/46 test files fail) in the `token-estimation` and other packages.
- The `zipfile` native module fails to compile but is not critical for development.
- Node.js version: `.node-version` says 22.7.0 but `vite@7.x` requires `>=22.12.0`. Use Node 22.x (latest LTS, currently 22.22.x) instead.

### Environment notes

- **Node.js**: Use Node 22.x LTS (the `.node-version` file is outdated for current dependencies)
- **Package manager**: pnpm 10.33.0 (specified in `packageManager` field)
- **No external services required** for basic dev: the app connects to remote AI APIs configured by the user
- The Electron main process references `electron-updater` which throws `ReferenceError: AppUpdater is not defined` in dev mode — this is non-critical
