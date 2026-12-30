import { useEffect, useRef, useState } from 'react';
import { initStaggerLinks } from '../animations/globalAnimations';
import {
  EDITORIAL_EASE,
  gsap,
  prefersReducedMotion,
  revealSplitLines,
  type SplitText,
} from '../animations/gsapConfig';
import { SERVICES_LIST } from '../data/services';
import {
  buildWhatsAppBookingUrl,
  getTreatmentTitleBySlug,
  type BookingPrefill,
} from '../utils/booking';

interface BookingModalProps {
  isOpen: boolean;
  prefill: BookingPrefill;
  whatsappNumber: string;
  onClose: () => void;
}

export function BookingModal({
  isOpen,
  prefill,
  whatsappNumber,
  onClose,
}: BookingModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [treatment, setTreatment] = useState<string>('');

  // Apply or clear treatment prefill whenever the modal opens
  useEffect(() => {
    if (!isOpen) return;
    setTreatment(prefill.treatment ?? '');
  }, [isOpen, prefill.treatment]);

  // Lock page scroll and close on Escape
  useEffect(() => {
    if (!isOpen) return;
    document.documentElement.classList.add('has-open-modal');
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.documentElement.classList.remove('has-open-modal');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  // Preserve existing modal entrance and stagger-link animations
  useEffect(() => {
    if (!isOpen) return;
    const modalEl = modalRef.current;
    const boxEl = boxRef.current;
    if (!modalEl || !boxEl) return;

    const cleanupLinks = initStaggerLinks(modalEl);
    const splits: SplitText[] = [];

    const ctx = gsap.context(() => {
      const titleEl = modalEl.querySelector<HTMLElement>('[data-modal-anim="title"]');
      const cards = Array.from(modalEl.querySelectorAll<HTMLElement>('[data-modal-anim="card"]'));
      const items = Array.from(modalEl.querySelectorAll<HTMLElement>('[data-modal-anim="item"]'));

      if (prefersReducedMotion()) {
        gsap.set([boxEl, titleEl, ...cards, ...items].filter(Boolean), {
          opacity: 1,
          y: 0,
          scale: 1,
        });
        return;
      }

      gsap.fromTo(
        boxEl,
        { opacity: 0, y: 24, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: EDITORIAL_EASE }
      );
      revealSplitLines({ target: titleEl, delay: 0.05, duration: 0.7, splits });
      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.4, stagger: 0.025, delay: 0.12, ease: EDITORIAL_EASE }
        );
      }
      if (items.length > 0) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.45, stagger: 0.05, delay: 0.14, ease: EDITORIAL_EASE }
        );
      }
    }, modalEl);

    return () => {
      cleanupLinks();
      ctx.revert();
      for (const s of splits.splice(0)) s.revert();
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const selectedTreatmentTitle = getTreatmentTitleBySlug(treatment, SERVICES_LIST);
  const whatsappUrl = buildWhatsAppBookingUrl(whatsappNumber, selectedTreatmentTitle);
  const canSubmit = Boolean(whatsappUrl);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!whatsappUrl) return;

    const anchor = document.createElement('a');
    anchor.href = whatsappUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.click();
  };

  return (
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="booking-modal is-open"
    >
      <div className="booking-modal__overlay" onClick={onClose} aria-hidden="true" />
      <div ref={boxRef} className="booking-modal__box booking-modal__box--simple">
        <div className="booking-modal__inner">
          <div className="booking-modal__close-wrap">
            <button
              type="button"
              aria-label="Close booking modal"
              className="booking-modal__close"
              onClick={onClose}
            >
              <div className="booking-modal__close-icon" aria-hidden="true">
                <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M21 3L3 21"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M3 3L21 21"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </button>
          </div>

          <div className="booking-modal__content">
            <form
              id="booking-form"
              className="booking-form"
              noValidate
              onSubmit={handleSubmit}
            >
              <h2
                id="booking-modal-title"
                data-modal-anim="title"
                className="booking-form__title"
              >
                Book an Appointment
              </h2>

              <fieldset className="booking-form__field booking-form__fieldset">
                <legend data-modal-anim="item" className="booking-form__field-label">
                  Choose a treatment
                </legend>
                <div className="booking-treatments" role="radiogroup" aria-label="Choose a treatment">
                  {SERVICES_LIST.map((service) => {
                    const inputId = `treatment-${service.slug}`;
                    return (
                      <div key={service.slug}>
                        <input
                          id={inputId}
                          type="radio"
                          name="treatment"
                          value={service.slug}
                          checked={treatment === service.slug}
                          onChange={() => setTreatment(service.slug)}
                          className="booking-treatments__input"
                        />
                        <label
                          htmlFor={inputId}
                          data-modal-anim="card"
                          className="booking-treatment-card"
                        >
                          <div className="booking-treatment-card__icon-wrap">
                            <img
                              width={52}
                              height={52}
                              alt={service.plainTitle}
                              src={service.bookingIconUrl}
                              loading="lazy"
                              className="booking-treatment-card__icon"
                            />
                          </div>
                          <div className="booking-treatment-card__label">
                            {service.plainTitle}
                          </div>
                        </label>
                      </div>
                    );
                  })}
                </div>
              </fieldset>

              <div data-modal-anim="item" className="booking-form__btns">
                <button
                  type="submit"
                  data-stagger-link=""
                  disabled={!canSubmit}
                  className="btn"
                >
                  <div className="btn__text">
                    <div data-stagger-link-text="">Continue to WhatsApp</div>
                  </div>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
