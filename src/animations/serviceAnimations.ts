import {
  afterFontsReady,
  EDITORIAL_EASE,
  gsap,
  prefersReducedMotion,
  revealSplitLines,
  ScrollTrigger,
  type SplitText,
} from './gsapConfig';
import { initTestimonialsAndCtaAnimations } from './homeAnimations';

export function initServicePageAnimations(root: HTMLElement): () => void {
  const splits: SplitText[] = [];
  const mm = gsap.matchMedia();

  const ctx = gsap.context(() => {
    const reduced = prefersReducedMotion();

    // 1. Service Hero Intro + Concentric Line Parallax
    const hero = root.querySelector<HTMLElement>('.s-hero');
    if (hero) {
      const title = hero.querySelector<HTMLElement>('[data-s-hero="title"]');
      const ctaText = hero.querySelector<HTMLElement>('[data-s-hero="cta-text"]');
      const ctaBtn = hero.querySelector<HTMLElement>('[data-s-hero="cta-btn"]');

      if (reduced) {
        gsap.set([title, ctaText, ctaBtn].filter(Boolean), { opacity: 1, y: 0 });
      } else {
        revealSplitLines({ target: title, delay: 0.1, splits });
        if (ctaText) {
          gsap.to(ctaText, { opacity: 1, y: 0, duration: 0.75, delay: 0.25, ease: EDITORIAL_EASE });
        }
        if (ctaBtn) {
          gsap.to(ctaBtn, { opacity: 1, y: 0, duration: 0.75, delay: 0.35, ease: EDITORIAL_EASE });
        }

        const line1 = hero.querySelector<HTMLElement>('.s-hero__line--1');
        const line2 = hero.querySelector<HTMLElement>('.s-hero__line--2');

        if (line1 && line2) {
          mm.add('(hover: hover) and (pointer: fine)', () => {
            const x1 = gsap.quickTo(line1, 'x', { duration: 0.9, ease: 'power3.out' });
            const y1 = gsap.quickTo(line1, 'y', { duration: 0.9, ease: 'power3.out' });
            const x2 = gsap.quickTo(line2, 'x', { duration: 1.1, ease: 'power3.out' });
            const y2 = gsap.quickTo(line2, 'y', { duration: 1.1, ease: 'power3.out' });

            const onMove = (e: MouseEvent) => {
              const rect = hero.getBoundingClientRect();
              const normX = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
              const normY = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
              x1(normX * 48);
              y1(normY * 48);
              x2(-normX * 32);
              y2(-normY * 32);
            };

            const onLeave = () => {
              x1(0);
              y1(0);
              x2(0);
              y2(0);
            };

            hero.addEventListener('mousemove', onMove);
            hero.addEventListener('mouseleave', onLeave);
            return () => {
              hero.removeEventListener('mousemove', onMove);
              hero.removeEventListener('mouseleave', onLeave);
            };
          });

          mm.add('(hover: none), (pointer: coarse)', () => {
            gsap.to(line1, {
              x: 18,
              y: -14,
              duration: 5.5,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
            });
            gsap.to(line2, {
              x: -14,
              y: 12,
              duration: 6.5,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
            });
          });
        }
      }
    }

    // 2. Service About Section
    const sAbout = root.querySelector<HTMLElement>('[data-s-about]');
    if (sAbout) {
      const caption = sAbout.querySelector<HTMLElement>('[data-s-about="caption"]');
      const title = sAbout.querySelector<HTMLElement>('[data-s-about="title"]');
      const img = sAbout.querySelector<HTMLElement>('[data-s-about="img"]');
      const icns = Array.from(sAbout.querySelectorAll<HTMLElement>('[data-s-about="item-circle-icn"]'));
      const texts = Array.from(sAbout.querySelectorAll<HTMLElement>('.s-about-item__text'));

      if (reduced) {
        gsap.set([caption, title, img, ...icns, ...texts].filter(Boolean), {
          opacity: 1,
          y: 0,
          scale: 1,
        });
      } else {
        if (caption) {
          gsap.to(caption, {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: EDITORIAL_EASE,
            scrollTrigger: { trigger: sAbout, start: 'top 82%', once: true },
          });
        }
        revealSplitLines({ target: title, trigger: sAbout, start: 'top 82%', splits });
        if (img) {
          gsap.to(img, {
            scale: 1,
            duration: 1.0,
            ease: EDITORIAL_EASE,
            scrollTrigger: { trigger: sAbout.querySelector('.s-about__bottom') || sAbout, start: 'top 82%', once: true },
          });
        }
        if (icns.length > 0) {
          gsap.to(icns, {
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.14,
            ease: 'back.out(1.7)',
            scrollTrigger: { trigger: sAbout.querySelector('.s-about__bottom') || sAbout, start: 'top 80%', once: true },
          });
        }
        if (texts.length > 0) {
          gsap.from(texts, {
            opacity: 0,
            y: 16,
            duration: 0.7,
            stagger: 0.14,
            ease: EDITORIAL_EASE,
            scrollTrigger: { trigger: sAbout.querySelector('.s-about__bottom') || sAbout, start: 'top 80%', once: true },
          });
        }
      }
    }

    // 3. Stages Section
    const stages = root.querySelector<HTMLElement>('[data-stages]');
    if (stages) {
      const caption = stages.querySelector<HTMLElement>('[data-stages="caption"]');
      const title = stages.querySelector<HTMLElement>('[data-stages="title"]');
      const subtitle = stages.querySelector<HTMLElement>('[data-stages="subtitle"]');
      const cards = Array.from(stages.querySelectorAll<HTMLElement>('[data-stages="card"]'));

      if (reduced) {
        gsap.set([caption, title, subtitle, ...cards].filter(Boolean), {
          opacity: 1,
          y: 0,
          scale: 1,
        });
      } else {
        if (caption) {
          gsap.to(caption, {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: EDITORIAL_EASE,
            scrollTrigger: { trigger: stages, start: 'top 82%', once: true },
          });
        }
        revealSplitLines({ target: title, trigger: stages, start: 'top 82%', splits });
        if (subtitle) {
          gsap.to(subtitle, {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay: 0.15,
            ease: EDITORIAL_EASE,
            scrollTrigger: { trigger: stages, start: 'top 82%', once: true },
          });
        }
        if (cards.length > 0) {
          gsap.to(cards, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.75,
            stagger: 0.08,
            ease: EDITORIAL_EASE,
            scrollTrigger: {
              trigger: stages.querySelector('.stages__grid') || stages,
              start: 'top 82%',
              once: true,
            },
          });
        }
      }
    }

    // 4. Testimonials & CTA
    initTestimonialsAndCtaAnimations(root, splits);
  }, root);

  const cancelFonts = afterFontsReady(() => {
    ScrollTrigger.refresh();
  });

  return () => {
    cancelFonts();
    mm.revert();
    ctx.revert();
    for (const split of splits.splice(0)) {
      split.revert();
    }
  };
}

