import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['server/test/**/*.test.ts', 'web/test/**/*.test.tsx'],
    environment: 'node',
    env: { SIMULATE_LATENCY: '0' },
  },
});
