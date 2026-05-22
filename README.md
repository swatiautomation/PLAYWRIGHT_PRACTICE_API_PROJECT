# Playwright API Testing Project

Automated API tests for the [Restful Booker API](https://restful-booker.herokuapp.com) using Playwright and TypeScript.

Covers full CRUD operations: create, read, update (full & partial), and delete bookings.

## Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [pnpm](https://pnpm.io/) v11+ (`npm install -g pnpm`)
- Java (optional — only required for Allure HTML reports)

## Setup

```bash
pnpm install
```

## Environment Variables

Copy `.env.example` to `.env` and fill in credentials:

```bash
cp .env.example .env
```

| Variable       | Description                         | Default                                |
| -------------- | ----------------------------------- | -------------------------------------- |
| `BASE_URL`     | API base URL                        | `https://restful-booker.herokuapp.com` |
| `API_USERNAME` | Credentials for auth token endpoint | `admin`                                |
| `API_PASSWORD` | Credentials for auth token endpoint | `password123`                          |

## Running Tests

```bash
# Run all tests
pnpm test

# Run a specific test file
pnpm exec playwright test tests/GET.spec.ts

# Run with Playwright UI mode
pnpm exec playwright test --ui
```

## Test Reports

```bash
# Generate and open Allure HTML report (requires Java)
pnpm allure:report

# Or run tests and then open report in one command
pnpm test:report
```

A plain-text summary is printed to the terminal after every run via the `list` reporter.

## Project Structure

```
tests/
├── data/          # Centralised test data
├── fixture/       # Custom Playwright fixture (api, token, bookingid)
├── lib/           # Reusable API client
├── types/         # TypeScript interfaces for request/response payloads
├── GET.spec.ts
├── GET-allBooking.spec.ts
├── POST.spec.ts
├── PUT.spec.ts
├── PATCH.spec.ts
└── DELETE.spec.ts
```

## Docker

Run the full test suite inside a container — no local Node.js or pnpm installation required.

### Quick start

```bash
docker compose up --build
```

### How it works

The [Dockerfile](Dockerfile) uses a **three-stage multi-stage build**:

| Stage    | Purpose                                                                |
| -------- | ---------------------------------------------------------------------- |
| `base`   | Node.js 22 slim + pnpm installed                                       |
| `deps`   | Installs `node_modules` — cached separately from source code           |
| `runner` | Copies deps + source, creates a non-root user, declares report volumes |

Copying `package.json` and `pnpm-lock.yaml` before the source means Docker cache reuses the installed-deps layer on pure source changes, keeping rebuilds fast.

### Accessing the report

The Allure HTML report is generated inside the container and written to `./allure-report/` on your machine via a volume mount. Open it after the run:

```bash
pnpm allure:open
```

> Allure reports require a local web server — opening `index.html` directly in a browser returns a 500 error due to browser `file://` restrictions.

### Overriding environment variables

```bash
# Pass a different API target without editing .env
BASE_URL=https://my-staging.example.com docker compose up --build
```

Or export variables before running — `docker-compose.yml` reads from the shell environment with safe defaults.

## CI/CD

Tests run automatically on every push and pull request via GitHub Actions (see [.github/workflows/playwright.yml](.github/workflows/playwright.yml)).

## Running Tests in Docker

```bash
docker compose up --build
```

1. Tests run inside the container
2. Allure HTML report is generated
3. Run `pnpm allure:open` to view results in the browser
