import {
  afterFontsReady,
  EDITORIAL_EASE,
  gsap,
  prefersReducedMotion,
  revealSplitLines,
  ScrollTrigger,
  type SplitText,
} from './gsapConfig';

/**
 * Interactive Vanilla JS + GSAP accordion expand/collapse for the 9 service cards
 * on desktop/tablet (`>= 480px`), replacing Webflow's jQuery `.slideDown()` / `.slideUp()`.
 */
export function initServicesDropdown(root: HTMLElement): () => void {
  const items = Array.from(root.querySelectorAll<HTMLElement>('[data-dropdown]'));
  const cleanups: Array<() => void> = [];
  const mm = gsap.matchMedia();

  mm.add('(min-width: 480px)', () => {
    const hoverFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    for (const item of items) {
      const descrWrap = item.querySelector<HTMLElement>('.service-card__descr-wrap');
      const card = item.querySelector<HTMLElement>('.service-card');
      if (!descrWrap || !card) continue;

      let leaveTimer: number | null = null;

      const openCard = () => {
        if (leaveTimer !== null) {
          window.clearTimeout(leaveTimer);
          leaveTimer = null;
        }
        item.classList.add('active');
        item.setAttribute('aria-expanded', 'true');
        gsap.to(descrWrap, {
          height: 'auto',
          duration: 0.35,
          ease: 'power2.out',
          overwrite: true,
        });
      };

      const closeCard = () => {
        item.classList.remove('active');
        item.setAttribute('aria-expanded', 'false');
        gsap.to(descrWrap, {
          height: 0,
          duration: 0.3,
          ease: 'power2.inOut',
          overwrite: true,
        });
      };

      if (hoverFine) {
        const onEnter = () => openCard();
        const onLeave = () => {
          leaveTimer = window.setTimeout(closeCard, 150);
        };
        const onFocusIn = () => openCard();
        const onFocusOut = (e: FocusEvent) => {
          const related = e.relatedTarget as Node | null;
          if (!related || !item.contains(related)) {
            closeCard();
          }
        };

        item.addEventListener('mouseenter', onEnter);
        item.addEventListener('mouseleave', onLeave);
        item.addEventListener('focusin', onFocusIn);
        item.addEventListener('focusout', onFocusOut);

        cleanups.push(() => {
          if (leaveTimer !== null) window.clearTimeout(leaveTimer);
          item.removeEventListener('mouseenter', onEnter);
          item.removeEventListener('mouseleave', onLeave);
          item.removeEventListener('focusin', onFocusIn);
          item.removeEventListener('focusout', onFocusOut);
          item.classList.remove('active');
          gsap.set(descrWrap, { clearProps: 'height' });
        });
      } else {
        // Touch-capable >= 480px: first tap expands card, tapping active link navigates
        const toggleLink = item.querySelector<HTMLAnchorElement>('[data-dropdown-toggle]');
        const onTap = (e: Event) => {
          const target = e.target as HTMLElement | null;
          if (target?.closest('[data-book-trigger]')) return;
          if (!item.classList.contains('active')) {
            e.preventDefault();
            for (const sibling of items) {
              if (sibling !== item && sibling.classList.contains('active')) {
                sibling.classList.remove('active');
                sibling.setAttribute('aria-expanded', 'false');
                const siblingWrap = sibling.querySelector<HTMLElement>('.service-card__descr-wrap');
                if (siblingWrap) {
                  gsap.to(siblingWrap, { height: 0, duration: 0.25, overwrite: true });
                }
              }
            }
            openCard();
          }
        };
        toggleLink?.addEventListener('click', onTap);
        cleanups.push(() => {
          toggleLink?.removeEventListener('click', onTap);
          item.classList.remove('active');
          gsap.set(descrWrap, { clearProps: 'height' });
        });
      }
    }

    return () => {
      for (const fn of cleanups.splice(0)) fn();
    };
  });

  return () => {
    mm.revert();
  };
}

/**
 * Shared scroll animations for Testimonials and CTA sections across Home & Service detail pages.
 */
