/**
 * Example Test Suite - Playwright Documentation Site
 * Demonstrates test setup with custom fixtures and allure reporting
 */

const { test, expect } = require('../fixtures');
const { allure } = require('allure-playwright');

test.describe('Playwright Documentation Site', () => {
  /**
   * Test: should display homepage title
   * Demonstrates basic page navigation and assertions with allure annotations
   */
  test('should display homepage title', async ({ page }) => {
    await allure.epic('UI Testing');
    await allure.feature('Homepage');
    await allure.story('Title Display');

    await page.goto('/');
    const title = await page.title();
    expect(title).toBeTruthy();
  });

  /**
   * Test: should display heading using page object
   * Demonstrates using custom page object fixtures for organized test logic
   */
  test('should display heading using page object', async ({ examplePage }) => {
    await examplePage.page.goto('/');
    const headingText = await examplePage.getHeadingText();
    expect(headingText).toBeTruthy();
  });
});
