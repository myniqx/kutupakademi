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

/**
 * Defers GTM and GA4 script injection until first user interaction or browser idle
 * so third-party analytics never block initial hydration, TBT, or INP.
 */
export function DeferredAnalytics() {
  useEffect(() => {
    if (typeof window === 'undefined' || window.__kutupAnalyticsLoaded) {
      return;
    }

    let triggered = false;
    let fallbackTimer: number | undefined;
    let idleId: number | undefined;

    const loadAnalytics = () => {
      if (triggered || window.__kutupAnalyticsLoaded) return;
      triggered = true;
      window.__kutupAnalyticsLoaded = true;
      cleanup();

      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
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

      window.gtag = function gtag(...args: unknown[]) {
        window.dataLayer?.push(args);
      };
      window.gtag('js', new Date());
      window.gtag('config', GA4_ID);
    };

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

    const cleanup = () => {
      for (const evt of interactionEvents) {
        window.removeEventListener(evt, loadAnalytics);
      }
      if (fallbackTimer !== undefined) {
        window.clearTimeout(fallbackTimer);
      }
      if (idleId !== undefined && typeof idleWin.cancelIdleCallback === 'function') {
        idleWin.cancelIdleCallback(idleId);
      }
    };

    for (const evt of interactionEvents) {
      window.addEventListener(evt, loadAnalytics, { once: true, passive: true });
    }

    if (typeof idleWin.requestIdleCallback === 'function') {
      idleId = idleWin.requestIdleCallback(loadAnalytics, { timeout: 3500 });
    } else {
      fallbackTimer = window.setTimeout(loadAnalytics, 3500);
    }

    return cleanup;
  }, []);

  return null;
}