export function initTestimonialsAndCtaAnimations(
  root: HTMLElement,
  splits: SplitText[]
): void {
  const testimonialsSection = root.querySelector<HTMLElement>('[data-testimonials]');
  if (testimonialsSection) {
    const caption = testimonialsSection.querySelector<HTMLElement>('[data-testimonials="caption"]');
    const title = testimonialsSection.querySelector<HTMLElement>('[data-testimonials="title"]');
    const subtitle = testimonialsSection.querySelector<HTMLElement>('[data-testimonials="subtitle"]');
    const cards = Array.from(testimonialsSection.querySelectorAll<HTMLElement>('.testimonials-card'));

    if (prefersReducedMotion()) {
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
          scrollTrigger: { trigger: testimonialsSection, start: 'top 82%', once: true },
        });
      }
      revealSplitLines({ target: title, trigger: testimonialsSection, start: 'top 82%', splits });
      if (subtitle) {
        gsap.to(subtitle, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          delay: 0.15,
          ease: EDITORIAL_EASE,
          scrollTrigger: { trigger: testimonialsSection, start: 'top 82%', once: true },
        });
      }
      if (cards.length > 0) {
        gsap.to(cards, {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: EDITORIAL_EASE,
          scrollTrigger: {
            trigger: testimonialsSection,
            start: 'top 78%',
            once: true,
          },
        });
      }
    }
  }

  const ctaSection = root.querySelector<HTMLElement>('[data-cta]');
  if (ctaSection) {
    const bg = ctaSection.querySelector<HTMLElement>('[data-cta="bg"]');
    const title = ctaSection.querySelector<HTMLElement>('[data-cta="title"]');
    const text = ctaSection.querySelector<HTMLElement>('[data-cta="text"]');
    const btn = ctaSection.querySelector<HTMLElement>('[data-cta="btn"]');

    if (prefersReducedMotion()) {
      gsap.set([bg, title, text, btn].filter(Boolean), { opacity: 1, y: 0, scale: 1 });
    } else {
      if (bg) {
        gsap.to(bg, {
          scale: 1,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: { trigger: ctaSection, start: 'top 85%', once: true },
        });
      }
      revealSplitLines({ target: title, trigger: ctaSection, start: 'top 80%', splits });
      if (text) {
        gsap.to(text, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          delay: 0.12,
          ease: EDITORIAL_EASE,
          scrollTrigger: { trigger: ctaSection, start: 'top 80%', once: true },
        });
      }
      if (btn) {
        gsap.to(btn, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          delay: 0.22,
          ease: EDITORIAL_EASE,
          scrollTrigger: { trigger: ctaSection, start: 'top 80%', once: true },
        });
      }
    }
  }
}

