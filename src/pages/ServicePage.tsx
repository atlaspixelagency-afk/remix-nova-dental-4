import { useEffect, useRef } from 'react';
import { initStaggerLinks } from '../animations/globalAnimations';
import { initServicePageAnimations } from '../animations/serviceAnimations';
import { CtaSection } from '../components/CtaSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import type { ServiceDetailData } from '../data/services';
import type { BookingPrefill } from '../utils/booking';

interface ServicePageProps {
  service: ServiceDetailData;
  onOpenBooking: (prefill?: BookingPrefill) => void;
}

export function ServicePage({ service, onOpenBooking }: ServicePageProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rootEl = rootRef.current;
    if (!rootEl) return;

    const cleanupService = initServicePageAnimations(rootEl);
    const cleanupLinks = initStaggerLinks(rootEl);

    return () => {
      cleanupLinks();
      cleanupService();
    };
  }, [service.slug]);

  return (
    <div ref={rootRef}>
      {/* Service Hero */}
      <section data-s-hero="" className="s-hero">
        <div className="s-hero__lines-wrap" aria-hidden="true">
          <div className="s-hero__line-box s-hero__line-box--1">
            <div className="s-hero__line s-hero__line--1" />
          </div>
          <div className="s-hero__line-box s-hero__line-box--2">
            <div className="s-hero__line s-hero__line--2" />
          </div>
        </div>
        <div className="page-padding">
          <div className="container">
            <div className="wrap s-hero__wrap">
              <div data-s-hero="heading" className="heading s-hero__heading">
                <h1 data-s-hero="title" className="text-display">
                  {service.heroTitleFirst}
                  {service.heroTitleSerif && (
                    <>
                      {' '}
                      <span className="text-display-serif">{service.heroTitleSerif}</span>
                    </>
                  )}
                </h1>
                <div className="s-hero__heading-subtitle">
                  <p data-s-hero="cta-text" className="text-b1--medium">
                    {service.heroSubtitle}
                  </p>
                </div>
              </div>

              <div data-s-hero="cta" className="s-hero__cta">
                <button
                  type="button"
                  data-stagger-link=""
                  data-s-hero="cta-btn"
                  data-book-trigger=""
                  className="text-btn"
                  onClick={() => onOpenBooking({ treatment: service.slug })}
                >
                  <span aria-hidden="true">(</span>
                  <span data-stagger-link-text="">Book an Appointment</span>
                  <span aria-hidden="true">)</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service About Section */}
      <section id="about" data-s-about="" className="s-about">
        <div className="page-padding">
          <div className="container">
            <div className="wrap s-about__wrap">
              <div data-s-about="heading" className="heading s-about__heading">
                <div data-s-about="caption" className="caption intro__caption">
                  <div className="caption__dot" />
                  <div className="text-b2--medium">About</div>
                </div>
                <div className={service.aboutTitleClass ?? 's-about__title'}>
                  <h2 data-s-about="title" className="h2-grotesk">
                    <span className="s-about__title-span">{service.aboutLeadSpan}</span>
                    {service.aboutBeforeSerif}
                    <span className="h2-serif">{service.aboutSerif}</span>
                    {service.aboutAfterSerif}
                  </h2>
                </div>
              </div>

              <div className="s-about__bottom">
                <div className="s-about-item__media">
                  <img
                    data-s-about="img"
                    src={service.aboutImgSrc}
                    srcSet={service.aboutImgSrcset}
                    loading="lazy"
                    width={448}
                    height={564}
                    alt={service.aboutImgAlt}
                    sizes="(max-width: 479px) 100vw, 448px"
                    className="s-about-item__img"
                  />
                </div>

                <div className={service.aboutItem1Class}>
                  <div
                    data-s-about="item-circle-icn"
                    className="circle-icn s-about-item__icn"
                  >
                    <div className="circle-icn__dot" />
                  </div>
                  <div className="s-about-item__text">
                    <p className="text-b1--book">{service.aboutPoints[0]}</p>
                  </div>
                </div>

                <div className={service.aboutItem2Class}>
                  <div
                    data-s-about="item-circle-icn"
                    className="circle-icn s-about-item__icn"
                  >
                    <div className="circle-icn__dot" />
                  </div>
                  <div className="s-about-item__text">
                    <p className="text-b1--book">{service.aboutPoints[1]}</p>
                  </div>
                </div>

                <div className="s-about-item is-3">
                  <div
                    data-s-about="item-circle-icn"
                    className="circle-icn s-about-item__icn"
                  >
                    <div className="circle-icn__dot" />
                  </div>
                  <div className={`s-about-item__text ${service.aboutItem3TextClass}`}>
                    <p className="text-b1--book">{service.aboutPoints[2]}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stages Section */}
      <section data-stages="" className="stages">
        <div className="page-padding">
          <div className="container">
            <div className="wrap stages__wrap">
              <div data-stages="heading" className="heading global-heading">
                <div data-stages="caption" className="caption global-heading__caption">
                  <div className="caption__dot" />
                  <div className="text-b2--medium">Stages</div>
                </div>
                <div className="g-title global-heading__title">
                  <h2 data-stages="title" className="h1-grotesk">
                    {service.stagesTitlePrefix}{' '}
                    <br />
                    <em className="h1-serif">{service.stagesTitleSerif}</em>
                  </h2>
                  <div className="g-title__subtitle">
                    <p data-stages="subtitle" className="text-b1--book">
                      {service.stagesSubtitle}
                    </p>
                  </div>
                </div>
              </div>

              <div className="stages__grid">
                {service.stages.map((stage) => (
                  <article
                    key={stage.number}
                    data-stages="card"
                    className={`stages-card ${stage.slotClass} ${
                      stage.isFinal ? 'is-final' : ''
                    }`}
                  >
                    <div className="stages-card__nubmer">{stage.number}</div>
                    <div className="stages-card__heading">
                      <h3 className="text-p2 stages-card__title">{stage.title}</h3>
                      <p className="text-b2--book">{stage.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service-Specific Testimonials */}
      <TestimonialsSection
        subtitle={service.testimonialsSubtitle}
        items={service.testimonials}
        variant="service"
      />

      <CtaSection onOpenBooking={onOpenBooking} treatmentSlug={service.slug} />
    </div>
  );
}
