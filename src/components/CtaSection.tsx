import type { TreatmentSlug } from '../utils/booking';

interface CtaSectionProps {
  onOpenBooking: (prefill?: { treatment?: TreatmentSlug }) => void;
  treatmentSlug?: TreatmentSlug;
}

export function CtaSection({ onOpenBooking, treatmentSlug }: CtaSectionProps) {
  return (
    <section data-cta="" className="cta">
      <div data-cta="bg" className="cta__bg" />
      <div className="page-padding in-cta">
        <div className="container">
          <div className="wrap cta__wrap">
            <div data-cta="heading" className="heading cta__heading">
              <h2 data-cta="title" className="text-display">
                Experience Dental Care, <span className="text-display-serif">Redefined.</span>
              </h2>
            </div>
            <div className="cta__bottom">
              <p data-cta="text" className="text-b1--book">
                Your path to a healthier, brighter smile starts here. Book an appointment and enjoy
                care designed around you.
              </p>
              <button
                type="button"
                data-stagger-link=""
                data-cta="btn"
                data-book-trigger=""
                className="text-btn"
                onClick={() => onOpenBooking(treatmentSlug ? { treatment: treatmentSlug } : undefined)}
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
  );
}
