import { useEffect, useRef, useState } from 'react';
import { initStaggerLinks } from '../animations/globalAnimations';
import { initHomeAnimations } from '../animations/homeAnimations';
import { CtaSection } from '../components/CtaSection';
import { SmileSimulatorSection } from '../components/SmileSimulatorSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { HOME_SERVICES_GRID } from '../data/services';
import { HOME_TESTIMONIALS, TEAM_MEMBERS, WHY_US_CARDS } from '../data/siteData';
import type { BookingPrefill } from '../utils/booking';
import { clampSlideIndex, formatSlideCounter } from '../utils/navigation';

interface HomePageProps {
  onNavigate: (href: string) => void;
  onOpenBooking: (prefill?: BookingPrefill) => void;
}

export function HomePage({ onNavigate, onOpenBooking }: HomePageProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [teamIndex, setTeamIndex] = useState(0);
  const totalTeam = TEAM_MEMBERS.length;

  useEffect(() => {
    const rootEl = rootRef.current;
    if (!rootEl) return;

    const cleanupHome = initHomeAnimations(rootEl);
    const cleanupLinks = initStaggerLinks(rootEl);

    return () => {
      cleanupLinks();
      cleanupHome();
    };
  }, []);

  const handleServiceLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, slug: string) => {
    e.preventDefault();
    onNavigate(`/services/${slug}`);
  };

  return (
    <div ref={rootRef}>
      {/* Hero Section */}
      <section className="hero">
        <div data-hero="bg" className="hero__bg" />
        <div className="page-padding">
          <div className="container">
            <div className="wrap hero__wrap">
              <div data-hero="heading" className="heading hero__heading">
                <h1 data-hero="title" className="text-display">
                  Your Smile,{' '}
                  <br />
                  Our Commitment <span className="text-display-serif">to Excellence</span>
                </h1>
              </div>
              <div data-hero="cta" className="hero__cta">
                <div className="hero__cta-text">
                  <p data-hero="cta-text" className="text-b1--book">
                    Professional dental care that ensures your comfort and well-being. Schedule
                    an appointment with us today!
                  </p>
                </div>
                <button
                  type="button"
                  data-stagger-link=""
                  data-hero="cta-btn"
                  data-book-trigger=""
                  className="text-btn"
                  onClick={() => onOpenBooking()}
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

      {/* About / Intro Section */}
      <section data-about="" className="intro">
        <div id="about" className="anchor" />
        <div className="page-padding">
          <div className="container">
            <div className="wrap intro__wrap">
              <div data-about="heading" className="heading intro__heading">
                <div data-about="caption" className="caption intro__caption">
                  <div className="caption__dot" />
                  <div className="text-b2--medium">About</div>
                </div>
                <div className="intro__title">
                  <h2 data-about="title" className="h2-grotesk">
                    <span className="intro__title-span">At Nova Dental, we are dedicated to</span>{' '}
                    providing exceptional{' '}
                    <span className="h2-serif">dental care in a warm,</span> welcoming environment.
                    Our experienced team uses the latest technology{' '}
                    <span className="h2-serif">to offer a range of treatments.</span>
                  </h2>
                </div>
              </div>

              <div data-about="bottom" className="intro__bottom">
                <div data-about="img" className="intro__media">
                  <img
                    src="https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a47e0ae3cab79d65d5ff97b_about--d.avif"
                    srcSet="https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a47e0ae3cab79d65d5ff97b_about--d-p-500.avif 500w, https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a47e0ae3cab79d65d5ff97b_about--d.avif 612w"
                    alt="Close-up of a smiling woman with closed eyes and curly hair touching her cheek."
                    loading="lazy"
                    width={306}
                    height={326}
                    sizes="(max-width: 479px) 100vw, 306px"
                    className="intro__media-img"
                  />
                </div>
                <div className="intro__bottom-text">
                  <div data-about="circle-icn" className="circle-icn">
                    <div className="circle-icn__dot" />
                  </div>
                  <p data-about="text" className="text-b1--book">
                    We offer top-tier dental care in a welcoming space, using advanced technology for
                    tailored treatments that prioritize your smile.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Smile Simulator Section */}
      <SmileSimulatorSection onBook={() => onOpenBooking()} />

      {/* Services Section */}
      <section data-services="" className="services">
        <div className="page-padding">
          <div className="container">
            <div className="wrap services__wrap">
              <div data-services="heading" className="heading global-heading">
                <div data-services="caption" className="caption global-heading__caption">
                  <div className="caption__dot" />
                  <div className="text-b2--medium">Services</div>
                </div>
                <div className="g-title services__title global-heading__title">
                  <h2 data-services="title" className="h1-grotesk">
                    Transforming Smiles with <span className="h1-serif">Modern Treatments</span>
                  </h2>
                  <div className="g-title__subtitle">
                    <p data-services="subtitle" className="text-b1--book">
                      Whether you're in need of a routine check-up, a cosmetic enhancement, or
                      emergency care, we have the expertise and technology to give you the best
                      possible care.
                    </p>
                  </div>
                </div>
              </div>

              <div className="services__col-wrap">
                <div role="list" className="services__col-list">
                  {HOME_SERVICES_GRID.map((slot) => {
                    if (slot.kind === 'empty') {
                      return (
                        <div
                          key={slot.key}
                          aria-hidden="true"
                          className="services__col-item is-empty"
                        />
                      );
                    }

                    const { service } = slot;
                    return (
                      <div
                        key={slot.key}
                        data-dropdown=""
                        role="listitem"
                        aria-expanded="false"
                        className="services__col-item"
                      >
                        <a
                          data-dropdown-toggle=""
                          href={`/services/${service.slug}`}
                          aria-label={`Explore ${service.plainTitle}`}
                          className="service-link w-inline-block"
                          onClick={(e) => handleServiceLinkClick(e, service.slug)}
                        />
                        <article data-service-card="" className="service-card">
                          <button
                            type="button"
                            data-stagger-link=""
                            data-book-trigger=""
                            aria-label={`Book an appointment for ${service.plainTitle}`}
                            className="service-card__top"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              onOpenBooking({ treatment: service.slug });
                            }}
                          >
                            <div className="service-card__top-caption">
                              <div className="service-card__top-text">
                                <div data-stagger-link-text="">Book an Appointment</div>
                              </div>
                            </div>
                            <div className="service-card__top-plus" aria-hidden="true">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                              >
                                <path d="M12 4V20M20 12H4" stroke="currentColor" strokeWidth="1.5" />
                              </svg>
                            </div>
                          </button>

                          <div className="service-card__media">
                            <img
                              src={service.cardImgSrc}
                              loading="lazy"
                              alt={service.plainTitle}
                              className="service-card__media-img"
                            />
                          </div>

                          <div className="service-card__info">
                            <div className="service-card__number">
                              <div>{service.number}</div>
                            </div>
                            <div className="service-card__title">
                              <h3>
                                {service.cardTitlePrimary}
                                {service.cardTitleSerif && (
                                  <>
                                    {' '}
                                    <strong>{service.cardTitleSerif}</strong>
                                  </>
                                )}
                              </h3>
                            </div>
                            <div className="service-card__descr-wrap">
                              <div className="service-card__descr">
                                <p className="text-b2--book">{service.cardDescr}</p>
                              </div>
                            </div>
                          </div>

                          <div className="service-card__active-bg" />
                        </article>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div id="services" className="anchor is-services" />
      </section>

      {/* Why Us Sticky 3D Cards Section */}
      <section data-why-us="" className="why-us">
        <div className="page-padding">
          <div className="container">
            <div className="wrap why-us__wrap">
              <div data-why-us="heading" className="heading global-heading">
                <div data-why-us="caption" className="caption global-heading__caption">
                  <div className="caption__dot" />
                  <div className="text-b2--medium">Why us?</div>
                </div>
                <div className="g-title why-us__title global-heading__title">
                  <h2 data-why-us="title" className="h1-grotesk">
                    <span className="h1-serif">Expert Solutions</span>{' '}
                    <br />
                    with a Touch of Innovation
                  </h2>
                  <div className="g-title__subtitle">
                    <p data-why-us="subtitle" className="text-b1--book">
                      Choosing the right dental clinic is important.{' '}
                      <br />
                      These are the reasons we stand out.
                    </p>
                  </div>
                </div>
              </div>

              <div className="why-us__sticky">
                <div className="why-us__cards">
                  {WHY_US_CARDS.map((card) => (
                    <article
                      key={card.number}
                      className={`why-us__card-wrap ${card.isFirst ? 'is-first' : ''}`}
                    >
                      <div className="why-us-card">
                        <div className="why-us-card__bg-text-wrap" aria-hidden="true">
                          <div className="why-us-card__bg-text">{card.bgText}</div>
                        </div>
                        <div className="why-us-card__heading">
                          <div className="why-us-card__title">
                            <h3 className="text-p1">{card.title}</h3>
                          </div>
                          <p className="text-b2--book">{card.description}</p>
                        </div>
                        <div className="why-us-card__bottom">
                          <div className="why-us-card__number-wrap">
                            <div className="why-us-card__number">{card.number}</div>
                          </div>
                          <div className="why-us-card__label">
                            <p className="text-b2--medium">{card.label}</p>
                          </div>
                          <div className="why-us-card__img-box">
                            <div className="why-us-card__img-wrap">
                              <img
                                src={card.imgSrc}
                                srcSet={card.imgSrcset}
                                loading="lazy"
                                width={465}
                                height={225}
                                alt={card.imgAlt}
                                sizes="(max-width: 479px) 100vw, 465px"
                                className="why-us-card__img"
                              />
                            </div>
                            <div className="circle-icn in-why-us-card" aria-hidden="true">
                              <div className="circle-icn__dot" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div id="why-us" className="anchor is-why-us" />
      </section>

      {/* Testimonials Section */}
      <TestimonialsSection
        subtitle="See what our patients have to say about their experience with us. Your satisfaction is our greatest reward."
        items={HOME_TESTIMONIALS}
        variant="home"
      />

      {/* Team Section */}
      <section data-team="" className="team">
        <div className="page-padding">
          <div className="container">
            <div className="wrap team__wrap">
              <div data-team="heading" className="heading team__heading">
                <div data-team="caption" className="caption team__caption">
                  <div className="caption__dot" />
                  <div className="text-b2--medium">Team</div>
                </div>
                <div className="team__title">
                  <h2 data-team="title" className="h2-grotesk">
                    <span className="team__title-span">We are a team of experienced</span>{' '}
                    professionals who combine modern dentistry with an{' '}
                    <span className="h2-serif">individualized approach</span> to each patient
                  </h2>
                </div>
              </div>

              <div className="team__splide">
                <div className="team__track">
                  <div className="team__list">
                    {TEAM_MEMBERS.map((member, idx) => {
                      const isActive = idx === teamIndex;
                      return (
                        <div
                          key={member.slug}
                          aria-hidden={!isActive}
                          className={`team__slide ${isActive ? 'is-active' : ''}`}
                        >
                          <article className="team-card">
                            <div className="team-card__author">
                              <div className="team-card__author-name">
                                <h3 data-team="author-name" className="text-p1">
                                  <span className="text-p1-serif">Dr.</span>{' '}
                                  <br />
                                  {member.name}
                                </h3>
                              </div>
                              <div data-team="author-job" className="text-b1--medium">
                                {member.role}
                              </div>
                            </div>

                            <div className="team-card__author-spec">
                              <div className="text-caption mob--14">(Specialization)</div>
                              <div className="team-card__author-spec__row">
                                {member.specializations.map((spec) => (
                                  <div key={spec} className="text-b2--medium">
                                    {spec}
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div className="team-card__img-wrap">
                              <img
                                src={member.portraitUrl}
                                loading="lazy"
                                width={member.width}
                                height={member.height}
                                alt={`Dr. ${member.name}`}
                                className="team-card__img"
                              />
                            </div>

                            <div className="team-card__author-descr">
                              <p data-team="author-descr" className="text-b2--book">
                                {member.bio}
                              </p>
                            </div>
                          </article>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div data-slider-nav="" className="slider-nav team__splide-nav">
                  <div data-slider-counter="" className="slide-counter">
                    {formatSlideCounter(teamIndex, totalTeam)}
                  </div>
                  <div className="slider-btns">
                    <button
                      data-slider-btn-prev=""
                      aria-label="Previous team member"
                      type="button"
                      className="slider-btn slider-btn-prev"
                      disabled={teamIndex === 0}
                      onClick={() => setTeamIndex((prev) => clampSlideIndex(prev - 1, totalTeam))}
                    >
                      <div className="slider-btn__arrow-wrap">
                        <div className="slider-btn__arrow" aria-hidden="true">
                          <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 32 32" fill="none">
                            <path
                              d="M10.5765 16.8858H26.4001V14.3144H10.5765L17.5497 7.41805L15.7115 5.6001L5.6001 15.6001L15.7115 25.6001L17.5497 23.7822L10.5765 16.8858Z"
                              fill="currentColor"
                            />
                          </svg>
                        </div>
                        <div className="slider-btn__arrow" aria-hidden="true">
                          <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 32 32" fill="none">
                            <path
                              d="M10.5765 16.8858H26.4001V14.3144H10.5765L17.5497 7.41805L15.7115 5.6001L5.6001 15.6001L15.7115 25.6001L17.5497 23.7822L10.5765 16.8858Z"
                              fill="currentColor"
                            />
                          </svg>
                        </div>
                      </div>
                    </button>

                    <button
                      data-slider-btn-next=""
                      aria-label="Next team member"
                      type="button"
                      className="slider-btn slider-btn-next"
                      disabled={teamIndex >= totalTeam - 1}
                      onClick={() => setTeamIndex((prev) => clampSlideIndex(prev + 1, totalTeam))}
                    >
                      <div className="slider-btn__arrow-wrap is-right">
                        <div className="slider-btn__arrow" aria-hidden="true">
                          <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 32 32" fill="none">
                            <path
                              d="M21.4235 16.8858H5.5999V14.3144H21.4235L14.4503 7.41805L16.2885 5.6001L26.3999 15.6001L16.2885 25.6001L14.4503 23.7822L21.4235 16.8858Z"
                              fill="currentColor"
                            />
                          </svg>
                        </div>
                        <div className="slider-btn__arrow" aria-hidden="true">
                          <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 32 32" fill="none">
                            <path
                              d="M21.4235 16.8858H5.5999V14.3144H21.4235L14.4503 7.41805L16.2885 5.6001L26.3999 15.6001L16.2885 25.6001L14.4503 23.7822L21.4235 16.8858Z"
                              fill="currentColor"
                            />
                          </svg>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div id="team" className="anchor is-team-anchor" />
      </section>

      <CtaSection onOpenBooking={onOpenBooking} />
    </div>
  );
}
