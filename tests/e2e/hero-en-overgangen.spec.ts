// Fase 10 (ADR-018): breinbeeld in de hero, geen raster in de hero, raster komt op in Missie, overgangen licht/donker.
import { expect, test } from './fixtures';

for (const viewport of [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
]) {
  test(`brain poster with reduced motion at ${viewport.width}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const visual = page.locator('#chaos .hero__visual');
    await expect(visual).toHaveAttribute('aria-hidden', 'true');
    await expect(visual.locator('canvas')).toBeHidden();
    const img = visual.locator('img');
    await expect(img).toHaveAttribute('alt', '');
    await expect(img).toBeVisible();
    await expect(img).toHaveCSS('mix-blend-mode', 'lighten');
    await expect(page.locator('#chaos .fl-node')).toHaveCount(0);
  });
}

test('brain follows mouse movement and ignores dragging', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', '3D alleen op desktop');
  await page.clock.install({ time: 0 });
  await page.goto('/');
  const canvas = page.locator('[data-motion="hero-brain"]');
  await expect(canvas).toBeVisible({ timeout: 15_000 });
  await expect(canvas).toHaveCSS('pointer-events', 'none');
  await expect(page.locator('.hero__visual img')).toBeHidden();

  // Laat de introductie aflopen. De eerste muisbeweging moet het brein zelf weer activeren.
  await page.clock.pauseAt(60_000);

  // Lees de echte rotatiematrix uit. De vonk beweegt ook zonder muis,
  // dus twee verschillende screenshots bewijzen nog geen interactie.
  const tilt = await canvas.evaluateHandle((el: HTMLCanvasElement) => {
    const gl = el.getContext('webgl2')!;
    const setMatrix = gl.uniformMatrix3fv.bind(gl);
    const state = { yaw: 0, frames: 0 };
    gl.uniformMatrix3fv = (...args) => {
      state.yaw = Array.from(args[2])[6]; // sin van de draaihoek rond de verticale as
      state.frames++;
      setMatrix(...args);
    };
    return state;
  });
  // Op een trage CI-runner kan de animatie al stoppen voordat er vier frames zijn getekend.
  // Stap per frame met de maximale tijdstap van de renderer, ook bij softwarematige WebGL.
  const readTilt = async () => {
    for (let i = 0; i < 6; i++) await page.clock.fastForward(64);
    return tilt.jsonValue();
  };
  await page.mouse.move(1410, 320);
  const right = await readTilt();
  expect(right.yaw).toBeGreaterThan(0.05);

  await page.mouse.down();
  await page.mouse.move(80, 320);
  const dragging = await readTilt();
  expect(dragging.frames).toBeGreaterThan(right.frames + 3);
  expect(dragging.yaw).toBeGreaterThan(0);
  await page.mouse.up();
  await page.mouse.move(30, 320);
  expect((await readTilt()).yaw).toBeLessThan(-0.05);

  await page.clock.resume();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(canvas).toBeHidden();
  await expect(page.locator('.hero__visual img')).toBeVisible();
});

test('brain poster remains visible without WebGL', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', '3D alleen op desktop');
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      ...args: Parameters<typeof getContext>
    ) {
      if (args[0] === 'webgl2') {
        this.dataset.unavailable = '';
        return null;
      }
      return getContext.apply(this, args);
    } as typeof getContext;
  });
  await page.goto('/');
  await expect(page.locator('.hero__visual canvas')).toHaveAttribute('data-unavailable', '', {
    timeout: 10_000,
  });
  await expect(page.locator('.hero__visual img')).toBeVisible();
});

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
