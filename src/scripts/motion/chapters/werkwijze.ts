// 03 · Aanpak (ADR-016): vijf stappen, geen pin — elke stap scrubt terwijl hij door het beeld schuift
// (start 'top 80%', end 'center 50%'). Rail-ticks per stap lichten op zodra hun stap bereikt is.
// Mobiel: alleen fades per stap; de flow in "Advies" loopt via CSS, los van JS.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { MotionContext } from '../context';

const TICK = 12;

export function setup(c: MotionContext): void | (() => void) {
  const root = document.querySelector<HTMLElement>('#werkwijze');
  if (!root) return;

  if (c.mobile) {
    root.querySelectorAll<HTMLElement>('.fl-step__visual').forEach((visual) => {
      // De verdict-kaart is interactief: eenmaal zichtbaar nooit meer terugdraaien, anders verdwijnt hij
      // (autoAlpha 0) zodra een tik op een chip de pagina net over de triggerlijn terugschuift.
      const interactive = visual.querySelector('[data-verdict-root]') !== null;
      gsap.from(visual, {
        autoAlpha: 0,
        y: 16,
        duration: c.tokens.durSlow,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: visual,
          start: 'top 85%',
          toggleActions: interactive ? 'play none none none' : 'play none none reverse',
        },
      });
    });
    return;
  }

  const cleanups: (() => void)[] = [];
  const stepOf = (id: string) => root.querySelector<HTMLElement>(`[data-step="${id}"]`);
  const all = (step: HTMLElement, sel: string) => [...step.querySelectorAll<HTMLElement>(sel)];

  // Ticks op de rail: hoogte gelijk met het label van hun stap, opnieuw gemeten bij elke refresh.
  const ticks = new Map(all(root, '[data-forge-tick]').map((t) => [t.dataset.forgeTick!, t]));
  const lightTick = (id: string, on: boolean) => ticks.get(id)?.toggleAttribute('data-lit', on);
  const placeTicks = () => {
    // Eerst alles meten, dan pas schrijven: anders dwingt elke tick een nieuwe layout af.
    const tops = [...ticks].map(([id, tick]) => {
      const label = stepOf(id)!.querySelector('.fl-step__label')!.getBoundingClientRect();
      const rail = tick.parentElement!.getBoundingClientRect();
      return label.top + label.height / 2 - rail.top - TICK / 2;
    });
    [...ticks.values()].forEach((tick, i) => (tick.style.top = `${tops[i]}px`));
  };
  placeTicks();
  ScrollTrigger.addEventListener('refresh', placeTicks);
  cleanups.push(() => {
    ScrollTrigger.removeEventListener('refresh', placeTicks);
    ticks.forEach((tick) => {
      tick.removeAttribute('data-lit');
      tick.style.top = '';
    });
  });

  /** Gescrubde tijdlijn voor één stap; `onProgress` zet staten (attributen) die ook terug moeten kunnen. */
  const scrubbed = (id: string, step: HTMLElement, onProgress: (progress: number) => void) => {
    onProgress(0);
    return gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: step,
        start: 'top 80%',
        end: 'center 50%',
        scrub: 0.6,
        onUpdate: (self) => onProgress(self.progress),
        onEnter: () => lightTick(id, true),
        onLeaveBack: () => lightTick(id, false),
      },
    });
  };

  // 01 · Verkennen — chips in, de lijnen lopen samen (clip-path: de stippels blijven stippels), daarna
  // vullen de vierkantjes zich één voor één.
  const verkennen = stepOf('verkennen');
  if (verkennen) {
    const boxes = all(verkennen, '.wk-intake__box');
    const fill = (p: number) => boxes.forEach((b, i) => b.toggleAttribute('data-filled', p >= 0.6 + i * 0.1));
    scrubbed('verkennen', verkennen, fill)
      .fromTo(all(verkennen, '.fl-chip'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, stagger: 0.1 }, 0)
      .fromTo(
        verkennen.querySelector('.wk-intake__merge'),
        { clipPath: 'inset(0 100% 0 0)' },
        { clipPath: 'inset(0 0% 0 0)', duration: 0.3 },
        0.3,
      )
      .to({}, { duration: 0.4 });
    cleanups.push(() => fill(1));
  }

  // 02 · In kaart — de middelste stap wordt gekozen, de verbinding tekent zich, dan de balken.
  const kaart = stepOf('kaart');
  if (kaart) {
    const marked = kaart.querySelector('.wk-record__node[data-marked]');
    const mark = (p: number) => marked?.toggleAttribute('data-marked', p >= 0.1);
    scrubbed('kaart', kaart, mark)
      .fromTo(
        kaart.querySelector('.wk-record__link'),
        { scaleY: 0, transformOrigin: 'center top' },
        { scaleY: 1, duration: 0.2 },
        0.1,
      )
      .fromTo(
        all(kaart, '.wk-record__bar'),
        { scaleX: 0, transformOrigin: 'left center' },
        { scaleX: 1, duration: 0.2, stagger: 0.1 },
        0.3,
      );
    cleanups.push(() => mark(1));
  }

  // 03 · Scoren — een markering loopt langs de vijf criteria; aan het eind zijn alle rijen gelijk.
  const score = stepOf('score');
  if (score) {
    const rows = all(score, 'tbody tr');
    const highlight = (p: number) => {
      const at = p > 0 && p < 1 ? Math.floor(p * rows.length) : -1;
      rows.forEach((row, i) => row.toggleAttribute('data-active', i === at));
    };
    scrubbed('score', score, highlight).to({}, { duration: 1 });
    cleanups.push(() => highlight(1));
  }

  // 04 · Oordeel — geen scroll-animatie; de kaart fadet eenmalig in (niet terug: hij is interactief).
  const oordeel = stepOf('oordeel');
  if (oordeel) {
    gsap.from(oordeel.querySelector('.fl-verdict'), {
      autoAlpha: 0,
      y: 16,
      duration: c.tokens.durSlow,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: oordeel,
        start: 'top 85%',
        toggleActions: 'play none none none',
        onEnter: () => lightTick('oordeel', true),
        onLeaveBack: () => lightTick('oordeel', false),
      },
    });
  }

  // 05 · Advies — de lijn tekent zich omlaag; de opleveringen gaan één voor één aan (ook weer terug).
  const advies = stepOf('advies');
  if (advies) {
    const nodes = all(advies, '.fl-node');
    const light = (p: number) =>
      nodes.forEach((n, i) => (n.dataset.state = p >= (i + 0.5) / nodes.length ? 'automated' : 'standard'));
    scrubbed('advies', advies, light).fromTo(
      advies.querySelector('.wk-report__line'),
      { scaleY: 0 },
      { scaleY: 1, duration: 1 },
      0,
    );
    cleanups.push(() => light(1));
  }

  return () => cleanups.forEach((fn) => fn());
}
