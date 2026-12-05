import { expect, test } from './fixtures/eventApi';
import { createEventPayload } from './data/eventPayload';
import type { EventApi } from './fixtures/eventApi';
import { createEventResponseSchema, eventResponseSchema } from './schemas/eventApi.schema';
import { validateResponseSchema } from './schemas/validateResponseSchema';

async function createTrackedEvent(api: EventApi) {
    const event = createEventPayload();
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
    return { event, id: body.data.id as number };
}

test.describe('Get Event API', () => {
    test('gets an event created for this test', async ({ eventApi }) => {
        const { event, id } = await createTrackedEvent(eventApi);
        const response = await eventApi.request.get(`/api/events/${id}`, {
            headers: eventApi.headers
        });

        expect(response.status(), 'Get event expected HTTP 200').toBe(200);
        const body = await response.json();
        validateResponseSchema(body, eventResponseSchema, 'Get event');
        expect(body.success).toBe(true);
        expect(body.data).toMatchObject({
            id,
            title: event.title,
            description: event.description,
            venue: event.venue,
            price: String(event.price)
        });
    });
});
