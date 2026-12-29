import { useEffect, useRef, useState } from 'react';
import { initHeaderAnimations, initStaggerLinks } from '../animations/globalAnimations';
import type { BookingPrefill } from '../utils/booking';

interface HeaderProps {
  onNavigate: (href: string) => void;
  onOpenBooking: (prefill?: BookingPrefill) => void;
}

const NAV_LINKS = [
  { label: 'About', href: '/#about' },
  { label: 'Services', href: '/#services' },
  { label: 'Why Us?', href: '/#why-us' },
  { label: 'Testimonials', href: '/#testimonials' },
  { label: 'Team', href: '/#team' },
];

export function Header({ onNavigate, onOpenBooking }: HeaderProps) {
  const headerRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const headerEl = headerRef.current;
    if (!headerEl) return;

    const cleanupHeader = initHeaderAnimations(headerEl);
    const cleanupLinks = initStaggerLinks(headerEl);

    return () => {
      cleanupLinks();
      cleanupHeader();
    };
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add('has-open-menu');
    } else {
      document.body.classList.remove('has-open-menu');
    }
    return () => {
      document.body.classList.remove('has-open-menu');
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(href);
  };

  const handleBookClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    e.preventDefault();
    setMenuOpen(false);
    onOpenBooking();
  };

  return (
    <header ref={headerRef} className="header">
      <div role="banner" className="nav">
        <div className="nav-overlay" aria-hidden="true" />
        <div className="container nav-container">
          <a
            href="/"
            data-header="logo"
            aria-label="Nova Dental home"
            className="logo w-inline-block"
            onClick={(e) => handleLinkClick(e, '/')}
          >
            <div className="logo__img">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="100%"
                height="100%"
                viewBox="0 0 162 19"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M13.8735 17.7709H11.2998L1.93641 3.23552H1.83837C1.85471 3.52966 1.87105 3.85648 1.88739 4.21599C1.92007 4.57549 1.94458 4.96767 1.96092 5.39254C1.97726 5.80107 1.99361 6.22593 2.00995 6.66714C2.02629 7.10835 2.03446 7.54956 2.03446 7.99076V17.7709H0V0.269626H2.5492L11.8881 14.756H11.9861C11.9698 14.5599 11.9535 14.2902 11.9371 13.9471C11.9208 13.5876 11.9044 13.1954 11.8881 12.7705C11.8718 12.3293 11.8554 11.8799 11.8391 11.4224C11.8227 10.9648 11.8146 10.54 11.8146 10.1478V0.269626H13.8735V17.7709Z"
                  fill="currentColor"
                />
                <path
                  d="M33.8937 8.99574C33.8937 10.352 33.7221 11.5858 33.379 12.697C33.0358 13.7918 32.5211 14.7396 31.8348 15.5403C31.1648 16.341 30.3232 16.9538 29.3101 17.3787C28.3133 17.8036 27.153 18.016 25.8294 18.016C24.4568 18.016 23.2639 17.8036 22.2507 17.3787C21.2376 16.9375 20.396 16.3247 19.726 15.5403C19.0561 14.7396 18.5577 13.7837 18.2308 12.6725C17.904 11.5613 17.7406 10.3275 17.7406 8.97123C17.7406 7.17371 18.0348 5.60497 18.623 4.26501C19.2113 2.92504 20.1019 1.87922 21.2948 1.12753C22.504 0.375844 24.0237 0 25.8539 0C27.6024 0 29.0731 0.375844 30.266 1.12753C31.4589 1.86288 32.3577 2.9087 32.9623 4.26501C33.5832 5.60497 33.8937 7.18188 33.8937 8.99574ZM20.0692 8.99574C20.0692 10.4664 20.2735 11.7329 20.682 12.795C21.0905 13.8572 21.7197 14.6742 22.5694 15.2462C23.4355 15.8181 24.5221 16.1041 25.8294 16.1041C27.153 16.1041 28.2316 15.8181 29.0649 15.2462C29.9147 14.6742 30.5438 13.8572 30.9523 12.795C31.3609 11.7329 31.5651 10.4664 31.5651 8.99574C31.5651 6.7897 31.1076 5.06572 30.1925 3.8238C29.2774 2.56554 27.8312 1.93641 25.8539 1.93641C24.5303 1.93641 23.4355 2.22238 22.5694 2.79432C21.7197 3.34991 21.0905 4.15879 20.682 5.22096C20.2735 6.26679 20.0692 7.52504 20.0692 8.99574Z"
                  fill="currentColor"
                />
                <path
                  d="M49.8626 0.269626L43.6122 17.7709H41.4061L35.1557 0.269626H37.4598L41.4061 11.4959C41.5859 11.9698 41.7411 12.4274 41.8718 12.8686C42.0026 13.3098 42.117 13.7346 42.215 14.1432C42.3294 14.5353 42.4274 14.9275 42.5091 15.3197C42.5909 14.9275 42.6807 14.5272 42.7788 14.1187C42.8932 13.7101 43.0157 13.2853 43.1464 12.8441C43.2935 12.4028 43.4488 11.9371 43.6122 11.4469L47.534 0.269626H49.8626Z"
                  fill="currentColor"
                />
                <path
                  d="M62.2304 17.7709L60.1224 12.3538H53.1856L51.1022 17.7709H48.8716L55.7103 0.196093H57.6958L64.51 17.7709H62.2304ZM57.4997 5.0984C57.4507 4.96767 57.369 4.73073 57.2546 4.38757C57.1402 4.0444 57.0258 3.69307 56.9114 3.33357C56.8134 2.95773 56.7317 2.67176 56.6663 2.47567C56.5846 2.80249 56.4947 3.13748 56.3967 3.48064C56.315 3.80746 56.2251 4.10977 56.127 4.38757C56.0453 4.66536 55.9718 4.90231 55.9064 5.0984L53.921 10.3929H59.4606L57.4997 5.0984Z"
                  fill="currentColor"
                />
                <path
                  d="M87.4834 8.84867C87.4834 10.8096 87.1158 12.4519 86.3804 13.7755C85.6614 15.0991 84.6237 16.0959 83.2674 16.7659C81.9111 17.4359 80.2689 17.7709 78.3406 17.7709H73.4628V0.269626H78.8554C80.6202 0.269626 82.1481 0.596447 83.439 1.25009C84.73 1.90373 85.7268 2.86785 86.4294 4.14245C87.1321 5.40071 87.4834 6.96945 87.4834 8.84867ZM85.1548 8.9222C85.1548 7.3698 84.8934 6.0952 84.3705 5.0984C83.8639 4.1016 83.1122 3.36625 82.1154 2.89236C81.1349 2.40213 79.942 2.15702 78.5367 2.15702H75.6689V15.8835H78.0465C80.4159 15.8835 82.1889 15.3034 83.3655 14.1432C84.5584 12.9666 85.1548 11.2263 85.1548 8.9222Z"
                  fill="currentColor"
                />
                <path
                  d="M101.148 17.7709H91.3677V0.269626H101.148V2.20604H93.5738V7.67211H100.707V9.58401H93.5738V15.8345H101.148V17.7709Z"
                  fill="currentColor"
                />
                <path
                  d="M118.861 17.7709H116.288L106.924 3.23552H106.826C106.843 3.52966 106.859 3.85648 106.875 4.21599C106.908 4.57549 106.933 4.96767 106.949 5.39254C106.965 5.80107 106.982 6.22593 106.998 6.66714C107.014 7.10835 107.022 7.54956 107.022 7.99076V17.7709H104.988V0.269626H107.537L116.876 14.756H116.974C116.958 14.5599 116.941 14.2902 116.925 13.9471C116.909 13.5876 116.892 13.1954 116.876 12.7705C116.86 12.3293 116.843 11.8799 116.827 11.4224C116.811 10.9648 116.802 10.54 116.802 10.1478V0.269626H118.861V17.7709Z"
                  fill="currentColor"
                />
                <path
                  d="M129.151 17.7709H126.945V2.20604H121.478V0.269626H134.592V2.20604H129.151V17.7709Z"
                  fill="currentColor"
                />
                <path
                  d="M146.489 17.7709L144.381 12.3538H137.444L135.361 17.7709H133.13L139.969 0.196093H141.954L148.768 17.7709H146.489ZM141.758 5.0984C141.709 4.96767 141.627 4.73073 141.513 4.38757C141.399 4.0444 141.284 3.69307 141.17 3.33357C141.072 2.95773 140.99 2.67176 140.925 2.47567C140.843 2.80249 140.753 3.13748 140.655 3.48064C140.573 3.80746 140.484 4.10977 140.385 4.38757C140.304 4.66536 140.23 4.90231 140.165 5.0984L138.179 10.3929H143.719L141.758 5.0984Z"
                  fill="currentColor"
                />
                <path
                  d="M151.163 17.7709V0.269626H153.369V15.8099H161.016V17.7709H151.163Z"
                  fill="currentColor"
                />
              </svg>
            </div>
          </a>

          <nav
            role="navigation"
            aria-label="Primary navigation"
            className="nav-menu-wrap"
            data-nav-menu-open={menuOpen ? 'true' : 'false'}
          >
            <div className="nav__menu-top" />
            <div className="nav-menu">
              <ul role="list" className="nav-list">
                {NAV_LINKS.map((item) => (
                  <li key={item.href} data-header="nav-item" className="nav-list__item">
                    <a
                      href={item.href}
                      data-stagger-link=""
                      className="nav-list__link w-inline-block"
                      onClick={(e) => handleLinkClick(e, item.href)}
                    >
                      <div data-stagger-link-text="">{item.label}</div>
                    </a>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                data-header="cta"
                data-book-trigger=""
                data-stagger-link=""
                className="text-btn nav-btn"
                onClick={handleBookClick}
              >
                <span aria-hidden="true">(</span>
                <span data-stagger-link-text="">Book an Appointment</span>
                <span aria-hidden="true">)</span>
              </button>
            </div>
          </nav>

          <button
            type="button"
            data-header="cta"
            className={`burger ${menuOpen ? 'is-open' : ''}`}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <div className="burger-box">
              <div className="burger-open" aria-hidden="true">
                <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M2 12H22M2 6H22M2 18H22"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="burger-close" aria-hidden="true">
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
            </div>
          </button>
        </div>
      </div>
    </header>
  );
}
