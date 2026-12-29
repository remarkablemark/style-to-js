import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    coverage: {
      enabled: true,
      thresholds: {
        100: true,
      },
    },
  },
});
