import { defineConfig } from '@playwright/test';

/**
 * Rauchtests gegen den fertigen Build (`pnpm test:e2e`). /api/beta wird im Test abgefangen,
 * es entsteht also kein Eintrag im CRM.
 */
export default defineConfig({
  testDir: 'e2e',
  testMatch: '**/*.e2e.ts',
  fullyParallel: true,
  use: { baseURL: 'http://127.0.0.1:4399' },
  webServer: {
    // --ignore-lock: Astro 7 schickt den Server sonst in den Hintergrund, wenn es eine
    // Agenten-Umgebung erkennt, und Playwright sieht den Prozess als beendet.
    command: 'pnpm build && pnpm exec astro preview --port 4399 --host 127.0.0.1 --ignore-lock',
    url: 'http://127.0.0.1:4399',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
