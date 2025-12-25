import { z } from 'zod';
import { translateSchema, enhanceSchema } from './schema';

export const api = {
  ai: {
    translate: {
      method: 'POST' as const,
      path: '/api/translate',
      input: translateSchema,
      responses: {
        200: z.object({ result: z.string() }),
        500: z.object({ message: z.string() }),
      },
    },
    enhance: {
      method: 'POST' as const,
      path: '/api/enhance',
      input: enhanceSchema,
      responses: {
        200: z.object({ result: z.string() }),
        500: z.object({ message: z.string() }),
      },
    },
  },
};
