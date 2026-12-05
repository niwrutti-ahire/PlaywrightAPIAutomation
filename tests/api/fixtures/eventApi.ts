import { expect, request as playwrightRequest, test as base } from '@playwright/test';
import type { APIRequestContext } from '@playwright/test';
import { loginResponseSchema } from '../schemas/eventApi.schema';
import { validateResponseSchema } from '../schemas/validateResponseSchema';

export type EventApi = {
    request: APIRequestContext;
    headers: Record<string, string>;
    trackEventId: (id: number) => void;
};

type Fixtures = {
    eventApi: EventApi;
};

export const test = base.extend<Fixtures>({
    eventApi: async ({ request }, use) => {
        const email = process.env.EVENTHUB_EMAIL;
        const password = process.env.EVENTHUB_PASSWORD;
        if (!email || !password) {
            throw new Error('Set EVENTHUB_EMAIL and EVENTHUB_PASSWORD in .env or CI secrets.');
        }

        const loginResponse = await request.post('/api/auth/login', {
            data: { email, password }
        });
        expect(loginResponse.status(), 'Login expected HTTP 200').toBe(200);
        const loginBody = await loginResponse.json();
        validateResponseSchema(loginBody, loginResponseSchema, 'Login');
        expect(loginBody.success).toBe(true);

        const eventIds: number[] = [];
        await use({
            request,
            headers: { Authorization: `Bearer ${loginBody.token}` },
            trackEventId: (id) => eventIds.push(id)
        });

        for (const id of eventIds) {
            const cleanupResponse = await request.delete(`/api/events/${id}`, {
                headers: { Authorization: `Bearer ${loginBody.token}` }
            });
            const cleanupStatus = cleanupResponse.status();
            if (cleanupStatus !== 200 && cleanupStatus !== 404) {
                throw new Error(`Failed to clean up test event ${id}: HTTP ${cleanupStatus}`);
            }
        }
    }
});

export { expect };
