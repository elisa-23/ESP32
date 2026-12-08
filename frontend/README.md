# Signal — Traffic Monitor

A read-only Nuxt 4 dashboard built with Vue, TypeScript, and Tailwind CSS for the ESP32 traffic-light telemetry API.

## Requirements

- Node.js 22.12 or newer (the project is pinned to Nuxt 4.3.1 for compatibility with the current Node 22.18 runtime).
- npm.

## Run locally

1. In `backend/`, start Django with `python manage.py runserver` if you want to test Live device mode.
2. Start the MQTT listener with `python manage.py mqtt_listener` when the ESP32 is available.
3. In `frontend/`, run `npm install` and then `npm run dev`.
4. Open the local URL printed by Nuxt (usually http://localhost:3000).

During development, Nuxt's Vite dev proxy sends `/api/**` requests to Django at `http://127.0.0.1:8000`. Configure `DJANGO_API_TARGET` in `.env` to change the dev proxy target. No custom Nuxt server route is used. For a deployed frontend, either route `/api/**` to Django with your hosting platform's reverse proxy, or set `NUXT_PUBLIC_BACKEND` to a browser-accessible Django origin and configure Django CORS for that origin. Leave it empty for same-origin development. Set `NUXT_PUBLIC_API_URL` to change the endpoint path; the default is `/api/device-state/device-state/`. See `.env.example` for defaults.

## Dashboard modes

- **Demo** cycles sample signal states locally and requires no backend or hardware.
- **Live device** is the initial mode. It connects to Django on page load, polls the configured API every three seconds, and displays actual readings only. API errors and empty device lists are shown directly; the dashboard never substitutes simulated readings in Live mode. Use **Demo** when Django/hardware is unavailable.

The dashboard is read-only because the current backend and firmware do not provide an end-to-end command route.

API responses are normalized to only the device ID, two light values, and update timestamp needed by the UI. Telemetry is kept in memory while the page is open and is not written to browser storage or cached.

## Project layout

- `app/pages/`: Nuxt file-based routes.
- `app/components/`: reusable Vue UI components.
- `app/stores/`: Pinia dashboard state and polling actions.
- `app/utils/fetch.ts`: centralized Django API fetch and response validation.
- `app/utils/`: shared formatting and signal-state helpers.
- `app/types/`: shared TypeScript data types.
- `app/assets/css/`: Tailwind CSS entry point and design tokens.
- `nuxt.config.ts`: Nuxt, Tailwind, API proxy, and runtime configuration.

There is one page and one shared shell, so no custom `layouts/` directory is needed.

## Quality checks

- `npm run typecheck` runs Nuxt's Vue-aware TypeScript checker.
- `npm run build` type-checks and creates the production build.

This frontend intentionally does not use ESLint. Keep validation to Nuxt's TypeScript checks and production build unless the project owner changes this convention.
