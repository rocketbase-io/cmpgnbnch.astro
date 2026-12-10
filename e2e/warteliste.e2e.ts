import { expect, test } from '@playwright/test';

const PAGES = ['/', '/ideenboard/', '/auswertung/', '/kanaele/', '/briefaktionen/', '/social-media-posts-mit-ki/', '/social-media-planen/', '/meta-anzeigen-auswerten/', '/werbebrief-mit-qr-code/', '/kontakt/'];

test.beforeEach(async ({ page }) => {
  // Keine Zählung und kein Banner in den Tests.
  await page.route(/plausible\.io|connect\.facebook\.net/, (r) => r.abort());
  await page.addInitScript(() =>
    localStorage.setItem(
      'campaignbench-consent',
      JSON.stringify({ version: 1, timestamp: new Date().toISOString(), categories: { necessary: true, marketing: false } }),
    ),
  );
});

for (const path of PAGES) {
  test(`${path} lädt ohne Fehler und scrollt bei 375 px nicht seitlich`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto(path, { waitUntil: 'networkidle' });
    expect(errors).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  });
}

test('Warteliste: vier Fragen, Kontaktdaten, Danke mit Terminlink', async ({ page }) => {
  let posted: Record<string, string> | undefined;
  await page.route('**/api/beta', async (route) => {
    const body = route.request().postData() ?? '';
    posted = Object.fromEntries([...body.matchAll(/name="([^"]+)"\r\n\r\n([\s\S]*?)\r\n--/g)].map((m) => [m[1], m[2]]));
    await route.fulfill({ json: { success: true } });
  });
  await page.goto('/');
  const quiz = page.locator('#warteliste form[data-beta-quiz]');
  const step = () => quiz.locator('.quiz-step:not([hidden])');

  await step().getByRole('button', { name: 'Für unseren eigenen Betrieb' }).click();

  // Mehrfachauswahl: „Weiter“ erst nach der ersten Wahl, Freitext bei „Etwas anderes“
  await expect(step().locator('.quiz-next')).toBeDisabled();
  await step().getByRole('button', { name: 'Canva' }).click();
  await step().getByRole('button', { name: 'Etwas anderes' }).click();
  await step().locator('.quiz-free input').fill('Figma');
  await step().locator('.quiz-actions .quiz-next').click();

  await step().getByRole('button', { name: 'Instagram' }).click();
  await step().getByRole('button', { name: 'LinkedIn' }).click();
  await step().locator('.quiz-next').click();

  await step().getByRole('button', { name: '2 bis 5 Stunden' }).click();

  await step().locator('textarea').fill('Jede Woche drei Posts.');
  await step().locator('input[name="name"]').fill('Test Person');
  await step().locator('input[name="email"]').fill('test@example.com');
  await step().getByRole('button', { name: 'Beta-Platz anfragen' }).click();

  await expect(quiz.locator('.quiz-done')).toBeVisible();
  await expect(quiz.locator('[data-booking]')).toHaveAttribute('href', /cal\.com/);

  const answers = JSON.parse(posted!.answers) as Array<{ questionId: string; optionId: string; detail?: string }>;
  expect(answers.map((a) => a.questionId)).toEqual(['rolle', 'tools', 'kanaele', 'zeit', 'wunsch']);
  expect(answers[1]).toMatchObject({ optionId: 'canva,anderes', detail: 'Figma' });
  expect(answers[2].optionId).toBe('instagram,linkedin');
  expect(posted!.funnel).toBe('campaignbench-beta');
});

test('Ideenboard: Vorschlag erzeugt eine neue Runde', async ({ page }) => {
  await page.goto('/ideenboard/');
  const board = page.locator('[data-demo="board"]').first();
  const card = board.locator('.ib-card').nth(1);
  await expect(card.locator('.ib-round')).toHaveText('Runde 2');
  await card.click();
  await board.getByRole('button', { name: /Headline schärfer/ }).click();
  await expect(board.locator('.ib-card').nth(1).locator('.ib-round')).toHaveText('Runde 3');
});

test('Briefaktion: Blättern wechselt den Empfänger, Layout ändert den Brief', async ({ page }) => {
  await page.goto('/briefaktionen/');
  const demo = page.locator('[data-demo="letter"]');
  await expect(demo.locator('.lt-addr')).toContainText('Kanaltechnik Nordlicht');
  await demo.locator('[data-step="1"]').click();
  await expect(demo.locator('.lt-addr')).toContainText('Gerüstbau Elbmarsch');
  await expect(demo.locator('.lt-shot')).toBeVisible();
  await demo.locator('[data-layout="kurz"]').click();
  await expect(demo.locator('.lt-shot')).toHaveCount(0);
  // Der Schalter nimmt die gelben Markierungen weg
  await demo.locator('[data-marks]').uncheck();
  await expect(demo.locator('.lt-paper')).not.toHaveClass(/marks/);
});
