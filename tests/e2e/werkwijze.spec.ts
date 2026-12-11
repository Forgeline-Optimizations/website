import { expect, test } from './fixtures';

test('five steps in order', async ({ page }) => {
  await page.goto('/#werkwijze');
  const steps = page.locator('#werkwijze .fl-step');
  await expect(steps).toHaveCount(5);
  const ids = await steps.evaluateAll((els) => els.map((e) => e.getAttribute('data-step')));
  expect(ids).toEqual(['verkennen', 'kaart', 'score', 'oordeel', 'advies']);
  for (const step of await steps.all()) await expect(step.locator('h3')).toHaveCount(1);
});

test('core message', async ({ page }) => {
  await page.goto('/#werkwijze');
  await expect(page.locator('#werkwijze')).toContainText('Niet alles moet automatisch');
  await expect(page.locator('#werkwijze')).toContainText('niet alles heeft AI nodig');
});

test('ai vs rules distinct', async ({ page }) => {
  await page.goto('/#werkwijze');
  await expect(page.locator('html')).toHaveClass(/forge-js/, { timeout: 10_000 });
  await page.locator('[data-step="oordeel"]').scrollIntoViewIfNeeded();
  await page.waitForTimeout(150);
  const badge = (id: string) => page.locator(`#verdict-${id} .fl-badge`);
  await page.locator('[data-verdict-step="overtypen"]').click();
  const rulesText = (await badge('overtypen').textContent())!.trim();
  await page.locator('[data-verdict-step="documenten"]').click();
  const aiText = (await badge('documenten').textContent())!.trim();
  expect(aiText).not.toEqual(rulesText);
  const iconOf = (id: string) => badge(id).locator('svg').innerHTML();
  expect(await iconOf('overtypen')).not.toEqual(await iconOf('documenten'));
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

test('score is a real table', async ({ page }) => {
  await page.goto('/#werkwijze');
  const table = page.locator('[data-step="score"] table');
  await expect(table.locator('caption')).toHaveCount(1);
  await expect(table.locator('tbody tr')).toHaveCount(5);
});

for (const [from, to] of [
  ['oordeel', 'werkwijze'],
  ['over-mij', 'team'],
]) {
  test(`old anchor #${from} redirects to #${to}`, async ({ page }) => {
    await page.goto(`/#${from}`);
    await expect(page).toHaveURL(new RegExp(`#${to}$`));
    await expect(page.locator(`#${to}`)).toBeInViewport();
  });
}
