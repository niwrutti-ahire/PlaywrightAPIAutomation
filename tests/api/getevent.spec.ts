// Get event API
import { test, expect } from '@playwright/test'
const apiURL = 'https://api.eventhub.rahulshettyacademy.com/api/events'
const eventId = 86110

test.describe('Get All Event API ', () => {
    test('Get Event API ', async ({ request }) => {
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

        const response = await request.get(`${apiURL}/${eventId}`, {
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${loginBody.token}`
            }
        });
        console.log('Status:', response.status());
        console.log('Status Text:', response.statusText());
        console.log('Response Headers:', response.headers());
        console.log('Response Body:', await response.text());
        expect(response.status()).toBe(200);

    });

});
