#!/bin/bash
# Install npm dependencies and Playwright browsers
set -e

echo "Installing npm dependencies..."
npm install

echo ""
echo "Installing Playwright browsers (chromium only)..."
npx playwright install chromium

echo "INSTALLED"
