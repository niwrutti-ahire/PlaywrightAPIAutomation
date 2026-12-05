
import { test, expect } from '@playwright/test';

const apiURL = 'https://api.eventhub.rahulshettyacademy.com/api/auth/register';

test.describe('API Automation for Registration', () => {

    test('Verify User Registration API with Valid Credentials', async ({ request }) => {

        // Step 1: Define request body
        const requestBody = {
            email: 'niwtaxcaddy2@gmail.com',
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

        // Step 3: Print response status
        console.log('Valid Data Status:', response.status());

        // Step 4: Validate response status
        expect(response.status()).toBe(201);

        // Step 5: Get response body
        const responseBody = await response.json();

        console.log('Valid Data Response:', responseBody);

        // Step 6: Validate response body
        expect(responseBody).toBeTruthy();

    });


    test('Verify User Registration API with Invalid Email', async ({ request }) => {

        // Step 1: Define invalid request body
        const requestBody = {
            email: 'niwtaxcaddy1@gmail.com.Test.For',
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

        // Step 3: Print response status
        console.log('Invalid Data Status:', response.status());

        // Step 4: Validate client error status
        expect(response.status()).toBeGreaterThanOrEqual(400);
        expect(response.status()).toBeLessThan(500);

        // Step 5: Get response body
        const responseBody = await response.json();

        console.log('Invalid Data Response:', responseBody);

        // Step 6: Validate response body exists
        expect(responseBody).toBeTruthy();

    });

});
