// Fase 10 (ADR-018): breinbeeld in de hero, geen raster in de hero, raster komt op in Missie, overgangen licht/donker.
import { expect, test } from './fixtures';

for (const viewport of [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
]) {
  test(`brain image at ${viewport.width}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto('/');
    const visual = page.locator('#chaos .hero__visual');
    await expect(visual).toHaveAttribute('aria-hidden', 'true');
    const img = visual.locator('img');
    await expect(img).toHaveAttribute('alt', '');
    await expect(img).toBeVisible();
    await expect(img).toHaveCSS('mix-blend-mode', 'lighten');
    await expect(page.locator('#chaos .fl-node')).toHaveCount(0);
  });
}

for (const viewport of [
  { width: 1440, height: 900 },
  { width: 1280, height: 800 },
]) {
  test(`hero fits above the fold at ${viewport.width}`, async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'desktopmaten');
    await page.setViewportSize(viewport);
    await page.goto('/');
    const { height, lineHeight, servicesBottom, innerHeight } = await page.evaluate(() => {
      const h1 = document.querySelector('#chaos h1')!;
      const services = document.querySelector('#chaos .hero__services')!;
      return {
        height: h1.getBoundingClientRect().height,
        lineHeight: parseFloat(getComputedStyle(h1).lineHeight),
        servicesBottom: services.getBoundingClientRect().bottom,
        innerHeight: window.innerHeight,
      };
    });
    expect(height).toBeLessThanOrEqual(2 * lineHeight + 2);
    expect(servicesBottom).toBeLessThan(innerHeight);
  });
}

test('no grid in the hero', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#chaos')).toHaveCSS('background-image', 'none');
});

test('grid fades in in missie', async ({ page }) => {
  await page.goto('/');
  const missie = page.locator('#missie');
  await expect(missie).toHaveClass(/chapter--grid-fade-in/);
  const before = await missie.evaluate((el) => {
    const s = getComputedStyle(el, '::before');
    return {
      bg: s.backgroundImage,
      mask: s.getPropertyValue('mask-image') || s.getPropertyValue('-webkit-mask-image'),
    };
  });
  expect(before.bg).toContain('linear-gradient');
  expect(before.mask).not.toBe('none');
});

const edges: Record<string, string[]> = {
  werkwijze: ['fl-edge', 'fl-edge--bottom-to-light'],
  aanbod: ['fl-edge', 'fl-edge--top-from-dark', 'fl-edge--bottom-to-dark'],
  cases: ['fl-edge', 'fl-edge--top-from-light'],
  'over-mij': ['fl-edge', 'fl-edge--bottom-to-light'],
  contact: ['fl-edge', 'fl-edge--top-from-dark', 'fl-edge--bottom-to-footer'],
};

test('light/dark transitions', async ({ page }) => {
  await page.goto('/');
  for (const [id, classes] of Object.entries(edges)) {
    const section = page.locator(`#${id}`);
    for (const c of classes) await expect(section, `${id} ${c}`).toHaveClass(new RegExp(`\\b${c}\\b`));
  }
  for (const id of ['aanbod', 'contact']) {
    const bg = await page.locator(`#${id}`).evaluate((el) => getComputedStyle(el).backgroundImage);
    expect(bg.split('linear-gradient(').length - 1, id).toBeGreaterThanOrEqual(4);
  }
});

test('no dawn layer', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.fl-dawn')).toHaveCount(0);
});
