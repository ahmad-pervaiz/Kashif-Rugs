# Kashif Rugs

React storefront and Express/MongoDB API for handmade rugs. Checkout submits an order request for store confirmation; online payments are not implemented.

## Project structure

```text
backend/
  middleware/       Admin sessions, upload validation, rate limits
  models/           Rugs, orders and moderated reviews
  routes/           Authentication, catalog, orders and reviews
  scripts/          Private admin account setup
  test/             Node HTTP and model regression tests
  server.js         API, database connection and health endpoint
frontend/
  src/components/   Shared storefront and admin controls
  src/context/      Persistent shopping bag
  src/pages/        Storefront, checkout and administration
  src/services/     API clients and image URLs
  tests/            Playwright browser flows
  public/           Bundled storefront photos and favicon
.github/            Dependabot and pull request template
docs/               Implementation status, admin setup and UI verification
compose.yaml        Persistent local MongoDB
```

## Run locally

Use Node 22 and npm. From the repository root:

```bash
npm ci
npm ci --prefix backend
npm ci --prefix frontend
```

Create `backend/.env` and `frontend/.env` from their `.env.example` files if they do not already exist. Keep existing credentials intact. Then:

```bash
docker compose up -d mongodb
npm run admin:set --prefix backend -- admin@example.com
npm start
```

The admin command prompts privately for a password. Open http://localhost:5173; sign in at `/admin` to manage products and reviews. The API listens on port 5000. See [setup and troubleshooting](SETUP_GUIDE.md) and [admin configuration](docs/ADMIN_SETUP.md).

## Features

- Country/category filters, search, price sorting, galleries and local photo uploads.
- Persistent shopping bag, server-priced order requests and private order APIs.
- Moderated product reviews and email/password admin sessions.
- Responsive light/dark appearance, keyboard navigation and WhatsApp contact.

## Verification

```bash
npm test
npm run build
# First browser run: install Chromium
cd frontend
npx playwright install chromium
cd ..
npm run test:ui
```

On Linux with Chrome installed, `CHROME_PATH=/usr/bin/google-chrome npm run test:ui` avoids a browser download. Backend tests stub database calls; browser tests mock API responses. Neither suite requires real credentials or a running database. Run these checks locally before review. The prepared CI workflow is pending GitHub workflow authorization.

## Contributing and status

Use focused branches and meaningful commits; see [CONTRIBUTING.md](CONTRIBUTING.md). [Project status](docs/PROJECT_STATUS.md) distinguishes implemented work from remaining production requirements. [UI notes](docs/UI_REDESIGN.md) describe the storefront redesign.

This project is created for Kashif Rugs.
