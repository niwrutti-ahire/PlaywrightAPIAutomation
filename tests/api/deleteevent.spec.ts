import { expect, test } from './fixtures/eventApi';
import { createEventPayload } from './data/eventPayload';
import type { EventApi } from './fixtures/eventApi';
import { createEventResponseSchema, deleteEventResponseSchema } from './schemas/eventApi.schema';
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
    return body.data.id as number;
}

test.describe('Delete API', () => {
    test('deletes an event created for this test', async ({ eventApi }) => {
        const eventId = await createTrackedEvent(eventApi);
        const response = await eventApi.request.delete(`/api/events/${eventId}`, {
            headers: eventApi.headers
        });

        expect(response.status(), 'Delete event expected HTTP 200').toBe(200);
        const body = await response.json();
        validateResponseSchema(body, deleteEventResponseSchema, 'Delete event');
        expect(body.success).toBe(true);
        expect(body.message).toBe('Event deleted successfully');
    });
});
