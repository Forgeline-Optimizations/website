import { expect, test } from './fixtures';
import { nl } from '../../src/i18n/nl';

for (const [section, items] of [
  ['missie', nl.missie.principles],
  ['aanbod', nl.aanbod.services],
] as const) {
  test(`${section} examples open independently and close with the keyboard`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`/#${section}`);
    const cards = page.locator(`#${section} .fl-tile`);
    await expect(cards).toHaveCount(items.length);
    for (const [i, item] of items.entries()) {
      const card = cards.nth(i);
      const button = card.getByRole('button', { name: item.title });
      const example = page.locator(`#${await button.getAttribute('aria-controls')}`);
      await expect(button).toHaveAttribute('aria-expanded', 'false');
      await expect(example).toBeHidden();
      await expect(card.locator('svg')).toBeVisible();
      if ('items' in item) await expect(card.getByRole('listitem')).toHaveText([...item.items]);

      // Klik op de kaart buiten de plusknop.
      await card.click({ position: { x: 30, y: 80 } });
      await expect(button).toHaveAttribute('aria-expanded', 'true');
      await expect(example).toBeVisible();
      await expect(example).toContainText(item.example);
      await expect(card).toHaveCSS('translate', 'none');
    }

    await expect(cards.locator('[aria-expanded="true"]')).toHaveCount(items.length);
    const first = cards.first().getByRole('button');
    await first.press('Space');
    await expect(cards.first().getByText(items[0].example, { exact: false })).toBeHidden();
    await first.press('Enter');
    await expect(first).toHaveAttribute('aria-expanded', 'true');
  });
}

test('cards stay in the tab order and lift on focus or hover after the entrance animation', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop');
  await page.goto('/');
  await expect(page.locator('html')).toHaveClass(/forge-js/);
  const first = page.locator('#missie .fl-tile').first();
  await page.locator('#chaos .hero__actions a').last().press('Tab');
  await expect(first.getByRole('button')).toBeFocused();
  await expect(first).toHaveCSS('translate', '0px -4px');
  const service = page.locator('#aanbod .fl-tile').first();
  await service.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await expect(page.locator('#aanbod [data-motion-item]').first()).toHaveCSS('opacity', '1');
  await service.hover();
  await expect(service).toHaveCSS('translate', '0px -4px');
  await expect(service.getByRole('button')).toHaveAttribute('aria-expanded', 'false');
});

for (const height of [844, 510]) {
  test(`opening a card brings the example into view on mobile at height ${height}`, async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== 'mobile');
    await page.setViewportSize({ width: 390, height });
    await page.goto('/');
    await expect(page.locator('html')).toHaveClass(/forge-js/);
    const card = page.locator('#aanbod .fl-tile').first();
    await card.evaluate((el) => el.scrollIntoView({ block: 'end', behavior: 'instant' }));
    await card.tap();
    await expect(card.getByRole('button')).toHaveAttribute('aria-expanded', 'true');
    await expect(card).toHaveCSS('translate', '0px -4px');
    await expect(card.locator('.fl-tile__example')).toBeInViewport({ ratio: 1 });
  });
}

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('all seven examples remain available', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.fl-tile__example:visible')).toHaveCount(7);
    await expect(page.locator('.fl-tile').getByRole('button')).toHaveCount(0);
  });
});
