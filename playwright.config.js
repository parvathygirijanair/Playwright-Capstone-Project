
require('dotenv').config();
const { defineConfig, devices } = require('@playwright/test');

if (!process.env.BASE_URL) {
    throw new Error('BASE_URL is missing from the .env file');
}

module.exports = defineConfig({
    testDir: './tests',
    fullyParallel: false,
    workers: 1,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    timeout: 90000,
    expect: {
        timeout: 10000
    },

    outputDir: './test-results',

    reporter: [
        ['list'],
        ['html', { open: 'never' }],
        ['allure-playwright']
    ],

    use: {
        baseURL: process.env.BASE_URL,
        trace: 'retain-on-failure',
        screenshot: 'only-on-failure',
        video: 'retain-on-failure'
    },

    projects: [
        {
            name: 'chromium',
            use: {
                ...devices['Desktop Chrome'],
                headless: false,
                launchOptions: {
                    slowMo: 1000
                }
            }
        }
    ]
});
