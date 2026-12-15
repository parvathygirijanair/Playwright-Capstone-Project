
const { test, expect } = require('../fixtures/testFixtures');
const readAdminCredentials = require('../utils/readAdminCredentials');

// Test 1: Verify application title
test('Verify application title', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Practice Software Testing/);
});

// Test 2: Login with admin user
test('Login with admin user', async ({ page, loginPage }) => {
    const credentials = readAdminCredentials();
    await page.goto('/auth/login');
    await loginPage.login(credentials.email, credentials.password);
    await expect(page).toHaveURL(/admin\/dashboard/);
});
