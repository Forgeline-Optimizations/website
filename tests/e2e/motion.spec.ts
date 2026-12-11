import { expect, test, type Page } from './fixtures';

/** Wacht tot motion/index.ts draait (lazy na `load`). */
async function motionReady(page: Page) {
  await page.goto('/');
  await expect(page.locator('html')).toHaveClass(/forge-js/, { timeout: 10_000 });
}

async function scrollToY(page: Page, y: number) {
  await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
  // ScrollTrigger rendert op de volgende frame; scrub ijlt 0,6 s na.
  await page.waitForTimeout(150);
}

const sectionTop = (page: Page, id: string) =>
  page.evaluate((s) => document.getElementById(s)!.getBoundingClientRect().top + scrollY, id);

/** Getekende lengte van de opgelichte lijn: lengte van het `d`-pad. */
const litLength = (page: Page) =>
  page.evaluate(() => {
    const lit = document.querySelector<SVGPathElement>('[data-forge-lit]')!;
    return lit.getAttribute('d') ? lit.getTotalLength() : 0;
  });

async function expectEndState(page: Page) {
  await expect(page.locator('html')).not.toHaveClass(/forge-js/);
  const nodes = page.locator('#werkwijze [data-step="advies"] .fl-node');
  await expect(nodes).toHaveCount(5);
  for (const node of await nodes.all()) await expect(node).toHaveAttribute('data-state', 'automated');
  await expect(page.locator('[data-step="verkennen"] .wk-intake__box[data-filled]')).toHaveCount(4);
  await expect(page.locator('[data-forge-svg]')).toBeHidden();
  const rail = await page
    .locator('#werkwijze .chapter__rail')
    .evaluate((el) => getComputedStyle(el, '::before').display);
  expect(rail).toBe('block');
}

test('reduced motion = end state', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.waitForLoadState('load');
  await page.waitForTimeout(1500); // ruim na het lazy laden
  await expectEndState(page);
});

test('no JS = end state', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/');
  await expectEndState(page);
  await context.close();
});

test('forge line draws', async ({ page }) => {
  await motionReady(page);
  const atStart = await litLength(page);
  await scrollToY(page, await sectionTop(page, 'aanbod'));
  await expect.poll(() => litLength(page)).toBeGreaterThan(atStart + 1000);
});

test('head follows', async ({ page }) => {
  await motionReady(page);
  const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  let last = -Infinity;
  for (const f of [0.1, 0.3, 0.5, 0.7, 0.9]) {
    await scrollToY(page, Math.round(max * f));
    const y = Number(await page.locator('[data-forge-head]').getAttribute('y'));
    expect(y, `kopje bij ${f}`).toBeGreaterThan(last);
    last = y;
  }
});

test('line ends at the submit button', async ({ page }) => {
  await motionReady(page);
  await scrollToY(page, 1e7);
  const [head, button] = await Promise.all([
    page.locator('[data-forge-head]').boundingBox(),
    page.locator('[data-forge-anchor="end"]').boundingBox(),
  ]);
  expect(Math.abs(head!.x + head!.width - button!.x)).toBeLessThanOrEqual(2);
  expect(Math.abs(head!.y + head!.height / 2 - (button!.y + button!.height / 2))).toBeLessThanOrEqual(2);
});

test('anchors still land', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'mobiel: zie mobile menu in herpositionering.spec.ts');
  await motionReady(page);
  for (const [name, id] of [
    ['Aanpak', 'werkwijze'],
    ['Team', 'team'],
  ]) {
    await page.locator('nav.fl-nav').getByRole('link', { name, exact: true }).click();
    const top = () => page.locator(`#${id}`).evaluate((el) => Math.round(el.getBoundingClientRect().top));
    await expect.poll(top).toBeLessThanOrEqual(80);
    expect(await top()).toBeGreaterThanOrEqual(-1);
  }
});

test('no layout shift from motion', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveClass(/forge-js/, { timeout: 10_000 });
  await page.waitForTimeout(1000);
  const cls = await page.evaluate(
    () =>
      new Promise<number>((resolve) => {
        let total = 0;
        new PerformanceObserver((list) => {
          for (const e of list.getEntries() as (PerformanceEntry & {
            value: number;
            hadRecentInput: boolean;
          })[]) {
            if (!e.hadRecentInput) total += e.value;
          }
        }).observe({ type: 'layout-shift', buffered: true });
        setTimeout(() => resolve(total), 200);
      }),
  );
  expect(cls).toBeLessThan(0.05);
});

test('advies switches on', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'mobiel: geen node-choreografie');
  await motionReady(page);
  const step = page.locator('#werkwijze [data-step="advies"]');
  const nodes = step.locator('.fl-node');
  const top = await step.evaluate((el) => el.getBoundingClientRect().top + scrollY);

  await scrollToY(page, top - 800);
  for (const node of await nodes.all()) await expect(node).toHaveAttribute('data-state', 'standard');
  await scrollToY(page, top + 100);
  for (const node of await nodes.all()) await expect(node).toHaveAttribute('data-state', 'automated');
  await scrollToY(page, top - 800);
  for (const node of await nodes.all()) await expect(node).toHaveAttribute('data-state', 'standard');
});

test('rail ticks sit next to their step label', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'ticks alleen op desktop');
  await motionReady(page);
  const offsets = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('[data-forge-tick]')].map((tick) => {
      const label = document.querySelector(`[data-step="${tick.dataset.forgeTick}"] .fl-step__label`)!;
      const mid = (r: DOMRect) => r.top + r.height / 2;
      return Math.abs(mid(tick.getBoundingClientRect()) - mid(label.getBoundingClientRect()));
    }),
  );
  expect(offsets).toHaveLength(5);
  for (const offset of offsets) expect(offset).toBeLessThanOrEqual(2);
});

test('gsap only on home', async ({ page }) => {
  const scripts: string[] = [];
  page.on('request', (r) => r.resourceType() === 'script' && scripts.push(r.url()));
  await page.goto('/privacy/');
  await page.waitForLoadState('load');
  await page.waitForTimeout(1000);
  expect(
    await page.evaluate(() => 'gsap' in window || document.documentElement.classList.contains('forge-js')),
  ).toBe(false);
  // De motion-chunk heet naar zijn ingang (index) of bevat ScrollTrigger; geen van beide hoort hier.
  const bodies = await Promise.all(scripts.map((url) => page.request.get(url).then((r) => r.text())));
  expect(bodies.some((b) => b.includes('ScrollTrigger'))).toBe(false);
});