export function initLegalPageAnimations(root: HTMLElement): () => void {
  const splits: SplitText[] = [];

  const ctx = gsap.context(() => {
    const reduced = prefersReducedMotion();
    const hero = root.querySelector<HTMLElement>('.l-hero');
    if (hero) {
      const title = hero.querySelector<HTMLElement>('[data-s-hero="title"]');
      const subtitle = hero.querySelector<HTMLElement>('[data-s-hero="cta-text"]');

      if (reduced) {
        gsap.set([title, subtitle].filter(Boolean), { opacity: 1, y: 0 });
      } else {
        revealSplitLines({ target: title, delay: 0.08, splits });
        if (subtitle) {
          gsap.to(subtitle, {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay: 0.22,
            ease: EDITORIAL_EASE,
          });
        }
      }
    }

    const boxes = Array.from(root.querySelectorAll<HTMLElement>('.l-body__box'));
    if (!reduced && boxes.length > 0) {
      for (const box of boxes) {
        gsap.from(box, {
          opacity: 0,
          y: 18,
          duration: 0.65,
          ease: EDITORIAL_EASE,
          scrollTrigger: {
            trigger: box,
            start: 'top 88%',
            once: true,
          },
        });
      }
    }
  }, root);

  return () => {
    ctx.revert();
    for (const split of splits.splice(0)) {
      split.revert();
    }
  };
}
