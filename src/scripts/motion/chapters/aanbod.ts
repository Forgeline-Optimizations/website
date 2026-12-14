// 04 · Aanbod: de drie kaarten komen binnen (fade + 16px omhoog).
import { gsap } from 'gsap';
import type { MotionContext } from '../context';

export function setup(c: MotionContext): void {
  const root = document.querySelector<HTMLElement>('[data-motion="aanbod"]');
  if (!root) return;

  gsap.from(root.querySelectorAll('[data-motion-item]'), {
    opacity: 0,
    y: 16,
    stagger: 0.12,
    duration: c.tokens.durSlow,
    ease: 'power2.out',
    scrollTrigger: { trigger: root, start: 'top 70%', toggleActions: 'play none none none' },
  });
}
