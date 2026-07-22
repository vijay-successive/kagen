/**
 * Utility functions for test automation framework
 * Provides helper methods for string generation, delays, and date formatting
 */

/**
 * Generate a random alphanumeric string of specified length
 * @param {number} length - Length of the string to generate
 * @returns {string} - Random alphanumeric string
 */
function generateRandomString(length) {
  return Math.random().toString(36).substring(2, 2 + length);
}

/**
 * Sleep/delay for a specified number of milliseconds
 * @param {number} ms - Number of milliseconds to wait
 * @returns {Promise<void>} - Promise that resolves after the specified delay
 */
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Format a date object as a locale date string
 * @param {Date} date - Date object to format
 * @returns {string} - Formatted date string in locale format
 */
function formatDate(date) {
  return date.toLocaleDateString();
}

module.exports = { generateRandomString, sleep, formatDate };
