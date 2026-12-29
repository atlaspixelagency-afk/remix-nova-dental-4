import { isTreatmentSlug, type TreatmentSlug } from './booking';

export type AppRoute =
  | { kind: 'home' }
  | { kind: 'service'; slug: TreatmentSlug }
  | { kind: 'privacy-policy' }
  | { kind: 'terms-and-conditions' }
  | { kind: 'not-found'; path: string };

export function normalizePathname(pathname: string): string {
  const cleaned = pathname.split('?')[0].split('#')[0].replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

export function parseRoute(pathname: string): AppRoute {
  const path = normalizePathname(pathname);
  if (path === '/' || path === '/index.html') {
    return { kind: 'home' };
  }
  if (path === '/privacy-policy') {
    return { kind: 'privacy-policy' };
  }
  if (path === '/terms-and-conditions') {
    return { kind: 'terms-and-conditions' };
  }
  if (path.startsWith('/services/')) {
    const slug = path.slice('/services/'.length);
    if (isTreatmentSlug(slug)) {
      return { kind: 'service', slug };
    }
  }
  return { kind: 'not-found', path };
}

export function clampSlideIndex(index: number, total: number): number {
  if (total <= 0) return 0;
  return Math.max(0, Math.min(index, total - 1));
}

export function formatSlideCounter(index: number, total: number): string {
  if (total <= 0) return '00/00';
  const safeIndex = clampSlideIndex(index, total);
  const current = String(safeIndex + 1).padStart(2, '0');
  const max = String(total).padStart(2, '0');
  return `${current}/${max}`;
}
