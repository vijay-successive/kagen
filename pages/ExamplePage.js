/**
 * ExamplePage - Page Object for example page
 * Extends BasePage to provide page-specific navigation and interaction methods.
 */

const { BasePage } = require('./BasePage');

class ExamplePage extends BasePage {
  /**
   * Constructor for ExamplePage
   * @param {import('@playwright/test').Page} page - Playwright Page object
   */
  constructor(page) {
    super(page);
  }

  /**
   * Get the heading locator
   * @returns {import('@playwright/test').Locator} - Locator for the h1 element
   */
  get heading() {
    return this.page.locator('h1');
  }

  /**
   * Get the navigation links locator
   * @returns {import('@playwright/test').Locator} - Locator for nav links
   */
  get navLinks() {
    return this.page.locator('nav a');
  }

  /**
   * Get the text content of the heading
   * @returns {Promise<string>} - The inner text of the heading
   */
  async getHeadingText() {
    return this.heading.innerText();
  }
}

module.exports = { ExamplePage };
