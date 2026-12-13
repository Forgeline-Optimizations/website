// 03 · Aanpak: drie kaarten (ADR-017), geen pin. Elke kaart fadet eenmalig in; in Beoordeling komen de vier
// oordelen gestaffeld binnen; in Advies tekent de lijn zich en gaan de opleveringen één voor één aan (gescrubd,
// dus ook weer terug). Rail-ticks per kaart lichten op zodra hun kaart bereikt is.
// Mobiel: alleen fades per kaart; de flow in "Advies" loopt via CSS, los van JS.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { MotionContext } from '../context';

const TICK = 12;

export function setup(c: MotionContext): void | (() => void) {
  const root = document.querySelector<HTMLElement>('#werkwijze');
  if (!root) return;
  const tiles = [...root.querySelectorAll<HTMLElement>('.wk-tile')];

  if (c.mobile) {
    tiles.forEach((tile) => {
      gsap.from(tile, {
        autoAlpha: 0,
        y: 16,
        duration: c.tokens.durSlow,
        ease: 'power2.out',
        scrollTrigger: { trigger: tile, start: 'top 85%', toggleActions: 'play none none reverse' },
      });
    });
    return;
  }

  const cleanups: (() => void)[] = [];
  const tileOf = (id: string) => root.querySelector<HTMLElement>(`[data-step="${id}"]`);
  const all = (el: HTMLElement, sel: string) => [...el.querySelectorAll<HTMLElement>(sel)];

  // Ticks op de rail: hoogte gelijk met het label van hun kaart, opnieuw gemeten bij elke refresh.
  const ticks = new Map(all(root, '[data-forge-tick]').map((t) => [t.dataset.forgeTick!, t]));
  const lightTick = (id: string, on: boolean) => ticks.get(id)?.toggleAttribute('data-lit', on);
  const placeTicks = () => {
    // Eerst alles meten, dan pas schrijven: anders dwingt elke tick een nieuwe layout af.
    const tops = [...ticks].map(([id, tick]) => {
      const label = tileOf(id)!.querySelector('.wk-tile__label')!.getBoundingClientRect();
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

  // Elke kaart: eenmalige fade bij 'top 80%'; de tick volgt de kaart (ook terug).
  tiles.forEach((tile) => {
    const id = tile.dataset.step!;
    const tl = gsap.timeline({
      defaults: { duration: c.tokens.durSlow, ease: 'power2.out' },
      scrollTrigger: {
        trigger: tile,
        start: 'top 80%',
        toggleActions: 'play none none none',
        onEnter: () => lightTick(id, true),
        onLeaveBack: () => lightTick(id, false),
      },
    });
    tl.from(tile, { autoAlpha: 0, y: 16 });
    if (id === 'beoordeling') {
      tl.from(all(tile, '.wk-verdicts__item'), { autoAlpha: 0, y: 8, stagger: 0.08 }, '-=0.3');
    }
  });

  // Advies — de lijn tekent zich omlaag; de opleveringen gaan één voor één aan (ook weer terug).
  const advies = tileOf('advies');
  if (advies) {
    const nodes = all(advies, '.fl-node');
    const light = (p: number) =>
      nodes.forEach((n, i) => (n.dataset.state = p >= (i + 0.5) / nodes.length ? 'automated' : 'standard'));
    light(0);
    gsap
      .timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: advies,
          start: 'top 80%',
          end: 'center 50%',
          scrub: 0.6,
          onUpdate: (self) => light(self.progress),
        },
      })
      .fromTo(advies.querySelector('.wk-report__line'), { scaleY: 0 }, { scaleY: 1, duration: 1 }, 0);
    cleanups.push(() => light(1));
  }

  return () => cleanups.forEach((fn) => fn());
}
