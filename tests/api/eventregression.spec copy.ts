import { test, expect, request as playwrightRequest } from '@playwright/test';

const apiBaseUrl = 'https://api.eventhub.rahulshettyacademy.com';
const eventsUrl = '/api/events';

type ApiContext = Awaited<ReturnType<typeof playwrightRequest.newContext>>;
type EventPayload = {
    title: string;
    description: string;
    category: string;
    venue: string;
    city: string;
    eventDate: string;
    price: number;
    totalSeats: number;
    imageUrl: string;
};

async function logResponseAndValidateStatus(
    response: { status(): number; text(): Promise<string> },
    stepName: string,
    expectedStatus: number,
    redactToken = false
): Promise<string> {
    const status = response.status();
    const body = await response.text();
    const bodyForLog = redactToken
        ? body.replace(/("token"\s*:\s*")[^"]*(")/, '$1[REDACTED]$2')
        : body;

    console.log(`${stepName} response code:`, status);
    console.log(`${stepName} response body:`, bodyForLog);
    expect(status, `${stepName} expected HTTP ${expectedStatus}`).toBe(expectedStatus);

    return body;
}

test.describe.serial('Event API regression workflow', () => {
    const email = process.env.EVENTHUB_EMAIL;
    const password = process.env.EVENTHUB_PASSWORD;
    let apiContext: ApiContext | undefined;
    let token: string | undefined;
    let eventId: number | undefined;
    let eventDeleted = false;
    let createdEvent: EventPayload | undefined;
    let updatedEvent: EventPayload | undefined;

    const getApiContext = (): ApiContext => {
        if (!apiContext) {
            throw new Error('API request context has not been initialized.');
        }

        return apiContext;
    };

    const headers = () => {
        if (!token) {
            throw new Error('Cannot make an authenticated request before login succeeds.');
        }

        return { Authorization: `Bearer ${token}` };
    };

    test.beforeAll(async () => {
        if (!email || !password) {
            throw new Error('Add EVENTHUB_EMAIL and EVENTHUB_PASSWORD to the project-root .env file.');
        }

        apiContext = await playwrightRequest.newContext({
            baseURL: apiBaseUrl,
            extraHTTPHeaders: {
                Accept: 'application/json',
                'Content-Type': 'application/json'
            }
        });
    });

    test.afterAll(async () => {
        try {
            if (eventId !== undefined && !eventDeleted && token) {
                const cleanupResponse = await getApiContext().delete(`${eventsUrl}/${eventId}`, {
                    headers: headers()
                });
                const cleanupStatus = cleanupResponse.status();
                const cleanupBody = await cleanupResponse.text();

                console.log('Cleanup response code:', cleanupStatus);
                console.log('Cleanup response body:', cleanupBody);

                if (cleanupStatus !== 200 && cleanupStatus !== 404) {
                    throw new Error(`Failed to clean up test event ${eventId}: HTTP ${cleanupStatus}`);
                }
            }
        } finally {
            if (apiContext) {
                await apiContext.dispose();
            }
        }
    });

    test('1/5 - Login', async () => {
        console.log('Step 1/5: Logging in to EventHub.');
        const response = await getApiContext().post('/api/auth/login', {
            data: { email, password }
        });

        const bodyText = await logResponseAndValidateStatus(response, 'Login', 200, true);
        const body = JSON.parse(bodyText);
        expect(body.success).toBe(true);
        expect(body.token).toEqual(expect.any(String));
        token = body.token;
        console.log('Step 1/5 complete: Login succeeded.');
    });

    test('2/5 - Create event', async () => {
        console.log('Step 2/5: Creating a new event.');
        const eventDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
        const title = `API regression event ${Date.now()}`;
        createdEvent = {
            title,
            description: 'Event created by the API regression test.',
            category: 'Conference',
            venue: 'Automation Test Venue',
            city: 'Bangalore',
            eventDate,
            price: 2500,
            totalSeats: 10,
            imageUrl: 'https://example.com/banner.jpg'
        };

        const response = await getApiContext().post(eventsUrl, {
            headers: headers(),
            data: createdEvent
        });

        const bodyText = await logResponseAndValidateStatus(response, 'Create event', 201);
        const body = JSON.parse(bodyText);
        if (typeof body.data?.id === 'number') {
            eventId = body.data.id;
        }
        expect(body.success).toBe(true);
        expect(body.data.id).toEqual(expect.any(Number));
        expect(body.data).toMatchObject({
            title: createdEvent.title,
            description: createdEvent.description,
            category: createdEvent.category,
            city: createdEvent.city
        });
        console.log(`Step 2/5 complete: Event ${eventId} created.`);
    });

    test('3/5 - Update event', async () => {
        if (eventId === undefined || !createdEvent) {
            throw new Error('Cannot update the event because the create test did not complete.');
        }

        console.log(`Step 3/5: Updating event ${eventId}.`);
        updatedEvent = {
            ...createdEvent,
            title: `${createdEvent.title} updated`,
            description: 'Event updated by the API regression test.',
            venue: 'Updated Automation Test Venue',
            price: 2750
        };

        const response = await getApiContext().put(`${eventsUrl}/${eventId}`, {
            headers: headers(),
            data: updatedEvent
        });

        const bodyText = await logResponseAndValidateStatus(response, 'Update event', 200);
        const body = JSON.parse(bodyText);
        expect(body.success).toBe(true);
        expect(body.data).toMatchObject({
            id: eventId,
            title: updatedEvent.title,
            description: updatedEvent.description,
            venue: updatedEvent.venue
        });
        console.log(`Step 3/5 complete: Event ${eventId} updated.`);
    });

    test('4/5 - Get and verify updated event', async () => {
        if (eventId === undefined || !updatedEvent) {
            throw new Error('Cannot fetch the event because the update test did not complete.');
        }

        console.log(`Step 4/5: Fetching updated event ${eventId}.`);
        const response = await getApiContext().get(`${eventsUrl}/${eventId}`, {
            headers: headers()
        });

        const bodyText = await logResponseAndValidateStatus(response, 'Get updated event', 200);
        const body = JSON.parse(bodyText);
        expect(body.success).toBe(true);
        expect(body.data).toMatchObject({
            id: eventId,
            title: updatedEvent.title,
            description: updatedEvent.description,
            venue: updatedEvent.venue,
            price: String(updatedEvent.price)
        });
        console.log(`Step 4/5 complete: Updated event ${eventId} verified.`);
    });

    test('5/5 - Delete event', async () => {
        if (eventId === undefined) {
            throw new Error('Cannot delete the event because the create test did not complete.');
        }

        console.log(`Step 5/5: Deleting event ${eventId}.`);
        const response = await getApiContext().delete(`${eventsUrl}/${eventId}`, {
            headers: headers()
        });

        const bodyText = await logResponseAndValidateStatus(response, 'Delete event', 200);
        const body = JSON.parse(bodyText);
        expect(body.success).toBe(true);
        expect(body.message).toBe('Event deleted successfully');
        eventDeleted = true;
        console.log(`Step 5/5 complete: Event ${eventId} deleted.`);
    });
});
