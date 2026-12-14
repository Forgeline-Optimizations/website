// 01 · Hero: de strook "Wat we doen" fadet eenmalig in. Op desktop volgt het brein de muis.
import { gsap } from 'gsap';
import { setupBrain } from '../brain';
import type { MotionContext } from '../context';

export function setup(c: MotionContext): void | (() => void) {
  // ScrollTrigger in plaats van direct afspelen: op mobiel staat de strook onder de vouw.
  const services = document.querySelector<HTMLElement>('[data-motion="hero-services"]');
  if (services) {
    gsap.from(services.children, {
      autoAlpha: 0,
      y: 12,
      stagger: 0.08,
      duration: c.tokens.durSlow,
      ease: 'power2.out',
      scrollTrigger: { trigger: services, start: 'top 95%', once: true },
    });
  }

  if (c.desktop) {
    const canvas = document.querySelector<HTMLCanvasElement>('[data-motion="hero-brain"]');
    const hero = canvas?.closest<HTMLElement>('[data-chapter="01"]');
    if (canvas && hero) return setupBrain(canvas, hero);
  }
}
