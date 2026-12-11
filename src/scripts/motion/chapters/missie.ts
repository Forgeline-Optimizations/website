// 02 · Missie: blokken en kaarten faden eenmalig in, gestaffeld. Geen scrub, geen pin.
import type { MotionContext } from '../context';
import { fadeItems } from '../fade-items';

export function setup(c: MotionContext): void {
  fadeItems('missie', c);
}
