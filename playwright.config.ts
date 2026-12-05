
import 'dotenv/config';
import { defineConfig } from '@playwright/test';

export default defineConfig({

    // API test folder
    testDir: './tests/api',

    // Test execution timeout
    timeout: 30000,

    // Assertion timeout
    expect: {
        timeout: 10000
    },

    // Execution settings
    fullyParallel: false,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: process.env.CI ? 2 : 1,

    // Reports
    reporter: [
        ['allure-playwright'],
        ['list'],
        ['html', {
            outputFolder: 'playwright-report',
            open: 'never'
        }]
    ],

    // API configuration
    use: {
        baseURL: process.env.EVENTHUB_BASE_URL || 'https://api.eventhub.rahulshettyacademy.com',

        extraHTTPHeaders: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },

        actionTimeout: 15000,
        ignoreHTTPSErrors: false,
        trace: 'on-first-retry'
    }
});
