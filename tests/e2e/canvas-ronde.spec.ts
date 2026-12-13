// Fase 9 (ADR-017): hoofdstuknamen, rondere vormen, Over mij terug.
import { expect, test } from './fixtures';
import { nl } from '../../src/i18n/nl';
import { site } from '../../src/data/site';

const chapters = [
  ['missie', nl.missie.name],
  ['werkwijze', nl.werkwijze.name],
  ['aanbod', nl.aanbod.name],
  ['cases', nl.cases.name],
  ['over-mij', nl.overMij.name],
  ['contact', nl.contact.name],
] as const;

test('chapter names instead of numbers', async ({ page }) => {
  await page.goto('/');
  for (const [id, name] of chapters) {
    await expect(page.locator(`#${id} .chapter__name`)).toHaveText(name);
  }
  const numerals = await page
    .locator('.fl-numeral')
    .evaluateAll((els) => els.filter((e) => /^\s*\d{2}\s*$/.test(e.textContent ?? '')).length);
  expect(numerals).toBe(0);
  await expect(page.locator('.fl-section-head .fl-kicker')).toHaveCount(0);
});

test('buttons radius 5', async ({ page }, testInfo) => {
  await page.goto('/');
  const buttons = [page.locator('#chaos .fl-btn--primary').first(), page.locator('#aanbod .fl-btn').first()];
  if (testInfo.project.name === 'desktop') buttons.push(page.locator('.fl-nav .fl-btn--primary'));
  for (const button of buttons) {
    await expect(button).toHaveCSS('border-top-left-radius', '5px');
  }
});

for (const viewport of [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
]) {
  test(`hero tiles radius 16 at ${viewport.width}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto('/');
    const radii = await page
      .locator('#chaos .hero__node')
      .evaluateAll((els) =>
        els.filter((e) => e.getClientRects().length > 0).map((e) => getComputedStyle(e).borderTopLeftRadius),
      );
    expect(radii.length).toBeGreaterThan(0);
    for (const r of radii) expect(r).toBe('16px');
  });
}

test('markers are round', async ({ page }) => {
  await page.goto('/');
  const round = await page.evaluate(() => {
    const check = (el: Element | null, pseudo?: string) => {
      if (!el) return 'ontbreekt';
      const s = getComputedStyle(el, pseudo);
      const r = parseFloat(s.borderTopLeftRadius);
      return s.borderTopLeftRadius.endsWith('%') ? r >= 50 : r >= parseFloat(s.width) / 2;
    };
    return {
      nav: check(document.querySelector('.fl-nav__chapters a'), '::before'),
      service: check(document.querySelector('.fl-service__list li'), '::before'),
      tag: check(document.querySelector('.fl-tag'), '::before'),
      tick: check(document.querySelector('.fl-tick')),
    };
  });
  expect(round).toEqual({ nav: true, service: true, tag: true, tick: true });
});

test('over mij is back', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('#over-mij');
  await expect(section.locator(`img[alt="${nl.overMij.photoAlt}"]`)).toHaveCount(1);
  await expect(section).toContainText('Sander Nales');
  await expect(section.locator(`a[href="mailto:${site.personalEmail}"]`)).toHaveText(site.personalEmail);
  await expect(section.locator('.fl-profile__facts li')).toHaveCount(3);
});

test('nav says Over mij', async ({ page }) => {
  await page.goto('/');
  const links = page.locator('nav.fl-nav a[href="#over-mij"]');
  await expect(links.first()).toHaveText('Over mij');
  await expect(page.locator('nav.fl-nav a[href="#team"]')).toHaveCount(0);
});
