import { expect, test } from './fixtures';

// Oude uitleg per oordeel (fase 7–8); Beoordeling toont sinds fase 9 alleen de situatie en het oordeel.
const oldReasons = [
  'Vaste stappen en vaste regels',
  'snellere chaos',
  'Hier helpt AI echt',
  'Klanten willen een mens',
];

test('three tiles in order', async ({ page }) => {
  await page.goto('/#werkwijze');
  const tiles = page.locator('#werkwijze .wk-tile[data-step]');
  await expect(tiles).toHaveCount(3);
  const ids = await tiles.evaluateAll((els) => els.map((e) => e.getAttribute('data-step')));
  expect(ids).toEqual(['analyse', 'beoordeling', 'advies']);
  for (const tile of await tiles.all()) await expect(tile.locator('h3')).toHaveCount(1);
});

test('core message', async ({ page }) => {
  await page.goto('/#werkwijze');
  await expect(page.locator('#werkwijze')).toContainText('Niet alles moet automatisch');
  await expect(page.locator('#werkwijze')).toContainText('niet alles heeft AI nodig');
});

/** Links/boven van tekst en beeld per kaart, gemeten zonder animatie-offsets (JS uit). */
async function boxes(browser: import('@playwright/test').Browser, width: number, height: number) {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width, height } });
  const page = await context.newPage();
  await page.goto('/');
  const result = await page.locator('#werkwijze .wk-tile').evaluateAll((els) =>
    els.map((el) => {
      const text = el.querySelector('.wk-tile__text')!.getBoundingClientRect();
      const media = el.querySelector('.wk-tile__media')!.getBoundingClientRect();
      return { id: el.getAttribute('data-step'), text, media };
    }),
  );
  await context.close();
  return result;
}

test('beoordeling is mirrored on desktop', async ({ browser }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'alleen desktop');
  for (const { id, text, media } of await boxes(browser, 1440, 900)) {
    if (id === 'beoordeling') expect(media.left, id).toBeLessThan(text.left);
    else expect(text.left, id!).toBeLessThan(media.left);
  }
});

test('same order on mobile', async ({ browser }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'alleen mobiel');
  for (const { id, text, media } of await boxes(browser, 390, 844)) {
    expect(text.bottom, id!).toBeLessThanOrEqual(media.top + 1);
  }
});

test('advies line stops at roadmap', async ({ page }) => {
  await page.goto('/#werkwijze');
  const advies = page.locator('#werkwijze [data-step="advies"]');
  await advies.scrollIntoViewIfNeeded();
  const [line, last] = await Promise.all([
    advies.locator('.wk-report__line').boundingBox(),
    advies.locator('.fl-node').last().boundingBox(),
  ]);
  expect(line!.y + line!.height).toBeLessThanOrEqual(last!.y + last!.height);
});

test('four outcomes, no explanations', async ({ page }) => {
  await page.goto('/#werkwijze');
  const items = page.locator('#werkwijze .wk-verdicts__item');
  await expect(items).toHaveCount(4);
  const text = await page.locator('#werkwijze').innerText();
  for (const reason of oldReasons) expect(text).not.toContain(reason);
});

test('rail has three ticks', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#werkwijze .chapter__rail .wk-tick')).toHaveCount(3);
});

test('no example process', async ({ page }) => {
  await page.goto('/#werkwijze');
  const text = await page.locator('#werkwijze').innerText();
  for (const word of ['Collega', 'Binnenkomst', 'Verwerken']) expect(text).not.toContain(word);
});

test('no concrete numbers', async ({ page }) => {
  await page.goto('/#werkwijze');
  const text = await page.locator('#werkwijze').innerText();
  expect(text).not.toMatch(/\d+\s?(min|uur|×\s?\d)/);
});

for (const [from, to] of [
  ['oordeel', 'werkwijze'],
  ['verkennen', 'werkwijze'],
  ['team', 'over-mij'],
]) {
  test(`old anchor #${from} redirects to #${to}`, async ({ page }) => {
    await page.goto(`/#${from}`);
    await expect(page).toHaveURL(new RegExp(`#${to}$`));
    await expect(page.locator(`#${to}`)).toBeInViewport();
  });
}
