// Gedeelde, eenmalige fade voor rustige hoofdstukken (Missie, Business cases, Team): elke [data-motion-item]
// binnen het blok komt gestaffeld binnen zodra hij in beeld schuift. `batch` in plaats van één tijdlijn,
// want op mobiel staan de kaarten onder elkaar en kan het blok meerdere schermen hoog zijn.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { MotionContext } from './context';

export function fadeItems(name: string, c: MotionContext): void {
  const items = gsap.utils.toArray<HTMLElement>(`[data-motion="${name}"] [data-motion-item]`);
  if (!items.length) return;
  // Met autoAlpha zouden knoppen buiten beeld uit de tabvolgorde verdwijnen.
  gsap.set(items, { opacity: 0, y: 16 });
  ScrollTrigger.batch(items, {
    start: 'top 85%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration: c.tokens.durSlow,
        ease: 'power2.out',
        stagger: 0.08,
        overwrite: true,
      }),
  });
}
