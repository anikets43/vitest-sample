import { defineConfig } from 'vitest/config';
import { playwright } from '@vitest/browser-playwright';

export default defineConfig({
  test: {
    browser: {
      enabled: true,
      provider: playwright(),
      headless: false, // Show browser window during tests
      instances: [{ browser: 'chromium' }],
    },
    globals: true,
    server: {
      deps: {
        inline: ['devextreme'],
      },
    },
    coverage: {
      provider: 'v8',
      reporter: ['html', 'text', 'lcov', 'cobertura'],
      reportsDirectory: './test_results/corridor-ui/',
    },
  },
});