export function initHomeAnimations(root: HTMLElement): () => void {
  const splits: SplitText[] = [];
  const cleanupDropdown = initServicesDropdown(root);
  const mm = gsap.matchMedia();

  const ctx = gsap.context(() => {
    const reduced = prefersReducedMotion();

    // 1. Hero Intro & Parallax
    const hero = root.querySelector<HTMLElement>('.hero');
    if (hero) {
      const bg = hero.querySelector<HTMLElement>('[data-hero="bg"]');
      const title = hero.querySelector<HTMLElement>('[data-hero="title"]');
      const ctaText = hero.querySelector<HTMLElement>('[data-hero="cta-text"]');
      const ctaBtn = hero.querySelector<HTMLElement>('[data-hero="cta-btn"]');

      if (reduced) {
        gsap.set([bg, title, ctaText, ctaBtn].filter(Boolean), { opacity: 1, y: 0, scale: 1 });
      } else {
        if (bg) {
          gsap.to(bg, { scale: 1, duration: 1.5, ease: 'power2.out' });
          gsap.to(bg, {
            yPercent: 15,
            ease: 'none',
            scrollTrigger: {
              trigger: hero,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
        revealSplitLines({ target: title, delay: 0.12, splits });
        if (ctaText) {
          gsap.to(ctaText, { opacity: 1, y: 0, duration: 0.8, delay: 0.35, ease: EDITORIAL_EASE });
        }
        if (ctaBtn) {
          gsap.to(ctaBtn, { opacity: 1, y: 0, duration: 0.8, delay: 0.45, ease: EDITORIAL_EASE });
        }
      }
    }

    // 2. Intro / About
    const about = root.querySelector<HTMLElement>('[data-about]');
    if (about) {
      const caption = about.querySelector<HTMLElement>('[data-about="caption"]');
      const title = about.querySelector<HTMLElement>('[data-about="title"]');
      const img = about.querySelector<HTMLElement>('[data-about="img"]');
      const circleIcn = about.querySelector<HTMLElement>('[data-about="circle-icn"]');
      const text = about.querySelector<HTMLElement>('[data-about="text"]');

      if (reduced) {
        gsap.set([caption, title, img, circleIcn, text].filter(Boolean), {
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
            scrollTrigger: { trigger: about, start: 'top 80%', once: true },
          });
        }
        revealSplitLines({ target: title, trigger: about, start: 'top 80%', splits });
        if (img) {
          gsap.to(img, {
            scale: 1,
            duration: 1.0,
            ease: EDITORIAL_EASE,
            scrollTrigger: { trigger: about.querySelector('[data-about="bottom"]') || about, start: 'top 82%', once: true },
          });
        }
        if (circleIcn) {
          gsap.to(circleIcn, {
            opacity: 1,
            scale: 1,
            duration: 0.6,
            ease: 'back.out(1.7)',
            scrollTrigger: { trigger: about.querySelector('[data-about="bottom"]') || about, start: 'top 82%', once: true },
          });
        }
        if (text) {
          gsap.to(text, {
            opacity: 1,
            y: 0,
            duration: 0.75,
            delay: 0.12,
            ease: EDITORIAL_EASE,
            scrollTrigger: { trigger: about.querySelector('[data-about="bottom"]') || about, start: 'top 82%', once: true },
          });
        }
      }
    }

    // 3. Services
    const services = root.querySelector<HTMLElement>('[data-services]');
    if (services) {
      const caption = services.querySelector<HTMLElement>('[data-services="caption"]');
      const title = services.querySelector<HTMLElement>('[data-services="title"]');
      const subtitle = services.querySelector<HTMLElement>('[data-services="subtitle"]');
      const cards = Array.from(services.querySelectorAll<HTMLElement>('[data-service-card]'));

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
            scrollTrigger: { trigger: services, start: 'top 82%', once: true },
          });
        }
        revealSplitLines({ target: title, trigger: services, start: 'top 82%', splits });
        if (subtitle) {
          gsap.to(subtitle, {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay: 0.15,
            ease: EDITORIAL_EASE,
            scrollTrigger: { trigger: services, start: 'top 82%', once: true },
          });
        }
        if (cards.length > 0) {
          gsap.to(cards, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.75,
            stagger: 0.06,
            ease: EDITORIAL_EASE,
            scrollTrigger: {
              trigger: services.querySelector('.services__col-list') || services,
              start: 'top 82%',
              once: true,
            },
          });
        }
      }
    }

    // 4. Why Us Heading + Responsive 3D Sticky Stack
    const whyUs = root.querySelector<HTMLElement>('[data-why-us]');
    if (whyUs) {
      const caption = whyUs.querySelector<HTMLElement>('[data-why-us="caption"]');
      const title = whyUs.querySelector<HTMLElement>('[data-why-us="title"]');
      const subtitle = whyUs.querySelector<HTMLElement>('[data-why-us="subtitle"]');

      if (reduced) {
        gsap.set([caption, title, subtitle].filter(Boolean), { opacity: 1, y: 0 });
      } else {
        if (caption) {
          gsap.to(caption, {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: EDITORIAL_EASE,
            scrollTrigger: { trigger: whyUs, start: 'top 82%', once: true },
          });
        }
        revealSplitLines({ target: title, trigger: whyUs, start: 'top 82%', splits });
        if (subtitle) {
          gsap.to(subtitle, {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay: 0.15,
            ease: EDITORIAL_EASE,
            scrollTrigger: { trigger: whyUs, start: 'top 82%', once: true },
          });
        }

        const cards = Array.from(whyUs.querySelectorAll<HTMLElement>('.why-us__card-wrap'));
        const cardBgText = Array.from(whyUs.querySelectorAll<HTMLElement>('.why-us-card__bg-text'));
        const cardImages = Array.from(whyUs.querySelectorAll<HTMLElement>('.why-us-card__img-box'));
        const totalCards = cards.length;

        const setInitialPositions = () => {
          cards.forEach((card, index) => {
            if (index === 0) {
              gsap.set(card, { x: 0, y: 0, z: 0, scale: 1 });
            } else {
              gsap.set(card, { y: '100vh', z: 0 });
            }
          });
        };

        if (totalCards >= 2) {
          // Desktop Landscape 3D Sticky Stack
          mm.add('(min-width: 480px) and (orientation: landscape)', () => {
            setInitialPositions();

            cards.forEach((card, index) => {
              if (index === 0) return;

              const cardDuration = 1;
              const cardTimeline = gsap.timeline({
                scrollTrigger: {
                  trigger: whyUs,
                  start: () => `top+=${(index - 1) * (whyUs.offsetHeight / totalCards)} top`,
                  end: () => `top+=${index * (whyUs.offsetHeight / totalCards)} top`,
                  scrub: 1,
                },
              });

              cardTimeline.fromTo(
                card,
                { y: '100vh', z: 50 },
                { y: 0, z: 0, duration: cardDuration, ease: 'power1.out', immediateRender: false },
                0
              );

              if (cardBgText[index]) {
                cardTimeline.fromTo(
                  cardBgText[index],
                  { y: 150, opacity: 0 },
                  { y: 0, opacity: 1, duration: cardDuration, ease: 'power1.out', immediateRender: false },
                  0
                );
              }

              if (cardImages[index]) {
                cardTimeline.fromTo(
                  cardImages[index],
                  { scale: 0.8 },
                  { scale: 1, duration: cardDuration, ease: 'power1.out', immediateRender: false },
                  0
                );
              }

              if (index >= 1) {
                const prevCard = cards[index - 1];
                cardTimeline.fromTo(
                  prevCard,
                  { z: 0 },
                  { z: -100, duration: cardDuration * 0.65, ease: 'power1.out', immediateRender: false },
                  cardDuration * 0.35
                );
              }

              if (index >= 2) {
                const prevPrevCard = cards[index - 2];
                cardTimeline.fromTo(
                  prevPrevCard,
                  { z: -100 },
                  { z: -200, duration: cardDuration * 0.65, ease: 'power1.out', immediateRender: false },
                  cardDuration * 0.35
                );
              }
            });
          });

          // Mobile 3D Sticky Stack
          mm.add('(max-width: 479px)', () => {
            setInitialPositions();

            cards.forEach((card, index) => {
              if (index === 0) return;

              const cardDuration = 1;
              const cardTimeline = gsap.timeline({
                scrollTrigger: {
                  trigger: whyUs,
                  start: () => `top+=${(index - 1) * (whyUs.offsetHeight / totalCards)} top`,
                  end: () => `top+=${index * (whyUs.offsetHeight / totalCards)} top`,
                  scrub: 1,
                },
              });

              cardTimeline.fromTo(
                card,
                { y: '100vh', z: 15 },
                { y: 0, z: 0, duration: cardDuration, ease: 'power1.out', immediateRender: false },
                0
              );

              if (cardImages[index]) {
                cardTimeline.fromTo(
                  cardImages[index],
                  { scale: 0.8 },
                  { scale: 1, duration: cardDuration, ease: 'power1.out', immediateRender: false },
                  0
                );
              }

              if (cardBgText[index]) {
                cardTimeline.fromTo(
                  cardBgText[index],
                  { y: 150, opacity: 0 },
                  { y: 0, opacity: 1, duration: cardDuration, ease: 'power1.out', immediateRender: false },
                  0
                );
              }

              if (index >= 1) {
                const prevCard = cards[index - 1];
                cardTimeline.fromTo(
                  prevCard,
                  { z: 0 },
                  { z: -20, duration: cardDuration * 0.5, ease: 'power1.out', immediateRender: false },
                  cardDuration * 0.5
                );
              }

              if (index >= 2) {
                const prevPrevCard = cards[index - 2];
                cardTimeline.fromTo(
                  prevPrevCard,
                  { z: -20 },
                  { z: -40, duration: cardDuration * 0.5, ease: 'power1.out', immediateRender: false },
                  cardDuration * 0.5
                );
              }
            });
          });

          // Tablet Portrait Reveal
          mm.add('(min-width: 480px) and (orientation: portrait)', () => {
            cards.forEach((card, index) => {
              gsap.set(card, { opacity: 0, y: 60 });
              gsap.to(card, {
                opacity: 1,
                y: 0,
                duration: 0.9,
                ease: 'power3.out',
                scrollTrigger: { trigger: card, start: 'top 85%', once: true },
              });

              if (cardBgText[index]) {
                gsap.fromTo(
                  cardBgText[index],
                  { y: 40, opacity: 0 },
                  {
                    y: 0,
                    opacity: 1,
                    duration: 0.9,
                    ease: 'power3.out',
                    scrollTrigger: { trigger: card, start: 'top 85%', once: true },
                  }
                );
              }

              if (cardImages[index]) {
                gsap.fromTo(
                  cardImages[index],
                  { scale: 0.85 },
                  {
                    scale: 1,
                    duration: 1,
                    ease: 'power2.out',
                    scrollTrigger: { trigger: card, start: 'top 85%', once: true },
                  }
                );
              }
            });
          });
        }
      }
    }

    // 5. Team
    const team = root.querySelector<HTMLElement>('[data-team]');
    if (team) {
      const caption = team.querySelector<HTMLElement>('[data-team="caption"]');
      const title = team.querySelector<HTMLElement>('[data-team="title"]');
      const splide = team.querySelector<HTMLElement>('.team__splide');

      if (reduced) {
        gsap.set([caption, title, splide].filter(Boolean), { opacity: 1, y: 0 });
      } else {
        if (caption) {
          gsap.to(caption, {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: EDITORIAL_EASE,
            scrollTrigger: { trigger: team, start: 'top 82%', once: true },
          });
        }
        revealSplitLines({ target: title, trigger: team, start: 'top 82%', splits });
        if (splide) {
          gsap.to(splide, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: EDITORIAL_EASE,
            scrollTrigger: { trigger: splide, start: 'top 85%', once: true },
          });
        }
      }
    }

    // 6. Testimonials & CTA
    initTestimonialsAndCtaAnimations(root, splits);
  }, root);

  const cancelFonts = afterFontsReady(() => {
    ScrollTrigger.refresh();
  });

  return () => {
    cancelFonts();
    cleanupDropdown();
    mm.revert();
    ctx.revert();
    for (const split of splits.splice(0)) {
      split.revert();
    }
  };
}
