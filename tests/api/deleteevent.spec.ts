//delete event api

import { test, expect } from '@playwright/test';
const apiURL = 'https://api.eventhub.rahulshettyacademy.com/api/events';
const eventId = 86153;

test.describe('Delete API', () => {

    test('Delete Event API', async ({ request }) => {

        const loginResponse = await request.post(
            'https://api.eventhub.rahulshettyacademy.com/api/auth/login',
            {
                data: {
                    email: 'niwtaxcaddy@gmail.com',
                    password: 'Abcd@12345'
                }
            }
        );
        expect(loginResponse.status()).toBe(200);
        const loginBody = await loginResponse.json();

        const response = await request.delete(`${apiURL}/${eventId}`, {
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${loginBody.token}`
            },
        });
        // Step 3: Print response status
        console.log('Response Status : ', response.status())
        // Step 4: Validate response status
        expect(response.status()).toBe(200)
        // Step 5: Get response body
        const responseBody = await response.json();
        console.log('Valid Data Response:', responseBody);
        // Step 6: Validate response body
        expect(responseBody).toBeTruthy();

    });

});