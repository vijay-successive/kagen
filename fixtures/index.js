/**
 * Custom Fixtures - Extends @playwright/test with page objects
 * All test files must import from this file rather than directly from @playwright/test
 */

const { test: base, expect } = require('@playwright/test');
const { ExamplePage } = require('../pages/ExamplePage');

const test = base.extend({
  /**
   * examplePage fixture - injects an ExamplePage instance into tests
   * @param {import('@playwright/test').Page} page - Playwright Page object (provided by Playwright)
   * @param {Function} use - Callback function to pass the fixture to the test
   */
  examplePage: async ({ page }, use) => {
    const examplePage = new ExamplePage(page);
    await use(examplePage);
  },
});

module.exports = { test, expect };
