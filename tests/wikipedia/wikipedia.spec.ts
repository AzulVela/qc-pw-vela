import { test, expect } from '@playwright/test';

test.describe('Wikipedia', () => {
    test('Search for Playwright', async ({ page }) => {
        await page.goto('https://www.wikipedia.org/');
    });
});