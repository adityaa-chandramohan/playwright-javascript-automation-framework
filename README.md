# playwright-javascript-automation-framework

A production-grade Playwright automation framework with TypeScript, Page Object Model, BrowserStack cross-browser matrix, Azure DevOps multi-stage pipeline, and Allure reporting. Built as a reference implementation for enterprise-scale UI and API test automation.

---

## Features

- **Page Object Model** — clean separation of locators from test logic; reusable page classes across suites
- **Custom fixtures** — browser context setup, auth state caching, per-test screenshots on failure
- **Cross-browser matrix** — Chromium, Firefox, WebKit via Playwright; BrowserStack for real-device cloud runs
- **API testing suite** — REST API tests alongside UI tests in the same framework using Playwright's `request` context
- **Allure reporting** — rich HTML reports with step-level detail, screenshots, and history trends
- **Azure DevOps pipeline** — multi-stage YAML pipeline with parallel browser execution and artifact publishing

---

## Project Structure

```
playwright-javascript-automation-framework/
├── pages/                    # Page Object classes
├── tests/
│   ├── e2e/                  # End-to-end UI tests
│   └── api/                  # API integration tests
├── fixtures/                 # Custom Playwright fixtures
├── utils/                    # Shared helpers (wait helpers, data builders, etc.)
├── config/                   # Environment configs
├── reporters/                # Custom reporter config
├── playwright.config.ts      # Main Playwright config (projects, retries, etc.)
├── browserstack.yml          # BrowserStack Automate config
├── tsconfig.json
└── package.json
```

---

## Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Install

```bash
git clone https://github.com/adityaa-chandramohan/playwright-javascript-automation-framework.git
cd playwright-javascript-automation-framework
npm install
npx playwright install
```

### Run tests

```bash
# All tests
npm test

# By browser
npm run test:chrome
npm run test:firefox
npm run test:webkit

# By scope
npm run test:e2e
npm run test:api

# By tag
npm run test:smoke
npm run test:regression

# BrowserStack cloud
npm run test:browserstack
```

### Reports

```bash
npm run allure:generate    # Generate Allure HTML report
npm run allure:open        # Open in browser
npm run allure:serve       # Serve live from allure-results
```

---

## Azure DevOps Pipeline

The included `azure-pipelines.yml` defines a multi-stage pipeline:

1. **Install** — `npm ci` + `playwright install`
2. **Test** — parallel matrix across Chrome, Firefox, WebKit
3. **Report** — Allure report generated and published as pipeline artifact

Reusable pipeline templates in `config/` can be imported into existing Azure DevOps projects.

---

## BrowserStack

Configure real-device and cross-browser runs by setting credentials in environment variables:

```bash
export BROWSERSTACK_USERNAME=your_username
export BROWSERSTACK_ACCESS_KEY=your_key
npm run test:browserstack
```

Browser/OS matrix is defined in `browserstack.yml`.

---

## Stack

- **Playwright** — browser automation and API testing
- **TypeScript** — type-safe test code
- **Allure** — HTML test reporting with history
- **BrowserStack Automate** — cloud cross-browser execution
- **Azure DevOps** — CI/CD pipeline and artifact management

---

## Author

**Aditya S. Chandramohan** — Senior Test Manager · Test Architect · GenAI QA Lead  
[GitHub](https://github.com/adityaa-chandramohan) · [LinkedIn](https://linkedin.com/in/adityaa-chandramohan)
