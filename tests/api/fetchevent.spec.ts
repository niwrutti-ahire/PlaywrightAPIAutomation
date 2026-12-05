import { expect, test } from './fixtures/eventApi';
import { createEventPayload } from './data/eventPayload';
import type { EventApi } from './fixtures/eventApi';
import { createEventResponseSchema } from './schemas/eventApi.schema';
import { validateResponseSchema } from './schemas/validateResponseSchema';

async function createTrackedEvent(api: EventApi, event: ReturnType<typeof createEventPayload>) {
    const response = await api.request.post('/api/events', {
        headers: api.headers,
        data: event
    });

    expect(response.status(), 'Create event expected HTTP 201').toBe(201);
    const body = await response.json();
    if (typeof body.data?.id === 'number') {
        api.trackEventId(body.data.id);
    }

    validateResponseSchema(body, createEventResponseSchema, 'Create event');
    expect(body.success).toBe(true);
    return body.data.id as number;
}

test.describe('Get API for Event Data Fetch', () => {
    test('fetches a generated event using matching filters', async ({ eventApi }) => {
        const event = {
            ...createEventPayload(),
            title: `API summit event ${Date.now()}`
        };
        const eventId = await createTrackedEvent(eventApi, event);
        const queryParams = {
            category: event.category,
            city: event.city,
            search: 'summit',
            page: 1,
            limit: 10
        };

        const response = await eventApi.request.get('/api/events', {
            headers: eventApi.headers,
            params: queryParams
        });

        expect(response.status(), 'Fetch events expected HTTP 200').toBe(200);
        const body = await response.json();
        expect(body.success).toBe(true);
        expect(Array.isArray(body.data)).toBe(true);
        expect(body.data).toEqual(expect.arrayContaining([
            expect.objectContaining({ id: eventId, title: event.title })
        ]));
    });
});
