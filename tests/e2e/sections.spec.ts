import { expect, test } from './fixtures';
import { nl } from '../../src/i18n/nl';
import { site } from '../../src/data/site';
import { verdicts } from '../../src/data/verdicts';

const order = ['chaos', 'missie', 'werkwijze', 'aanbod', 'cases', 'over-mij', 'contact'];
const titles: Record<string, string> = {
  missie: nl.missie.title,
  werkwijze: nl.werkwijze.title,
  aanbod: nl.aanbod.title,
  cases: nl.cases.title,
  'over-mij': nl.overMij.title,
  contact: nl.contact.title,
};

test('chapters in order', async ({ page }) => {
  await page.goto('/');
  const ids = await page.locator('main > section[id]').evaluateAll((els) => els.map((e) => e.id));
  expect(ids).toEqual(order);
});

test('headings', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('#chaos h1')).toHaveText(nl.hero.title);
  for (const [id, title] of Object.entries(titles)) {
    await expect(page.locator(`#${id} h2`)).toHaveText(title);
  }
});

test('themes', async ({ page }) => {
  await page.goto('/');
  for (const id of order) {
    const theme = id === 'aanbod' || id === 'contact' ? 'light' : 'dark';
    await expect(page.locator(`#${id}`)).toHaveAttribute('data-theme', theme);
  }
});

for (const js of [false, true]) {
  test(`verdict list shows four outcomes ${js ? 'with' : 'without'} JS`, async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: js });
    const page = await context.newPage();
    await page.goto('/#werkwijze');
    const items = page.locator('#werkwijze .wk-verdicts__item');
    await expect(items).toHaveCount(verdicts.length);
    for (const item of await items.all()) await expect(item.locator('.fl-badge')).toHaveCount(1);
    await context.close();
  });
}

test('form posts to Web3Forms', async ({ page }) => {
  await page.goto('/');
  const form = page.locator('form[data-contact-form]');
  await expect(form).toHaveAttribute('action', 'https://api.web3forms.com/submit');
  await expect(form).toHaveAttribute('method', /post/i);
  await expect(form.locator('input[name="redirect"]')).toHaveValue(site.formRedirect);
  await expect(form.locator('input[name="botcheck"]')).toHaveCount(1);
  // novalidate zet contact-form.ts pas met JS (zie contact.spec.ts).
  for (const name of ['name', 'email', 'message', 'privacy']) {
    await expect(form.locator(`[name="${name}"]`)).toHaveAttribute('required', '');
  }
  await expect(form.locator('[data-forge-anchor="end"]')).toHaveAttribute('type', 'submit');
});

test('nav follows scroll', async ({ page }, testInfo) => {
  await page.goto('/');
  const nav = page.locator('nav.fl-nav');
  await page.locator('#aanbod h2').scrollIntoViewIfNeeded();
  await page.evaluate(() => {
    const el = document.getElementById('aanbod')!;
    window.scrollTo({ top: el.offsetTop + 100, behavior: 'instant' });
  });
  await expect(nav).toHaveAttribute('data-theme', 'light');
  if (testInfo.project.name === 'desktop') {
    await expect(nav.getByRole('link', { name: 'Aanbod' })).toHaveAttribute('aria-current', 'step');
    await expect(nav.getByRole('link', { name: 'Aanpak' })).toHaveClass(/is-done/);
  }

  await page.evaluate(() => {
    const el = document.getElementById('contact')!;
    window.scrollTo({ top: el.offsetTop + 100, behavior: 'instant' });
  });
  await expect(nav).toHaveAttribute('data-theme', 'light');
  if (testInfo.project.name === 'desktop') {
    // Contact heeft geen eigen navlabel (net als de hero): dan staan alle gelabelde hoofdstukken
    // op is-done.
    await expect(nav.locator('.fl-nav__chapters [data-nav-chapter].is-done')).toHaveCount(
      nl.nav.chapters.length,
    );
  }
});

test('mobile layout', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'alleen mobiel');
  await page.goto('/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  await expect(page.locator('#chaos .fl-node:visible')).toHaveCount(3);
});

test('no horizontal scroll at in-between widths', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'breedtes los van het apparaat');
  for (const width of [900, 1024, 1099, 1100, 1199, 1200, 1279, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(overflow, `breedte ${width}`).toBeLessThanOrEqual(0);
  }
});
