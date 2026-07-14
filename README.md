# Playwright Test Automation Framework

A pre-configured Playwright test automation framework with support for Chromium, Firefox, and WebKit browsers, integrated with Allure reporting.

## Folder Structure

```
.
├── tests/                 # Test specifications (*.spec.js files)
├── pages/                 # Page Object Models for UI elements
├── fixtures/              # Test data and custom fixtures
├── helpers/               # Utility functions and helper modules
├── playwright.config.js   # Playwright configuration
├── package.json           # Project dependencies and scripts
└── README.md              # This file
```

- **tests/**: Contains all test files (.spec.js). Playwright automatically discovers and runs tests in this directory.
- **pages/**: Page Object Model implementations for organizing selectors and methods per page.
- **fixtures/**: Test data, mock responses, and custom Playwright fixtures.
- **helpers/**: Shared utility functions, test data factories, and helper modules.

## Installation

### Prerequisites
- Node.js 14+ and npm

### Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Install browser binaries:**
   ```bash
   npx playwright install --with-deps
   ```

   The `--with-deps` flag installs system dependencies required by the browsers.

## Running Tests

### All Tests (Headless)
Run the test suite across all configured browsers (Chromium, Firefox, WebKit):
```bash
npm test
```

### Headed Mode
Run tests with browser UI visible:
```bash
npm run test:headed
```

### Specific Browser
Run tests on a specific browser:
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### Specific Test File
Run a single test file:
```bash
npx playwright test tests/example.spec.js
```

### Watch Mode
Re-run tests on file changes:
```bash
npx playwright test --watch
```

## Test Reports

### HTML Report
After running tests, view the HTML report:
```bash
npx playwright show-report
```

The HTML report is generated in the `playwright-report/` directory.

### Allure Report
Generate and view the Allure report:
```bash
npm run report
```

This command:
1. Generates the Allure report from test results
2. Opens the Allure report in your default browser

Allure results are collected in `allure-results/` and the generated report is in `allure-report/`.

## Configuration

The `playwright.config.js` file contains the test configuration:

- **testDir**: `./tests` - Directory containing test files
- **baseURL**: `https://playwright.dev` - Base URL for test navigation
- **Projects**: Chromium, Firefox, and WebKit with Desktop device emulation
- **Reporters**: HTML and Allure reporters enabled by default
- **Parallel Execution**: Tests run in parallel by default

### CI Configuration
When `CI` environment variable is set:
- Retries are enabled (2 retries on failure)
- Tests run serially (1 worker)
- `forbidOnly` is enabled to prevent `.only` in commits

## Environment Setup

To use environment-specific configurations, create a `.env` file in the project root:
```bash
BASE_URL=https://your-test-env.com
```

Reference environment variables in tests via `process.env.BASE_URL`.

## Troubleshooting

### Playwright Install Fails
If `npx playwright install` fails:
```bash
npx playwright install --with-deps --force
```

### Port Already in Use
If the test server port is in use, update the port in `playwright.config.js`:
```javascript
webServer: {
  port: 3001,  // Change to an available port
}
```

### Clear Reports
To clean up old test reports:
```bash
rm -rf playwright-report allure-report allure-results test-results
```

## Dependencies

- **@playwright/test**: Playwright test runner and browser automation
- **allure-playwright**: Allure reporter plugin for detailed test reporting
- **allure-commandline**: CLI for generating Allure reports

See `package.json` for current versions.

## Resources

- [Playwright Documentation](https://playwright.dev)
- [Playwright Configuration](https://playwright.dev/docs/test-configuration)
- [Allure Reporting](https://docs.qameta.io/allure/)
