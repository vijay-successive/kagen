# Playwright + JavaScript Framework with Allure Reporting

A production-ready test automation framework using Playwright with JavaScript and Allure for HTML test reporting. This framework establishes a standardised folder structure, configuration, page-object model scaffolding, and example tests so that any developer can immediately clone the repo, run `npm install`, and execute tests with a single command.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running Tests](#running-tests)
- [Generating Allure Reports](#generating-allure-reports)
- [Project Structure](#project-structure)
- [npm Scripts](#npm-scripts)
- [Configuration](#configuration)

---

## Prerequisites

Before you can run this framework, ensure the following are installed:

| Requirement | Minimum Version | Purpose | Check |
|-------------|-----------------|---------|-------|
| **Node.js** | 18.x | JavaScript runtime | `node --version` |
| **npm** | 9.x | Package manager | `npm --version` |
| **Java** | 8 (1.8) | **Required for Allure report generation** (not needed for test runs only) | `java -version` |

### Important: Java Prerequisite

The **`npm run report:gen`** command requires Java 8+ to be installed and available on your `PATH`. Without Java, tests will run successfully, but the Allure HTML report generation will fail with a "Java not found" error.

**macOS:**
```bash
brew install java
```

**Ubuntu/Debian:**
```bash
sudo apt-get install openjdk-11-jdk
```

**Windows:**
Download from [Oracle JDK](https://www.oracle.com/java/technologies/downloads/) or use [Chocolatey](https://chocolatey.org/packages/openjdk):
```powershell
choco install openjdk
```

---

## Installation

### 1. Clone or Set Up the Project

```bash
cd playwright-framework
```

### 2. Install npm Dependencies

```bash
npm install
```

This will install:
- `@playwright/test` — Test runner and assertion library
- `allure-playwright` — Reporter for Allure integration
- `allure-commandline` — CLI tool to generate HTML reports

### 3. Install Playwright Browsers

```bash
npx playwright install
```

This downloads browser binaries for Chromium, Firefox, and WebKit (~200MB total). It's a one-time setup step.

> **Note:** For faster initial setup, you can install just one browser: `npx playwright install chromium`

---

## Running Tests

### Basic Test Execution

```bash
npm test
```

This runs all tests across all three browser projects (Chromium, Firefox, WebKit) in headless mode.

### Run Tests in Headed Mode (See Browser)

```bash
npm run test:headed
```

Browsers will open visibly so you can see the test actions.

### Debug Mode

```bash
npm run test:debug
```

Opens the Playwright Inspector so you can step through tests one action at a time.

### Run Tests on a Specific Browser

```bash
npx playwright test --project=chromium
```

Available projects: `chromium`, `firefox`, `webkit`

### Run Tests with a Specific Pattern

```bash
npx playwright test --grep "homepage"
```

Runs only tests whose names match the pattern.

---

## Generating Allure Reports

### Generate Allure HTML Report

```bash
npm run report:gen
```

This command:
1. Generates a static HTML report from test results (`allure-results/` → `allure-report/`)
2. Uses the `--clean` flag to wipe stale results and prevent accumulation
3. Requires Java 8+ on your `PATH`

> **Troubleshooting:** If you see "Java not found", ensure Java is installed and available on your `PATH`. Run `java -version` to verify.

### Open the Generated Report

```bash
npm run report:open
```

This opens the Allure report in your default browser (usually on a random local port).

### Complete Pipeline: Run Tests → Generate Report → Open

```bash
npm run report
```

Combines `report:gen` and `report:open` in one command.

---

## Project Structure

```
playwright-framework/
├── package.json              # Project metadata and npm scripts
├── playwright.config.js      # Playwright test runner configuration
├── README.md                 # This file
├── .gitignore                # Git exclusions (node_modules, test artefacts)
│
├── tests/
│   └── example.spec.js       # Example test suite demonstrating the framework
│
├── pages/
│   ├── BasePage.js           # Page Object Model base class (shared navigation/helpers)
│   └── ExamplePage.js        # Concrete page object extending BasePage
│
├── fixtures/
│   └── index.js              # Custom Playwright fixtures (injects page objects into tests)
│
├── helpers/
│   └── utils.js              # Reusable utility functions (generateRandomString, sleep, formatDate)
│
├── allure-results/           # Auto-generated; test results JSON files (gitignored)
├── allure-report/            # Auto-generated; Allure HTML report (gitignored)
├── node_modules/             # Auto-generated; npm dependencies (gitignored)
└── test-results/             # Auto-generated; test output artefacts (gitignored)
```

---

## npm Scripts

| Script | Command | Purpose |
|--------|---------|---------|
| **test** | `npm test` | Run all tests across all browsers in headless mode |
| **test:headed** | `npm run test:headed` | Run all tests with visible browser windows |
| **test:debug** | `npm run test:debug` | Run tests with Playwright Inspector (step-through debugging) |
| **report:gen** | `npm run report:gen` | Generate Allure HTML report from test results (requires Java) |
| **report:open** | `npm run report:open` | Open the generated Allure report in your browser |
| **report** | `npm run report` | Generate and open the report in one command |
| **clean** | `npm run clean` | Remove all generated artefact directories |

---

## Configuration

### playwright.config.js

The main configuration file uses CommonJS and defines:

- **Test Directory:** `./tests`
- **Timeout:** 30 seconds per test
- **Retries:** 0 (local), 2 (CI environments)
- **Workers:** All available CPUs (local), 1 (CI environments)
- **Reporters:** Console list + Allure JSON reporter
- **Base URL:** Defaults to `https://playwright.dev`, override with `BASE_URL` env var
- **Browsers:** Chromium, Firefox, WebKit
- **Screenshots:** Captured on failure only
- **Videos:** Captured on failure only
- **Traces:** Captured on first retry

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `BASE_URL` | `https://playwright.dev` | Base URL for all relative navigations (e.g., `page.goto('/')`) |
| `CI` | unset | Set to any value to enable CI mode (1 worker, 2 retries) |

**Example:**
```bash
BASE_URL=https://example.com npm test
CI=true npm test
```

---

## Page Object Model Pattern

Tests use the **Page Object Model (POM)** pattern to organize page-specific logic:

### BasePage.js
A base class with shared navigation and utility methods:
- `navigate(path)` — Navigate to a relative path
- `getTitle()` — Get the current page title
- `waitForVisible(locator)` — Wait for an element to appear

### ExamplePage.js
Extends `BasePage` with page-specific locators and actions:
- `heading` getter — Locates the main heading (h1)
- `navLinks` getter — Locates all nav links
- `getHeadingText()` — Extracts heading text

### fixtures/index.js
Custom fixtures file that extends `@playwright/test` with injected page objects. Tests import from `fixtures/index.js` rather than directly from `@playwright/test`.

---

## Example Test

Tests import from custom fixtures and use Allure annotations for rich reporting:

```javascript
const { test, expect } = require('../fixtures');
const allure = require('allure-playwright');

test.describe('Example Suite', () => {
  test('should perform an action', async ({ page, examplePage }) => {
    // Allure report metadata
    allure.epic('Feature');
    allure.feature('Functionality');
    allure.story('User Action');

    // Test logic
    await examplePage.navigate('/');
    const title = await examplePage.getTitle();
    expect(title).toBeTruthy();
  });
});
```

---

## Clean Up Generated Artefacts

To remove all test results and generated files:

```bash
npm run clean
```

This removes:
- `allure-results/` (test result JSON files)
- `allure-report/` (generated HTML report)
- `test-results/` (Playwright test output)

---

## Troubleshooting

### Issue: Tests Fail with "Base URL Not Reachable"

**Solution:** By default, tests target `https://playwright.dev`. To test a different URL, set the environment variable:
```bash
BASE_URL=https://your-site.com npm test
```

### Issue: "Java not found" Error on `npm run report:gen`

**Solution:** Install Java 8+. See [Prerequisites](#prerequisites) for installation instructions.

### Issue: Browser Binaries Missing

**Solution:** Run `npx playwright install` to download browser binaries. This is a one-time setup step.

### Issue: Permission Denied on npm Commands

**Solution:** Ensure `node_modules/.bin` is in your PATH or use `npx` to prefix Playwright commands:
```bash
npx playwright test --project=chromium
```

---

## CommonJS Module System

This project uses **CommonJS** (`require()`/`module.exports`) throughout. Do not use ES Module syntax (`import`/`export`). All files are `.js` (not `.ts`), and there is no `tsconfig.json`.

---

## License

MIT

