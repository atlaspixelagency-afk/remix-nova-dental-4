import { useCallback, useEffect, useState } from 'react';
import { ScrollTrigger } from './animations/gsapConfig';
import { BookingModal } from './components/BookingModal';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { getServiceBySlug } from './data/services';
import { PRIVACY_POLICY_CONTENT, SITE_CONFIG, TERMS_CONTENT } from './data/siteData';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPage';
import { ServicePage } from './pages/ServicePage';
import { resolveBookingPrefill, type BookingPrefill } from './utils/booking';
import { normalizePathname, parseRoute } from './utils/navigation';

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    normalizePathname(window.location.pathname)
  );
  const [pendingAnchor, setPendingAnchor] = useState<string | null>(() =>
    window.location.hash ? window.location.hash.slice(1) : null
  );
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill>({});

  // Sync browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePathname(window.location.pathname));
      setPendingAnchor(window.location.hash ? window.location.hash.slice(1) : null);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Scroll to hash anchor or top of page whenever route or anchor changes
  useEffect(() => {
    if (pendingAnchor) {
      let attempts = 0;
      const tryScroll = () => {
        const el = document.getElementById(pendingAnchor);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          setPendingAnchor(null);
          ScrollTrigger.refresh();
          return;
        }
        attempts += 1;
        if (attempts < 15) {
          window.requestAnimationFrame(tryScroll);
        } else {
          setPendingAnchor(null);
        }
      };
      const raf = window.requestAnimationFrame(tryScroll);
      return () => window.cancelAnimationFrame(raf);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
    const raf = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(raf);
  }, [pathname, pendingAnchor]);

  const navigate = useCallback(
    (href: string) => {
      const [rawPath, hashPart] = href.split('#');
      const targetPath = normalizePathname(rawPath || '/');
      const currentPath = normalizePathname(window.location.pathname);

      if (targetPath !== currentPath) {
        const fullUrl = hashPart ? `${targetPath}#${hashPart}` : targetPath;
        window.history.pushState({}, '', fullUrl);
        setPathname(targetPath);
        setPendingAnchor(hashPart || null);
      } else if (hashPart) {
        const el = document.getElementById(hashPart);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        window.history.replaceState({}, '', `${targetPath}#${hashPart}`);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  const openBooking = useCallback((prefill?: BookingPrefill) => {
    setBookingPrefill(resolveBookingPrefill(prefill ?? {}));
    setBookingOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setBookingOpen(false);
  }, []);

  const route = parseRoute(pathname);

  // Update document title to match active route cleanly
  useEffect(() => {
    if (route.kind === 'service') {
      const svc = getServiceBySlug(route.slug);
      document.title = `${svc.plainTitle} | Nova Dental`;
    } else if (route.kind === 'privacy-policy') {
      document.title = 'Privacy Policy | Nova Dental';
    } else if (route.kind === 'terms-and-conditions') {
      document.title = 'Terms & Conditions | Nova Dental';
    } else {
      document.title = 'Nova Dental | Your Smile, Our Commitment to Excellence';
    }
  }, [route]);

  return (
    <div className="page-wrapper">
      <Header onNavigate={navigate} onOpenBooking={openBooking} />

      <main className="main-wrapper">
        {route.kind === 'service' ? (
          <ServicePage
            key={route.slug}
            service={getServiceBySlug(route.slug)}
            onOpenBooking={openBooking}
          />
        ) : route.kind === 'privacy-policy' ? (
          <LegalPage content={PRIVACY_POLICY_CONTENT} />
        ) : route.kind === 'terms-and-conditions' ? (
          <LegalPage content={TERMS_CONTENT} />
        ) : (
          <HomePage onNavigate={navigate} onOpenBooking={openBooking} />
        )}
      </main>

      <Footer onNavigate={navigate} />

      <BookingModal
        isOpen={bookingOpen}
        prefill={bookingPrefill}
        whatsappNumber={SITE_CONFIG.whatsappNumber}
        onClose={closeBooking}
      />

      <FloatingWhatsAppButton whatsappNumber={SITE_CONFIG.whatsappNumber} />
    </div>
  );
}
