import { expect, test } from './fixtures';
import { nl } from '../../src/i18n/nl';
import { site } from '../../src/data/site';
import { cases } from '../../src/data/cases';

const desktopSizes = [
  { width: 1440, height: 900 },
  { width: 1280, height: 800 },
];

test('hero says what we do, above the fold', async ({ page }) => {
  for (const size of desktopSizes) {
    await page.setViewportSize(size);
    await page.goto('/');
    const items = page.locator('#chaos .hero__services li');
    await expect(items).toHaveCount(4);
    for (const el of [
      page.locator('#chaos h1'),
      page.locator('#chaos .fl-lead'),
      page.locator('#chaos a[href="#contact"]'),
      ...(await items.all()),
    ]) {
      const box = (await el.boundingBox())!;
      expect(box.y + box.height).toBeLessThanOrEqual(size.height);
    }
  }
});

test('kernzin in the hero', async ({ page }) => {
  for (const size of desktopSizes) {
    await page.setViewportSize(size);
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const h1 = page.locator('#chaos h1');
    await expect(h1).toHaveText(nl.kernzin.titel);
    const lines = await h1.evaluate(
      (el: HTMLElement) => el.offsetHeight / parseFloat(getComputedStyle(el).lineHeight),
    );
    expect(Math.round(lines)).toBeLessThanOrEqual(2);
    await expect(page.locator('#chaos h1 + .hero__subtitle')).toHaveText(nl.kernzin.subtitel);
  }
});

test('kernzin everywhere', async ({ page }) => {
  await page.goto('/');
  const description = await page.locator('meta[name="description"]').getAttribute('content');
  expect(description!.startsWith(nl.kernzin.zin)).toBe(true);
  await page.goto('/visitekaart');
  await expect(page.locator('main')).toContainText(nl.kernzin.zin);
});

test('no horizontal overflow', async ({ page }) => {
  for (const width of [360, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(
      0,
    );
  }
});

test('mobile menu', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const menu = page.locator('[data-nav-menu]');
  const summary = menu.locator('summary');
  await expect(summary).toHaveText(nl.nav.menu);
  await summary.click();
  await expect(menu.getByRole('link')).toHaveCount(5);
  for (const link of await menu.getByRole('link').all()) {
    expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  }
  await menu.getByRole('link', { name: 'Business cases' }).click();
  await expect(page).toHaveURL(/#cases$/);
  await expect(menu).not.toHaveAttribute('open');

  await summary.click();
  await expect(menu).toHaveAttribute('open');
  await page.keyboard.press('Escape');
  await expect(menu).not.toHaveAttribute('open');
  await expect(summary).toBeFocused();

  await summary.click();
  await page.mouse.click(195, 700);
  await expect(menu).not.toHaveAttribute('open');
});

test('menu without JS', async ({ browser }) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  await page.goto('/');
  await page.locator('[data-nav-menu] summary').click();
  await page.locator('[data-nav-menu]').getByRole('link', { name: 'Over mij' }).click();
  await expect(page).toHaveURL(/#over-mij$/);
  await expect(page.locator('#over-mij')).toBeInViewport();
  await context.close();
});

test('we-form', async ({ page }) => {
  await page.goto('/');
  const text = await page.locator('#main').evaluate((el) => {
    const copy = el.cloneNode(true) as HTMLElement;
    copy.querySelector('[data-field="privacy"]')!.remove(); // daar spreekt de bezoeker
    copy.querySelector('#over-mij')!.remove(); // persoonlijke sectie, bewust in de ik-vorm (ADR-017)
    copy.querySelectorAll('script, style').forEach((s) => s.remove());
    return copy.textContent!;
  });
  expect(text).not.toMatch(/\b(ik|mij|mijn)\b/i);
});

test('no ownership language', async ({ page }) => {
  await page.goto('/');
  // Over mij is de uitzondering (ADR-017): daar staat "Oprichter".
  const text = await page.locator('body').evaluate((el) => {
    const copy = el.cloneNode(true) as HTMLElement;
    copy.querySelector('#over-mij')!.remove();
    copy.querySelectorAll('script, style').forEach((s) => s.remove());
    return copy.textContent!;
  });
  expect(text).not.toMatch(/oprichter|eigenaar|vennoot|\bCEO\b|\bCCO\b|\bCTO\b/i);
});

test('legal unchanged', async ({ page }) => {
  await page.goto('/');
  for (const text of [site.kvk, site.vat, site.address.street, site.address.postalCode]) {
    await expect(page.locator('footer')).toContainText(text);
  }
});

test('cases respect data', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.fl-cases > li')).toHaveCount(cases.filter((c) => c.published).length);
});
