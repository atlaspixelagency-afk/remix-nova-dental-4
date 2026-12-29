import { useState } from 'react';
import { TESTIMONIALS_BIG_IMAGES, type TestimonialItem } from '../data/siteData';
import { clampSlideIndex, formatSlideCounter } from '../utils/navigation';

interface TestimonialsSectionProps {
  subtitle: string;
  items: TestimonialItem[];
  variant?: 'home' | 'service';
}

export function TestimonialsSection({
  subtitle,
  items,
  variant = 'home',
}: TestimonialsSectionProps) {
  const [mobileIndex, setMobileIndex] = useState(0);
  const totalSlides = items.length;
  const counterLabel = formatSlideCounter(mobileIndex, totalSlides);

  const handlePrev = () => {
    setMobileIndex((prev) => clampSlideIndex(prev - 1, totalSlides));
  };

  const handleNext = () => {
    setMobileIndex((prev) => clampSlideIndex(prev + 1, totalSlides));
  };

  return (
    <section data-testimonials="" className="testimonials">
      <div className="page-padding">
        <div className="container">
          <div className="wrap testimonials__wrap">
            <div data-testimonials="heading" className="heading global-heading">
              <div data-testimonials="caption" className="caption global-heading__caption">
                <div className="caption__dot" />
                <div className="text-b2--medium">Testimonials</div>
              </div>
              <div className="g-title global-heading__title">
                <h2 data-testimonials="title" className="h1-grotesk testimonials-title">
                  Confidence Shared{' '}
                  <br />
                  <span className="h1-serif">by Our Patients</span>
                </h2>
                <div
                  className={`g-title__subtitle ${
                    variant === 'home' ? 'in-testimonials' : 'in-testimonials-v2'
                  }`}
                >
                  <p data-testimonials="subtitle" className="text-b1--book">
                    {subtitle}
                  </p>
                </div>
              </div>
            </div>

            <div className="testimonials__splide">
              <div className="testimonials__track">
                <div
                  className="testimonials__list"
                  style={{
                    transform: `translateX(-${mobileIndex * 100}%)`,
                  }}
                >
                  <div className="testimonials__slide is-img-1">
                    <div className="testimonials-card">
                      <img
                        src={TESTIMONIALS_BIG_IMAGES.primary.src}
                        srcSet={TESTIMONIALS_BIG_IMAGES.primary.srcset}
                        loading="lazy"
                        width={TESTIMONIALS_BIG_IMAGES.primary.width}
                        height={TESTIMONIALS_BIG_IMAGES.primary.height}
                        alt={TESTIMONIALS_BIG_IMAGES.primary.alt}
                        sizes="(max-width: 479px) 100vw, (max-width: 767px) 80vw, 676px"
                        className="testimonials-card__big-img"
                      />
                    </div>
                  </div>

                  {items.map((item, idx) => (
                    <div key={`${item.author}-${idx}`} className="testimonials__slide">
                      <div className="testimonials-card">
                        <div className="testimonials-card__inner">
                          <div className="testimonials-card__heading">
                            <img
                              src={item.starsUrl}
                              loading="lazy"
                              width={120}
                              height={24}
                              alt={item.starsAlt}
                              className="testimonials-card__stars"
                            />
                            <p className="text-b1--book">{item.quote}</p>
                          </div>
                          <div className="testimonials-card__bottom">
                            <img
                              src={item.avatarUrl}
                              loading="lazy"
                              width={40}
                              height={40}
                              alt={item.author}
                              className="testimonials-card__min-img"
                            />
                            <div className="testimonials-card__author-name">
                              <div className="text-b2--medium">{item.author}</div>
                            </div>
                            <div className="text-caption">{item.serviceLabel}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="testimonials__slide is-img-2">
                    <div className="testimonials-card">
                      <img
                        src={TESTIMONIALS_BIG_IMAGES.secondary.src}
                        srcSet={TESTIMONIALS_BIG_IMAGES.secondary.srcset}
                        loading="lazy"
                        width={TESTIMONIALS_BIG_IMAGES.secondary.width}
                        height={TESTIMONIALS_BIG_IMAGES.secondary.height}
                        alt={TESTIMONIALS_BIG_IMAGES.secondary.alt}
                        sizes="(max-width: 479px) 100vw, (max-width: 767px) 50vw, 334px"
                        className="testimonials-card__big-img"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div data-slider-nav="" className="slider-nav testimonials__splide-nav">
                <div data-slider-counter="" className="slide-counter">
                  {counterLabel}
                </div>
                <div className="slider-btns">
                  <button
                    data-slider-btn-prev=""
                    aria-label="Previous testimonial"
                    type="button"
                    className="slider-btn slider-btn-prev"
                    disabled={mobileIndex === 0}
                    onClick={handlePrev}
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
                    aria-label="Next testimonial"
                    type="button"
                    className="slider-btn slider-btn-next"
                    disabled={mobileIndex >= totalSlides - 1}
                    onClick={handleNext}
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
      <div id="testimonials" className="anchor is-testimonials" />
    </section>
  );
}
