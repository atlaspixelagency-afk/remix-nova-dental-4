import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

export { gsap, ScrollTrigger, SplitText };

export const EDITORIAL_EASE = 'power3.out';

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export interface SplitRevealOptions {
  target: HTMLElement | null;
  trigger?: HTMLElement | null;
  start?: string;
  delay?: number;
  duration?: number;
  stagger?: number;
  yPercent?: number;
  splits: SplitText[];
}

/**
 * Splits a heading into masked lines and animates lines up into view.
 * Always resets the outer element's opacity to 1 so mask children reveal smoothly.
 */
export function revealSplitLines({
  target,
  trigger,
  start = 'top 84%',
  delay = 0,
  duration = 0.85,
  stagger = 0.085,
  yPercent = 110,
  splits,
}: SplitRevealOptions): void {
  if (!target) return;

  if (prefersReducedMotion()) {
    gsap.set(target, { opacity: 1, clearProps: 'transform' });
    return;
  }

  gsap.set(target, { opacity: 1 });

  const split = SplitText.create(target, {
    type: 'lines',
    mask: 'lines',
    linesClass: 'split-lines-mask',
    autoSplit: true,
    onSplit(self) {
      const animVars: gsap.TweenVars = {
        yPercent,
        opacity: 0,
        duration,
        stagger,
        delay,
        ease: EDITORIAL_EASE,
      };

      if (trigger) {
        animVars.scrollTrigger = {
          trigger,
          start,
          once: true,
        };
      }

      return gsap.from(self.lines, animVars);
    },
  });

  splits.push(split);
}

/**
 * Helper to wait for web fonts before measuring SplitText lines, respecting cancellation.
 */
export function afterFontsReady(callback: () => void): () => void {
  let cancelled = false;
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    document.fonts.ready.then(() => {
      if (!cancelled) {
        callback();
      }
    });
  } else {
    callback();
  }
  return () => {
    cancelled = true;
  };
}
