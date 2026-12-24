'use client';

const PAGE_PATH = '/jasa-maklon-hampers-ramadan/';

type DataLayerWindow = Window & {
  dataLayer?: Array<Record<string, unknown>>;
  gtag?: (command: string, action: string, params?: Record<string, unknown>) => void;
};

/**
 * Push event ke GTM dataLayer dan GA4 gtag yang sudah diinisialisasi di TrackingScripts.tsx.
 */
export function trackHampersEvent(
  eventName: string,
  extra: Record<string, unknown> = {},
) {
  if (typeof window === 'undefined') return;
  const win = window as DataLayerWindow;

  try {
    win.dataLayer = win.dataLayer || [];
    win.dataLayer.push({
      event: eventName,
      page_path: PAGE_PATH,
      ...extra,
    });
  } catch {
    // Abaikan error storage/GTM agar CTA tetap berjalan.
  }

  try {
    if (typeof win.gtag === 'function') {
      win.gtag('event', eventName, {
        event_category: 'hampers_ramadan',
        page_path: PAGE_PATH,
        ...extra,
      });
    }
  } catch {
    // Abaikan error gtag agar CTA tetap berjalan.
  }
}
