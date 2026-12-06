# Browser client foundation

This branch adds a browser launch/build path to the existing SmallWorlds-Forever
Vue client. It does not replace the Electron desktop app.

## Run the browser client

Requirements: Node.js 20+ and npm.

```sh
npm install
cp .env.example .env
# Set VITE_API_URL to the address of your own running sw-backend instance.
npm run dev:web
```

Open http://localhost:4173. For a production bundle run `npm run build:web`;
the generated files are written to `build/web`.

The browser Vite config proxies `/api` and `/space` to `VITE_API_URL`
(default: `http://localhost:8000`). Configure the backend's CORS, cookie,
session, and trusted-origin settings for the browser deployment. Use HTTPS in
production and never put server secrets in Vite variables (all `VITE_*`
values are public in the browser bundle).

## Browser compatibility status

- Existing Vue UI, router, Pinia stores, and HTTP API calls are reused.
- `browser-bridge.js` provides localStorage-backed equivalents for the
  Electron preload storage API and basic browser window actions.
- Electron-only windows, updater behavior, Discord RPC, and desktop controls
  are not available in a browser; unsupported flows must be ported separately.
- **The current game runtime is Flash-based. Modern browsers do not support
  the bundled Pepper Flash plugin. This branch does not claim that in-space
  gameplay works in a standard browser. A supported replacement/runtime port
  is a separate required engineering task.**

## Security and deployment notes

The browser client is only one part of the system. Run the matching
SmallWorlds-Forever backend, database, and streaming services. Do not expose
development servers publicly. Rotate any sample/default credentials, use
unique production secrets, and terminate TLS at a trusted reverse proxy.

The upstream client is licensed under AGPL-3.0-or-later; preserve the license
and provide corresponding source when distributing or operating a modified
version in circumstances covered by the AGPL.
