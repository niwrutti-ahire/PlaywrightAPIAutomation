import { expect, test } from './fixtures/eventApi';
import { createEventPayload } from './data/eventPayload';
import { createEventResponseSchema, eventResponseSchema } from './schemas/eventApi.schema';
import { validateResponseSchema } from './schemas/validateResponseSchema';

async function createTrackedEvent(api) {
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
    return { event, id: body.data.id };
}

test.describe('Update Event Test Cases', () => {
    test('updates an event created for this test', async ({ eventApi }) => {
        const { event, id } = await createTrackedEvent(eventApi);
        const updatedEvent = {
            ...event,
            title: `${event.title} updated`,
            description: 'Event updated by the API test.',
            venue: 'Updated Automation Test Venue',
            price: 2750
        };

        const response = await eventApi.request.put(`/api/events/${id}`, {
            headers: eventApi.headers,
            data: updatedEvent
        });

        expect(response.status(), 'Update event expected HTTP 200').toBe(200);
        const body = await response.json();
        validateResponseSchema(body, eventResponseSchema, 'Update event');
        expect(body.success).toBe(true);
        expect(body.data).toMatchObject({
            id,
            title: updatedEvent.title,
            description: updatedEvent.description,
            venue: updatedEvent.venue
        });
    });
});
