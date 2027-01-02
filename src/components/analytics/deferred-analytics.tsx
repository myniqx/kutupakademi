'use client';

import { useEffect } from 'react';

const GTM_ID = 'GTM-W7TS48WD';
const GA4_ID = 'G-ZLCFFD6H9R';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __kutupAnalyticsLoaded?: boolean;
  }
}

function ensureGtagQueue() {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag() {
      // gtag.js requires the native Arguments object (not a plain Array) in dataLayer.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
  }
}

export function trackAnalyticsEvent(
  eventName: string,
  params: Record<string, string | number | boolean | undefined> = {}
) {
  if (typeof window === 'undefined') return;
  ensureGtagQueue();
  const cleanParams: Record<string, string | number | boolean> = {};
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined) cleanParams[k] = v;
  }
  window.dataLayer?.push({
    event: eventName,
    ...cleanParams,
  });
  window.gtag?.('event', eventName, {
    ...cleanParams,
    transport_type: 'beacon',
  });
}

/**
 * Defers GTM and GA4 script injection until first user interaction or browser idle
 * so third-party analytics never block initial hydration, TBT, or INP.
 * Also binds a lightweight passive click delegator for core conversion events
 * (whatsapp_click, phone_click, pdf_download, quote_cta_click).
 */
export function DeferredAnalytics() {
  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    ensureGtagQueue();

    let triggered = false;
    let fallbackTimer: number | undefined;
    let idleId: number | undefined;

    const interactionEvents: Array<keyof WindowEventMap> = [
      'pointerdown',
      'keydown',
      'scroll',
      'touchstart',
      'mousemove',
    ];

    const idleWin = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    function cleanupLoadListeners() {
      for (const evt of interactionEvents) {
        window.removeEventListener(evt, loadAnalytics);
      }
      if (fallbackTimer !== undefined) {
        window.clearTimeout(fallbackTimer);
      }
      if (idleId !== undefined && typeof idleWin.cancelIdleCallback === 'function') {
        idleWin.cancelIdleCallback(idleId);
      }
    }

    function loadAnalytics() {
      if (triggered || window.__kutupAnalyticsLoaded) return;
      triggered = true;
      window.__kutupAnalyticsLoaded = true;
      cleanupLoadListeners();

      ensureGtagQueue();
      window.dataLayer?.push({
        'gtm.start': Date.now(),
        event: 'gtm.js',
      });

      const gtmScript = document.createElement('script');
      gtmScript.async = true;
      gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
      document.head.appendChild(gtmScript);

      const gtagScript = document.createElement('script');
      gtagScript.async = true;
      gtagScript.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
      document.head.appendChild(gtagScript);

      window.gtag?.('js', new Date());
      window.gtag?.('config', GA4_ID, {
        transport_type: 'beacon',
      });
    }

    const handleDelegatedClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute('href') || '';
      const pagePath = window.location.pathname;
      const locale = pagePath.startsWith('/en') ? 'en' : 'tr';

      if (/wa\.me|whatsapp\.com/i.test(href)) {
        loadAnalytics();
        trackAnalyticsEvent('whatsapp_click', {
          page_path: pagePath,
          link_url: href,
          locale,
        });
      } else if (/^tel:/i.test(href)) {
        loadAnalytics();
        trackAnalyticsEvent('phone_click', {
          page_path: pagePath,
          link_url: href,
          locale,
        });
      } else if (/\.pdf(?:[?#].*)?$/i.test(href)) {
        loadAnalytics();
        const fileName = href.split('/').pop()?.split(/[?#]/)[0] || href;
        trackAnalyticsEvent('pdf_download', {
          page_path: pagePath,
          file_name: fileName,
          link_url: href,
          locale,
        });
      } else if (/^(\/en)?\/fiyat-talebi\/?([?#].*)?$/i.test(href)) {
        loadAnalytics();
        trackAnalyticsEvent('quote_cta_click', {
          source_page_path: pagePath,
          link_url: href,
          locale,
        });
      }
    };

    document.addEventListener('click', handleDelegatedClick, { passive: true });

    if (window.__kutupAnalyticsLoaded) {
      return () => {
        document.removeEventListener('click', handleDelegatedClick);
      };
    }

    for (const evt of interactionEvents) {
      window.addEventListener(evt, loadAnalytics, { once: true, passive: true });
    }

    if (typeof idleWin.requestIdleCallback === 'function') {
      idleId = idleWin.requestIdleCallback(loadAnalytics, { timeout: 3500 });
    } else {
      fallbackTimer = window.setTimeout(loadAnalytics, 3500);
    }

    return () => {
      cleanupLoadListeners();
      document.removeEventListener('click', handleDelegatedClick);
    };
  }, []);

  return null;
}
