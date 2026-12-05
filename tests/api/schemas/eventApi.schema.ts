import type { AnySchema } from 'ajv';

export const loginResponseSchema: AnySchema = {
    type: 'object',
    required: ['success', 'token'],
    properties: {
        success: { type: 'boolean' },
        token: { type: 'string', minLength: 1 }
    },
    additionalProperties: true
};

export const createEventResponseSchema: AnySchema = {
    type: 'object',
    required: ['success', 'data'],
    properties: {
        success: { type: 'boolean' },
        data: {
            type: 'object',
            required: ['id', 'title', 'description', 'category', 'city'],
            properties: {
                id: { type: 'integer' },
                title: { type: 'string' },
                description: { type: 'string' },
                category: { type: 'string' },
                city: { type: 'string' }
            },
            additionalProperties: true
        }
    },
    additionalProperties: true
};

export const eventResponseSchema: AnySchema = {
    type: 'object',
    required: ['success', 'data'],
    properties: {
        success: { type: 'boolean' },
        data: {
            type: 'object',
            required: ['id', 'title', 'description', 'venue'],
            properties: {
                id: { type: 'integer' },
                title: { type: 'string' },
                description: { type: 'string' },
                venue: { type: 'string' },
                price: {
                    anyOf: [{ type: 'number' }, { type: 'string' }]
                }
            },
            additionalProperties: true
        }
    },
    additionalProperties: true
};

export const deleteEventResponseSchema: AnySchema = {
    type: 'object',
    required: ['success', 'message'],
    properties: {
        success: { type: 'boolean' },
        message: { type: 'string' }
    },
    additionalProperties: true
};
