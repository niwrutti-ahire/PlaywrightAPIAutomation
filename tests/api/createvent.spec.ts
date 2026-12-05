import { test, expect } from '@playwright/test'

const apiUrl = 'https://api.eventhub.rahulshettyacademy.com/api/events';

test.describe('Create New Event', () => {
    test('Create new event API', async ({ request }) => {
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

        const requestBody = {
            'title': 'Niwrutti Test Event XYZ',
            'description': 'Test conference XYZ.',
            'category': 'Conference XYZ',
            'venue': 'Mumbai International Centr XYZ',
            'city': 'Mumbai',
            'eventDate': '2026-12-13T09:00:00.000Z',
            'price': 2500,
            'totalSeats': 1000,
            'imageUrl': 'https://example.com/banner.jpg'
        };
        const response = await request.post(apiUrl, {
            headers: {
                'accept': 'application/json',
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${loginBody.token}`
            },
            data: requestBody

        });
        // Step 3: Print response status
        console.log('Response Status : ', response.status())
        // Step 4: Validate response status
        expect(response.status()).toBe(201)
        // Step 5: Get response body
        const responseBody = await response.json();
        console.log('Valid Data Response:', responseBody);
        // Step 6: Validate response body
        expect(responseBody).toBeTruthy();

    });

});
