
import { test, expect } from '@playwright/test';

const apiURL = 'https://api.eventhub.rahulshettyacademy.com/api/events';

test.describe('Get API for Event Data Fetch', () => {

    test('Get API for Event Fetch', async ({ request }) => {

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

        const queryParams = {
            category: 'Conference',
            city: 'Bangalore',
            search: 'summit',
            page: 1,
            limit: 10
        };

        const response = await request.get(apiURL, {
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${loginBody.token}`
            },
            params: queryParams
        });

        console.log('Status:', response.status());
        console.log('Status Text:', response.statusText());
        console.log('Response Headers:', response.headers());
        console.log('Response Body:', await response.text());
        expect(response.status()).toBe(200);

    });

});
