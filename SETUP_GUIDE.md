# Development setup

Use Node 22, npm and either Docker Compose or an existing MongoDB instance. Run the installation and startup commands in [README.md](README.md#run-locally).

## Configuration

Create local environment files from the examples only when they do not already exist. Do not overwrite existing admin configuration.

| File | Variable | Purpose |
| --- | --- | --- |
| `backend/.env` | `MONGO_URI` | Database connection; local default is `mongodb://127.0.0.1:27017/kashif-rugs` |
| `backend/.env` | `PORT` | API port, default 5000 |
| `backend/.env` | `FRONTEND_ORIGIN` | Allowed storefront origin, default `http://localhost:5173` |
| `backend/.env` | `ADMIN_ACCOUNTS` | Server-only account hashes managed with `npm run admin:set --prefix backend -- admin@example.com` |
| `frontend/.env` | `VITE_API_URL` | API base URL, default `http://localhost:5000/api` |

Restart the relevant process after changing configuration. Frontend environment values are public and embedded in builds; never put passwords or account hashes there. Uploads are stored under `backend/uploads`, created by the upload middleware, and excluded from Git.

## Troubleshooting

- **Database unavailable:** start `docker compose up -d mongodb`, check `docker compose ps`, and check `http://localhost:5000/api/health`. A disconnected database produces HTTP 503. See [admin setup](docs/ADMIN_SETUP.md) for the local allocator setting.
- **Port conflict:** change backend `PORT` and frontend `VITE_API_URL` together. If changing the frontend port, also update `FRONTEND_ORIGIN`.
- **Sign-in fails:** provision an account with the private setup command and restart the backend. Sessions expire after an hour; refreshing requires signing in again.
- **Images fail:** confirm the API is reachable and the backend upload directory is writable. Preserve uploaded files when moving or restarting a deployed server.
- **Browser tests cannot launch:** install Playwright Chromium or set `CHROME_PATH` to an installed Chrome executable. The tests start their own Vite server on port 5180.

For another device on your network, set `VITE_API_URL` to the backend machine's reachable address, set `FRONTEND_ORIGIN` to the exact browser origin, and start Vite with `npm run dev --prefix frontend -- --host`. Keep this configuration limited to trusted development networks.

## Verification and deployment

Run `npm test`, `npm run build` and `npm run test:ui` from the root. The automated suites use isolated mocks; verify real database and upload behavior separately before deployment.

The frontend build is in `frontend/dist`; hosting must route client-side paths to `index.html`. Run the backend separately with its server-only environment and persistent upload storage. The development MongoDB container is localhost-only. See [project status](docs/PROJECT_STATUS.md#before-paid-public-sales) for outstanding payment, inventory and deployment work.
