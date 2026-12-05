import { expect, test } from './fixtures/eventApi';
import { createEventPayload } from './data/eventPayload';
import {
    createEventResponseSchema,
    deleteEventResponseSchema,
    eventResponseSchema
} from './schemas/eventApi.schema';
import { validateResponseSchema } from './schemas/validateResponseSchema';
import type { EventApi } from './fixtures/eventApi';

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
    expect(body.data).toMatchObject({
        title: event.title,
        description: event.description,
        category: event.category,
        city: event.city
    });

    return { event, id: body.data.id as number };
}

test.describe.parallel('Event API regression', () => {
    test('creates an event', async ({ eventApi }) => {
        await test.step('Create an event and validate the response', async () => {
            await createTrackedEvent(eventApi);
        });
    });

    test('updates an event', async ({ eventApi }) => {
        const { event, id } = await createTrackedEvent(eventApi);
        const updatedEvent = {
            ...event,
            title: `${event.title} updated`,
            description: 'Event updated by the API regression test.',
            venue: 'Updated Automation Test Venue',
            price: 2750
        };

        await test.step('Update the event and validate the response', async () => {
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

    test('fetches an event', async ({ eventApi }) => {
        const { event, id } = await createTrackedEvent(eventApi);

        await test.step('Fetch the event and validate its data', async () => {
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

    test('deletes an event', async ({ eventApi }) => {
        const { id } = await createTrackedEvent(eventApi);

        await test.step('Delete the event and validate the response', async () => {
            const response = await eventApi.request.delete(`/api/events/${id}`, {
                headers: eventApi.headers
            });

            expect(response.status(), 'Delete event expected HTTP 200').toBe(200);
            const body = await response.json();
            validateResponseSchema(body, deleteEventResponseSchema, 'Delete event');
            expect(body.success).toBe(true);
            expect(body.message).toBe('Event deleted successfully');
        });
    });
});
