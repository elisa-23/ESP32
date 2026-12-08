# Frontend project rules

- Use Node.js with Nuxt 4, Vue, and TypeScript for frontend application code.
- Keep Nuxt code organized under `app/`: routes in `pages/`, reusable UI in `components/`, shared state/actions in Pinia `stores/`, pure helpers and API fetch mechanisms in `utils/`, and shared types in `types/`.
- Do not create a `composables/` directory; use stores for shared application state and `utils/` for reusable pure functions.
- Keep all HTTP request/fetch code in `app/utils/fetch.ts`.
- Never persist raw Django/API payloads in browser storage, cookies, or caches. Normalize to the minimal allowlisted fields needed for display and keep those only in memory; do not use `localStorage`, `sessionStorage`, or IndexedDB for telemetry.
- Add a Nuxt layout only when the app has multiple distinct layouts; the current single-page dashboard does not need a custom layout.
- Use Tailwind CSS for styling. Put global Tailwind setup and shared design tokens in `app/assets/css/main.css`; do not add a competing CSS framework.
- Use the project-owned `AppIcon` component; do not add an icon package without asking first.
- Preserve the existing SIGNAL dashboard design, Demo/Live mode semantics, API polling behavior, accessibility, and read-only operation unless explicitly asked otherwise.
- Do not add or run ESLint. Validate changes with `npm run typecheck` and `npm run build` instead.
- Use npm commands and package scripts for project tasks; do not use npx.
- Use the existing four-space TypeScript indentation and PascalCase for Vue components/types; use camelCase for variables and functions.
