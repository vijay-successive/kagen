const { test, expect } = require('@playwright/test');

test('smoke test: navigate to baseURL and verify page loads', async ({ page }) => {
  // Navigate to the baseURL configured in playwright.config.js
  await page.goto('/');

  // Verify the page loaded successfully by checking for page title
  // playwright.dev has "Playwright" in the page title
  await expect(page).toHaveTitle(/Playwright/);
});
