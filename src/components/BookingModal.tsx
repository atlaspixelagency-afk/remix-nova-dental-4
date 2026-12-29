import { useEffect, useRef, useState } from 'react';
import { EDITORIAL_EASE, gsap, prefersReducedMotion, revealSplitLines, type SplitText } from '../animations/gsapConfig';
import { initStaggerLinks } from '../animations/globalAnimations';
import { SERVICES_LIST } from '../data/services';
import { TEAM_MEMBERS } from '../data/siteData';
import {
  BOOKING_STEPS,
  formatPhoneInput,
  hasValidationErrors,
  isStep1Valid,
  validateStep2,
  type BookingContactErrors,
  type BookingPrefill,
} from '../utils/booking';

interface BookingModalProps {
  isOpen: boolean;
  prefill: BookingPrefill;
  onClose: () => void;
  onBackHome: () => void;
}

export function BookingModal({
  isOpen,
  prefill,
  onClose,
  onBackHome,
}: BookingModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [treatment, setTreatment] = useState<string>('');
  const [doctor, setDoctor] = useState<string>('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [comment, setComment] = useState('');
  const [errors, setErrors] = useState<BookingContactErrors>({});
  const [submitted, setSubmitted] = useState(false);

  // Reset / apply prefill whenever modal opens
  useEffect(() => {
    if (!isOpen) return;
    setStep(1);
    setTreatment(prefill.treatment ?? '');
    setDoctor(prefill.doctor ?? '');
    setErrors({});
    setSubmitted(false);
  }, [isOpen, prefill.treatment, prefill.doctor]);

  // Lock page scroll + handle Escape key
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

  // Modal GSAP animations on open + step changes
  useEffect(() => {
    if (!isOpen) return;
    const modalEl = modalRef.current;
    const boxEl = boxRef.current;
    if (!modalEl || !boxEl) return;

    const cleanupLinks = initStaggerLinks(modalEl);
    const splits: SplitText[] = [];

    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) {
        gsap.set(modalEl.querySelectorAll('[data-modal-anim]'), {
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
    }, modalEl);

    return () => {
      cleanupLinks();
      ctx.revert();
      for (const s of splits.splice(0)) s.revert();
    };
  }, [isOpen]);

  // Animate active step contents whenever step changes while open
  useEffect(() => {
    if (!isOpen) return;
    const modalEl = modalRef.current;
    if (!modalEl) return;

    const activeStepEl = modalEl.querySelector<HTMLElement>('.booking-form__step.is-active-step');
    if (!activeStepEl) return;

    const splits: SplitText[] = [];
    const ctx = gsap.context(() => {
      const titleEl = activeStepEl.querySelector<HTMLElement>('[data-modal-anim="title"]');
      const cards = Array.from(activeStepEl.querySelectorAll<HTMLElement>('[data-modal-anim="card"]'));
      const items = Array.from(activeStepEl.querySelectorAll<HTMLElement>('[data-modal-anim="item"]'));

      if (prefersReducedMotion()) {
        gsap.set([titleEl, ...cards, ...items].filter(Boolean), { opacity: 1, y: 0 });
        return;
      }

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
    }, activeStepEl);

    return () => {
      ctx.revert();
      for (const s of splits.splice(0)) s.revert();
    };
  }, [isOpen, step]);

  if (!isOpen) return null;

  const step1Complete = isStep1Valid({ treatment, doctor });

  const handlePhoneChange = (value: string) => {
    const formatted = formatPhoneInput(value);
    setPhone(formatted);
    if (submitted) {
      setErrors(validateStep2({ name, phone: formatted, email, comment }));
    }
  };

  const handleNameChange = (value: string) => {
    setName(value);
    if (submitted) {
      setErrors(validateStep2({ name: value, phone, email, comment }));
    }
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (submitted) {
      setErrors(validateStep2({ name, phone, email: value, comment }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    const nextErrors = validateStep2({ name, phone, email, comment });
    setErrors(nextErrors);
    if (!hasValidationErrors(nextErrors)) {
      setStep(3);
    }
  };

  const handleResetAndBackHome = () => {
    setStep(1);
    setName('');
    setPhone('');
    setEmail('');
    setComment('');
    setErrors({});
    setSubmitted(false);
    onBackHome();
  };

  return (
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-label="Book an Appointment"
      className="booking-modal is-open"
    >
      <div className="booking-modal__overlay" onClick={onClose} aria-hidden="true" />
      <div ref={boxRef} className="booking-modal__box">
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

          <aside className="booking-modal__sidebar" aria-label="Booking progress">
            <div className="booking-modal__steps">
              {BOOKING_STEPS.map((s, index) => {
                const isActive = step === s.step;
                const isDone = step > s.step;
                return (
                  <div key={s.step}>
                    <div
                      className={`booking-step ${isActive ? 'is-active' : ''} ${
                        isDone ? 'is-done' : ''
                      }`}
                    >
                      <div className="booking-step__number-wrap">
                        <div className="booking-step__number-icon" />
                      </div>
                      <div className="booking-step__label">{s.label}</div>
                    </div>
                    {index < BOOKING_STEPS.length - 1 && <div className="booking-step__divider" />}
                  </div>
                );
              })}
            </div>
          </aside>

          <div className="booking-modal__content">
            <form
              id="booking-form"
              className="booking-form"
              noValidate
              onSubmit={handleSubmit}
            >
              {/* Step 1: Service & Doctor */}
              <div className={`booking-form__step ${step === 1 ? 'is-active-step' : ''}`}>
                <h2 data-modal-anim="title" className="booking-form__title">
                  Book an Appointment
                </h2>

                <div className="booking-form__group">
                  <div data-modal-anim="item" className="booking-form__group-label">
                    Service
                  </div>

                  <div className="booking-form__field in-services">
                    <div data-modal-anim="item" className="booking-form__field-label">
                      Choose a Treatment
                    </div>
                    <div className="booking-treatments" role="radiogroup" aria-label="Choose a Treatment">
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
                  </div>

                  <div className="booking-form__field">
                    <div data-modal-anim="item" className="booking-form__field-label">
                      Choose a Doctor
                    </div>
                    <div className="booking-doctors" role="radiogroup" aria-label="Choose a Doctor">
                      {TEAM_MEMBERS.map((member) => {
                        const inputId = `doctor-${member.slug}`;
                        return (
                          <div key={member.slug}>
                            <input
                              id={inputId}
                              type="radio"
                              name="doctor"
                              value={member.slug}
                              checked={doctor === member.slug}
                              onChange={() => setDoctor(member.slug)}
                              className="booking-doctors__input"
                            />
                            <label
                              htmlFor={inputId}
                              data-modal-anim="card"
                              className="booking-doctor-card"
                            >
                              <div className="booking-doctor-card__avatar-wrap">
                                <img
                                  width={52}
                                  height={52}
                                  alt={`Dr. ${member.name}`}
                                  src={member.avatarUrl}
                                  loading="lazy"
                                  className="booking-doctor-card__avatar"
                                />
                              </div>
                              <div className="booking-doctor-card__label">
                                Dr. {member.name}
                              </div>
                            </label>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div data-modal-anim="item" className="booking-form__btns">
                  <button
                    type="button"
                    data-stagger-link=""
                    disabled={!step1Complete}
                    className="btn"
                    onClick={() => setStep(2)}
                  >
                    <div className="btn__text">
                      <div data-stagger-link-text="">Next</div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Step 2: Contact Details */}
              <div className={`booking-form__step ${step === 2 ? 'is-active-step' : ''}`}>
                <h2 data-modal-anim="title" className="booking-form__title">
                  Contact Details
                </h2>

                <div className="booking-form__group">
                  <div data-modal-anim="item" className="booking-form__group-label">
                    Information
                  </div>
                  <div className="booking-form__grid">
                    <div data-modal-anim="item" className="booking-form__field">
                      <label htmlFor="Booking-Name" className="booking-form__field-label is-bold">
                        Name*
                      </label>
                      <input
                        id="Booking-Name"
                        type="text"
                        name="name"
                        maxLength={256}
                        placeholder="Your full name"
                        value={name}
                        onChange={(e) => handleNameChange(e.target.value)}
                        className={`booking-form__input ${errors.name ? 'error-input' : ''}`}
                      />
                      {errors.name && <span className="booking-form__error">{errors.name}</span>}
                    </div>

                    <div data-modal-anim="item" className="booking-form__field">
                      <label htmlFor="Booking-Phone" className="booking-form__field-label is-bold">
                        Phone Number*
                      </label>
                      <input
                        id="Booking-Phone"
                        type="tel"
                        name="phone"
                        maxLength={32}
                        placeholder="+1 (555) 123-4567"
                        value={phone}
                        onChange={(e) => handlePhoneChange(e.target.value)}
                        className={`booking-form__input ${errors.phone ? 'error-input' : ''}`}
                      />
                      {errors.phone && <span className="booking-form__error">{errors.phone}</span>}
                    </div>

                    <div data-modal-anim="item" className="booking-form__field">
                      <label htmlFor="Booking-Email" className="booking-form__field-label is-bold">
                        Email Address*
                      </label>
                      <input
                        id="Booking-Email"
                        type="email"
                        name="email"
                        maxLength={256}
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => handleEmailChange(e.target.value)}
                        className={`booking-form__input ${errors.email ? 'error-input' : ''}`}
                      />
                      {errors.email && <span className="booking-form__error">{errors.email}</span>}
                    </div>
                  </div>

                  <div data-modal-anim="item" className="booking-form__field">
                    <label htmlFor="Booking-Comment" className="booking-form__field-label is-bold">
                      Comment
                    </label>
                    <textarea
                      id="Booking-Comment"
                      name="comment"
                      maxLength={5000}
                      placeholder="Add any additional details or preferred time"
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="booking-form__input booking-form__input--textarea"
                    />
                  </div>
                </div>

                <div data-modal-anim="item" className="booking-form__btns in-form">
                  <button
                    type="button"
                    data-stagger-link=""
                    className="btn is-back-btn"
                    onClick={() => setStep(1)}
                  >
                    <div className="btn__text">
                      <div data-stagger-link-text="">Back</div>
                    </div>
                  </button>
                  <button type="submit" data-stagger-link="" className="btn">
                    <div className="btn__text">
                      <div data-stagger-link-text="">Submit</div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Step 3: Confirmation */}
              <div className={`booking-form__step ${step === 3 ? 'is-active-step' : ''}`}>
                <h2 data-modal-anim="title" className="booking-form__title in-step-3">
                  We’ve Received{' '}
                  <br />
                  Your Request
                </h2>

                <div data-modal-anim="item" className="booking-form__text">
                  Thank you for booking with us!{' '}
                  <br />
                  Our team will reach out shortly to confirm your appointment.
                </div>

                <div className="booking-form__footer">
                  <div data-modal-anim="item" className="booking-form__contact">
                    <div className="booking-form__contact-text">
                      <div className="booking-form__contact-icon" aria-hidden="true">
                        <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 20 20" fill="none">
                          <path
                            d="M17.3679 13.7024C17.3264 13.5997 17.245 13.5042 17.0724 13.3854C16.7014 13.1306 16.0919 12.7859 15.6114 12.507C15.1667 12.2484 14.5784 12.4055 14.3752 12.6952C14.3728 12.6987 14.3704 12.7023 14.3678 12.7058C14.2361 12.8886 14.0706 13.1181 13.8414 13.2856C13.6584 13.4193 13.4281 13.4701 13.1753 13.4326C12.9277 13.3958 12.6716 13.2756 12.4348 13.0849C10.9718 11.9061 9.81101 10.7453 8.63237 9.28258C8.44162 9.04579 8.32148 8.78971 8.28466 8.54217C8.24709 8.28939 8.29794 8.05912 8.43165 7.87616C8.59901 7.64715 8.82829 7.4817 9.01092 7.35001C9.01476 7.34725 9.01857 7.3445 9.02235 7.34177C9.31222 7.13845 9.46927 6.55022 9.21077 6.10566C8.93259 5.62726 8.58777 5.01718 8.33247 4.64552C8.21343 4.47221 8.11777 4.39051 8.01501 4.34901C7.92197 4.31144 7.80123 4.3037 7.62483 4.32472C7.44139 4.34658 7.21161 4.41536 6.96889 4.48797L6.96863 4.48805L6.96859 4.48806C6.45354 4.64215 6.08253 4.94889 5.83903 5.39821C5.63739 5.7703 5.52408 6.22481 5.46949 6.69766C5.34974 7.73475 5.44816 9.31837 6.42781 11.1797C6.81789 11.9209 7.44148 12.7118 8.22164 13.4919C9.0018 14.272 9.79276 14.8956 10.534 15.2857C12.3953 16.2654 13.9789 16.3638 15.0161 16.244C15.489 16.1894 15.9435 16.0761 16.3156 15.8745C16.7649 15.631 17.0716 15.26 17.2257 14.745C17.2258 14.7448 17.2259 14.7445 17.2259 14.7443C17.2983 14.5023 17.367 14.2725 17.3889 14.0888C17.41 13.9125 17.4023 13.7918 17.3647 13.6987L17.3679 13.7024ZM17.6461 17.5608C17.6461 17.5608 17.6461 17.5608 17.6461 17.5608ZM18.0819 15.0016C17.8548 15.7607 17.386 16.3137 16.7418 16.6626C16.2356 16.9369 15.6615 17.0728 15.1187 17.1355C13.9301 17.2728 12.1499 17.1491 10.1167 16.0791C9.27688 15.6371 8.42561 14.9628 7.58821 14.1253C6.75081 13.2879 6.07645 12.4366 5.63442 11.5968C4.56444 9.56355 4.4407 7.7834 4.57794 6.59472C4.64061 6.05195 4.77656 5.4778 5.05079 4.97177C5.39972 4.3279 5.95264 3.8592 6.71167 3.63195C6.71176 3.63192 6.71186 3.63189 6.71195 3.63186C7.54715 3.38219 8.45861 3.25724 9.07133 4.14048C9.07133 4.14048 9.07133 4.14048 9.07133 4.14048L9.07137 4.14054C9.34901 4.54463 9.71128 5.18592 9.98542 5.65724C10.5064 6.5532 10.228 7.58972 9.53495 8.07493C9.35743 8.20309 9.21163 8.3168 9.15262 8.40086C9.25914 8.75866 9.96166 9.75405 11.1604 10.9527C12.359 12.1514 13.3545 12.8539 13.7124 12.9604C13.7965 12.9014 13.9102 12.7556 14.0384 12.5781C14.5236 11.8851 15.5601 11.6067 16.456 12.1277C16.9277 12.4021 17.5694 12.7647 17.9735 13.0424C18.8562 13.6552 18.7313 14.5664 18.4816 15.4014L18.0819 15.0016Z"
                            fill="currentColor"
                          />
                        </svg>
                      </div>
                      <div>Have any questions?</div>
                    </div>
                    <div className="booking-form__support">
                      <span>Call us at</span>
                      <a
                        data-stagger-link=""
                        href="tel:+15551234567"
                        className="booking-form__support-link w-inline-block"
                      >
                        <div data-stagger-link-text="">+1 (555) 123-4567</div>
                      </a>
                      <span>or write to</span>
                      <a
                        data-stagger-link=""
                        href="mailto:hello@novadental.com"
                        className="booking-form__support-link w-inline-block"
                      >
                        <div data-stagger-link-text="">hello@novadental.com</div>
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    data-stagger-link=""
                    className="btn is-back-btn"
                    onClick={handleResetAndBackHome}
                  >
                    <div className="btn__text">
                      <div data-stagger-link-text="">Back Home</div>
                    </div>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
