
// const { test, expect } = require('@playwright/test');
// const RegisterPage = require('../pages/RegisterPage');
const { test, expect } = require('../fixtures/testFixtures');
const getRegistrationData = require('../utils/registrationData');
const saveCredentials = require('../utils/credentialsUtils');

// test('Register a new user', async ({ page }) => {
test('Register a new user', async ({ page, registerPage }) => {
    // Get data from Excel and Faker
    const userData = getRegistrationData();

    // Open registration page
    await page.goto('/auth/register');

    // Create Page Object
    // const registerPage = new RegisterPage(page);

    // Fill registration form
    await registerPage.registerUser(userData);

    // Click Register button
    await registerPage.clickRegister();
    await expect(page).toHaveURL('https://practicesoftwaretesting.com/auth/login');
 // Save credentials after successful registration
    saveCredentials(userData.email, userData.password);
});
