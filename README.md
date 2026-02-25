# faris-tests-skeleton

E2E test scaffold with Puppeteer. Copy and adapt for your web app.

## Setup

```bash
cd faris-tests-skeleton
npm install
npm test
```

## Structure

```
faris-tests-skeleton/
├── package.json      # Dependencies + npm scripts
├── test-config.js    # baseUrl, credentials, routes, viewports
├── test-helpers.js   # initBrowser, login, navigate, screenshot, etc.
├── test_sample.js    # Sample tests
├── screenshots/      # Created on first run (screenshot on failure)
└── README.md
```

## Configuration

Edit `test-config.js`:

- **baseUrl** – Your app URL (or set `BASE_URL` env var)
- **credentials** – Login email/password (or `ADMIN_EMAIL`, `ADMIN_PASSWORD`, etc.)
- **routes** – Paths like `/login`, `/dashboard`
- **settings** – headless, timeout, viewport sizes

## Running Tests

```bash
npm test
# or
node test_sample.js
```

## Adding Your Own Tests

1. Copy patterns from `test_sample.js` (standalone or with TestHelpers).
2. Update `test-config.js` for your app.
3. Add new test files and run them with `node your-test.js`.

## Debugging

- Set `HEADLESS=false` to see the browser: `HEADLESS=false npm test`
- Screenshots are saved to `./screenshots/`
