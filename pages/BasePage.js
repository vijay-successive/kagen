/**
 * BasePage - Base class for Page Object Model
 * Provides shared navigation and utility methods for all page objects.
 */

class BasePage {
  /**
   * Constructor for BasePage
   * @param {import('@playwright/test').Page} page - Playwright Page object
   */
  constructor(page) {
    this.page = page;
  }

  /**
   * Navigate to a given path
   * @param {string} [path=''] - URL path to navigate to (relative to baseURL)
   * @returns {Promise<void>}
   */
  async navigate(path = '') {
    await this.page.goto(path);
  }

  /**
   * Get the current page title
   * @returns {Promise<string>} - The page title
   */
  async getTitle() {
    return this.page.title();
  }

  /**
   * Wait for a locator to be visible
   * @param {import('@playwright/test').Locator} locator - Playwright Locator to wait for
   * @returns {Promise<void>}
   */
  async waitForVisible(locator) {
    await locator.waitFor({ state: 'visible' });
  }
}

module.exports = { BasePage };
