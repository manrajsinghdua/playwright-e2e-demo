# Playwright E2E Demo

End-to-end test automation project using [Playwright](https://playwright.dev/) and TypeScript, targeting the public demo site [SauceDemo](https://www.saucedemo.com).

## Project Structure

```
playwright-e2e-demo/
├── pages/                    # Page Object Models
│   ├── login.page.ts
│   ├── inventory.page.ts
│   ├── cart.page.ts
│   └── checkout.page.ts
├── tests/                    # Test files
│   ├── login.spec.ts         # 7 tests
│   ├── inventory.spec.ts     # 8 tests
│   ├── cart.spec.ts          # 4 tests
│   └── checkout-e2e.spec.ts  # 4 tests
├── utils/
│   └── test-data.ts          # Shared test data & constants
├── playwright.config.ts      # Playwright configuration
├── tsconfig.json             # TypeScript configuration
├── azure-pipelines.yml       # Azure DevOps CI/CD pipeline
└── package.json
```

## Test Coverage (23 tests)

| Suite         | Tests | Description                                           |
|---------------|-------|-------------------------------------------------------|
| Login         | 7     | Valid login, invalid credentials, locked user, empty fields, dismiss error, logout |
| Inventory     | 8     | Item display, add/remove items, all 4 sort options    |
| Cart          | 4     | View items, remove item, continue shopping, empty cart |
| Checkout E2E  | 4     | Full purchase, validation, cancel, single item purchase |

## Setup

```bash
npm install
npx playwright install --with-deps
```

## Running Tests

```bash
# Run all tests (all browsers)
npm test

# Run in headed mode
npm run test:headed

# Run with Playwright UI
npm run test:ui

# Run specific browser
npm run test:chromium
npm run test:firefox
npm run test:webkit

# Open HTML report
npm run test:report
```

## Configuration

- **Base URL:** https://www.saucedemo.com
- **Browsers:** Chromium, Firefox, WebKit, Mobile Chrome (Pixel 5)
- **Screenshots:** On failure
- **Video:** Retained on failure
- **Trace:** On first retry
- **Reporters:** List (console) + HTML

## Test Credentials

| User            | Username              | Password      |
|-----------------|-----------------------|---------------|
| Standard        | standard_user         | secret_sauce  |
| Locked          | locked_out_user       | secret_sauce  |

## CI/CD

The `azure-pipelines.yml` file defines a pipeline that:
1. Installs Node.js dependencies
2. Installs Playwright browsers with system dependencies
3. Runs all tests
4. Publishes JUnit test results
5. Publishes the HTML report and test artifacts
