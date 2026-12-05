import Ajv, { type AnySchema } from 'ajv';
import { expect } from '@playwright/test';

const ajv = new Ajv({ allErrors: true });

export function validateResponseSchema(data: unknown, schema: AnySchema, responseName: string): void {
    const validate = ajv.compile(schema);
    const valid = validate(data);
    expect(valid, `${responseName} response schema: ${ajv.errorsText(validate.errors)}`).toBe(true);
}
