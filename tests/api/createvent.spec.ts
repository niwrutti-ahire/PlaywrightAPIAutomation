import { expect, test } from './fixtures/eventApi';
import { createEventPayload } from './data/eventPayload';
import { createEventResponseSchema } from './schemas/eventApi.schema';
import { validateResponseSchema } from './schemas/validateResponseSchema';

test.describe('Create New Event', () => {
    test('creates an event with generated test data', async ({ eventApi }) => {
        const event = createEventPayload();
        const response = await eventApi.request.post('/api/events', {
            headers: eventApi.headers,
            data: event
        });

        expect(response.status(), 'Create event expected HTTP 201').toBe(201);
        const body = await response.json();
        if (typeof body.data?.id === 'number') {
            eventApi.trackEventId(body.data.id);
        }

        validateResponseSchema(body, createEventResponseSchema, 'Create event');
        expect(body.success).toBe(true);
        expect(body.data).toMatchObject({
            title: event.title,
            description: event.description,
            category: event.category,
            city: event.city
        });
    });
});
