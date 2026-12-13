// 01 · Hero: de strook "Wat we doen" fadet eenmalig in. Het breinbeeld staat stil (ADR-018).
import { gsap } from 'gsap';
import type { MotionContext } from '../context';

export function setup(c: MotionContext): void {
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
}
