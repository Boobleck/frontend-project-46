import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      thresholds: {
        lines: 90,
        functions: 90,
        branches: 85,
        statements: 90,
      },
      exclude: [
        'bin/**',              // точка входа — не тестируем напрямую
        'node_modules/**',
        '**/*.config.js',
        '**/__tests__/**',
      ],
    },
  },
});