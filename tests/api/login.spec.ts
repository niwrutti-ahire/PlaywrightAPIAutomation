
import { test, expect } from '@playwright/test';

const apiURL = 'https://api.eventhub.rahulshettyacademy.com/api/auth/login';

test.describe('Login API Automation', () => {

    test('Verify the login API with valid credentials', async ({ request }) => {

        // Step 1: Define request body
        const requestBody = {
            email: 'niwtaxcaddy@gmail.com',
            password: 'Abcd@12345'
        };

        // Step 2: Send POST request
        const response = await request.post(apiURL, {
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            data: requestBody
        });

        // Step 3: Verify status code
        console.log('Login API Status:', response.status());

        expect(response.status()).toBe(200);

        // Step 4: Get response body
        const responseBody = await response.json();

        console.log('Response Body is:', responseBody);

        // Step 5: Validate response body
        expect(responseBody).toBeTruthy();

    });

        test('Verify the login API with Invalid credentials', async ({ request }) => {

        // Step 1: Define request body
        const requestBody = {
            email: 'niwtaxcaddy@gmail.com',
            password: 'Abcd@12345XXXXX'
        };

        // Step 2: Send POST request
        const response = await request.post(apiURL, {
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            data: requestBody
        });

        // Step 3: Verify status code
        console.log('Login API Status:', response.status());

        expect(response.status()).toBe(400);

        // Step 4: Get response body
        const responseBody = await response.json();

        console.log('Response Body is:', responseBody);

        // Step 5: Validate response body
        expect(responseBody).toBeTruthy();

    });

});
