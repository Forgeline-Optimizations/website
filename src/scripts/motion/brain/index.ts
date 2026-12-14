import type { Mesh } from './mesh.worker';
import { createRenderer } from './renderer';

// Alleen aangeroepen vanuit de desktopcontext van gsap.matchMedia.
// Het beeld uit de HTML blijft staan totdat het eerste WebGL-frame klaar is.
export function setupBrain(canvas: HTMLCanvasElement, hero: HTMLElement) {
  const events = new AbortController();
  const { signal } = events;
  let worker: Worker | undefined;
  let renderer: ReturnType<typeof createRenderer> | undefined;
  let visible = false;
  let frame = 0,
    last = 0,
    time = 0,
    animateUntil = 0;
  let targetX = 0,
    targetY = 0,
    x = 0,
    y = 0;

  function wake() {
    if (frame || !visible || document.hidden || !renderer) return;
    frame = requestAnimationFrame(draw);
  }

  // Na de korte introductie of de laatste muisbeweging komt het beeld tot rust.
  function play() {
    animateUntil = performance.now() + 4500;
    wake();
  }

  function draw(now: number) {
    frame = 0;
    if (!visible || document.hidden || !renderer) return;
    const dt = Math.min(0.064, (now - last) / 1000);
    last = now;
    time += dt;
    const ease = 1 - Math.exp(-dt * 9);
    x += (targetX - x) * ease;
    y += (targetY - y) * ease;
    renderer.draw(time, x, y);
    if (!canvas.hasAttribute('data-ready')) canvas.dataset.ready = '';
    if (now < animateUntil) wake();
  }

  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas;
    const ratio = Math.min(devicePixelRatio, 2, 1600 / Math.max(w, h));
    canvas.width = Math.max(1, Math.round(w * ratio));
    canvas.height = Math.max(1, Math.round(h * ratio));
    wake();
  }

  function start() {
    try {
      const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' });
      if (!gl) return cleanup();
      worker = new Worker(new URL('./mesh.worker.ts', import.meta.url), { type: 'module' });
      worker.onerror = cleanup;
      worker.onmessage = ({ data }: MessageEvent<Mesh>) => {
        worker?.terminate();
        worker = undefined;
        try {
          renderer = createRenderer(gl, data);
          play();
        } catch {
          cleanup();
        }
      };
    } catch {
      cleanup();
    }
  }

  const size = new ResizeObserver(resize);
  size.observe(canvas);
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !worker && !renderer) start();
    wake();
  });
  visibility.observe(canvas);
  document.addEventListener('visibilitychange', wake, { signal });
  canvas.addEventListener('webglcontextlost', cleanup, { signal });

  // Het canvas zelf vangt nooit muisacties af. Ook boven de tekst volgt het licht de muis.
  hero.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType !== 'mouse' || event.buttons !== 0) return;
      const rect = hero.getBoundingClientRect();
      targetX = (2 * (event.clientX - rect.left)) / rect.width - 1;
      targetY = 1 - (2 * (event.clientY - rect.top)) / rect.height;
      play();
    },
    { signal },
  );
  hero.addEventListener(
    'pointerleave',
    () => {
      targetX = targetY = 0;
      play();
    },
    { signal },
  );

  function cleanup() {
    events.abort();
    size.disconnect();
    visibility.disconnect();
    worker?.terminate();
    renderer?.dispose();
    cancelAnimationFrame(frame);
    delete canvas.dataset.ready;
  }
  return cleanup;
}
