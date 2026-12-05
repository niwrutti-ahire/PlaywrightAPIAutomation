// Update Event API
import { test, expect } from '@playwright/test'
const apiURL = 'https://api.eventhub.rahulshettyacademy.com/api/events'
const eventId = 86110
test.describe('Update Event Test Cases', () => {

    test('Update Event API', async ({ request }) => {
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
            title: 'Niwrutti Test Event Update',
            description: 'Test conference Update.',
            category: 'Conference',
            venue: 'Mumbai International Centre Update',
            city: 'Mumbai Central',
            eventDate: '2026-12-13T09:00:00.000Z',
            price: '2500',
            totalSeats: 1000,
            availableSeats: 1000,
            imageUrl: 'https://example.com/banner.jpg',
            isStatic: false,
            userId: 40524,
            createdAt: '2026-12-04T11:29:10.663Z',
            updatedAt: '2026-12-04T11:29:10.663Z'

        };

        const response = await request.put(`${apiURL}/${eventId}`, {
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${loginBody.token}`
            },
            data: requestBody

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

    })

});