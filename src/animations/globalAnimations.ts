import { afterFontsReady, gsap, prefersReducedMotion, SplitText } from './gsapConfig';

/**
 * Re-implements the kinetic character-roll hover animation on `[data-stagger-link]` controls
 * (desktop pointer-fine devices only, preserving CSS `text-shadow` duplicate).
 */
export function initStaggerLinks(scope: HTMLElement | Document = document): () => void {
  if (prefersReducedMotion()) {
    return () => {};
  }

  const mm = gsap.matchMedia();
  const splits: SplitText[] = [];
  const listeners: Array<() => void> = [];

  mm.add('(min-width: 480px) and (hover: hover) and (pointer: fine)', () => {
    const cancelFonts = afterFontsReady(() => {
      const links = Array.from(scope.querySelectorAll<HTMLElement>('[data-stagger-link]'));
      for (const link of links) {
        const textEl = link.querySelector<HTMLElement>('[data-stagger-link-text]');
        if (!textEl || textEl.dataset.staggerSplitInitialized === 'true') continue;

        textEl.dataset.staggerSplitInitialized = 'true';
        const split = SplitText.create(textEl, {
          type: 'words, chars',
          wordsClass: 'split-word',
          charsClass: 'split-char',
        });
        splits.push(split);

        const onEnter = () => {
          gsap.to(split.chars, {
            yPercent: -110,
            duration: 0.42,
            stagger: { amount: 0.16, from: 'start' },
            ease: 'power2.out',
            overwrite: true,
          });
        };

        const onLeave = () => {
          gsap.to(split.chars, {
            yPercent: 0,
            duration: 0.36,
            stagger: { amount: 0.14, from: 'end' },
            ease: 'power2.out',
            overwrite: true,
          });
        };

        link.addEventListener('mouseenter', onEnter);
        link.addEventListener('mouseleave', onLeave);
        listeners.push(() => {
          link.removeEventListener('mouseenter', onEnter);
          link.removeEventListener('mouseleave', onLeave);
          delete textEl.dataset.staggerSplitInitialized;
        });
      }
    });

    return () => {
      cancelFonts();
      for (const cleanupListener of listeners.splice(0)) {
        cleanupListener();
      }
      for (const split of splits.splice(0)) {
        split.revert();
      }
    };
  });

  return () => {
    mm.revert();
  };
}

/**
 * Animates header elements on mount and toggles `.is-scrolled` on scroll > 1px.
 */
export function initHeaderAnimations(headerEl: HTMLElement): () => void {
  const logo = headerEl.querySelector<HTMLElement>('[data-header="logo"]');
  const navItems = Array.from(headerEl.querySelectorAll<HTMLElement>('[data-header="nav-item"]'));
  const ctas = Array.from(headerEl.querySelectorAll<HTMLElement>('[data-header="cta"]'));

  const handleScroll = () => {
    if (window.scrollY > 1) {
      headerEl.classList.add('is-scrolled');
    } else {
      headerEl.classList.remove('is-scrolled');
    }
  };

  handleScroll();
  window.addEventListener('scroll', handleScroll, { passive: true });

  const ctx = gsap.context(() => {
    if (prefersReducedMotion()) {
      gsap.set([logo, ...navItems, ...ctas].filter(Boolean), {
        opacity: 1,
        y: 0,
      });
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    if (logo) {
      tl.to(logo, { opacity: 1, y: 0, duration: 0.65 });
    }
    if (navItems.length > 0) {
      tl.to(
        navItems,
        { opacity: 1, y: 0, duration: 0.55, stagger: 0.06 },
        '-=0.45'
      );
    }
    if (ctas.length > 0) {
      tl.to(ctas, { opacity: 1, y: 0, duration: 0.55 }, '-=0.45');
    }
  }, headerEl);

  return () => {
    window.removeEventListener('scroll', handleScroll);
    ctx.revert();
  };
}
