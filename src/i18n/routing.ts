import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

export const routing = defineRouting({
  locales: ['en', 'tr'],
  defaultLocale: 'tr',
  // Do not redirect visitors to /en based on browser language or a cookie.
  // Unprefixed URLs always serve Turkish, so Turkish ad and search visitors
  // with an English browser stay on the page they clicked. Visitors switch
  // language with the language switcher.
  localeDetection: false,
  localePrefix: {
    mode: 'as-needed',
    prefixes: {
      'en': '/en'
    }
  }
});

export const { Link, redirect, usePathname, useRouter } =
  createNavigation(routing);
