"use client";

import { useState } from 'react';
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { SITE_CONFIG } from '@/constants/site';
import { FOOTER_MENU } from '@/constants/menu';
import { FOOTER_EXTRA_SERVICES, SERVICE_CATEGORIES, SERVICES } from '@/constants/services';
import type { ServiceCategoryId } from '@/constants/services';
import { Mail, Phone, MapPin, ChevronDown } from 'lucide-react';
import { PHOSPHOR_ICONS } from '@/components/icons/phosphor-icon-map';

export function Footer() {
  const locale = useLocale() as 'tr' | 'en';
  const currentYear = new Date().getFullYear();
  const [expandedCategory, setExpandedCategory] = useState<ServiceCategoryId | null>(null);

  const toggleCategory = (categoryId: ServiceCategoryId) => {
    setExpandedCategory(expandedCategory === categoryId ? null : categoryId);
  };

  return (
    <footer className="border-t border-border bg-muted/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="space-y-4 lg:col-span-2">
            <h2 className="text-lg font-semibold text-foreground">
              {SITE_CONFIG.name[locale]}
            </h2>
            <p className="text-sm text-muted-foreground">
              {SITE_CONFIG.description[locale]}
            </p>
            <div className="space-y-2">
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {SITE_CONFIG.contact.email}
              </a>
              <a
                href={`tel:${SITE_CONFIG.contact.phone}`}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {SITE_CONFIG.contact.phone}
              </a>
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.address[locale]}</span>
              </div>
            </div>
          </div>

          {/* Services Links - Interactive Categories */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-foreground">
              {FOOTER_MENU.services.title[locale]}
            </h2>
            <div className="space-y-3">
              {Object.values(SERVICE_CATEGORIES).map((category) => {
                const Icon = PHOSPHOR_ICONS[category.icon] as React.ComponentType<{ size?: number; className?: string }>;
                const isExpanded = expandedCategory === category.id;
                const listId = `footer-services-${category.id}`;
                // Lists stay in the HTML (hidden with CSS when collapsed) so the
                // service links are visible to search engines on every page.
                const links = [
                  ...category.services.map((serviceSlug) => ({
                    href: `/${serviceSlug}`,
                    title: SERVICES[serviceSlug].title,
                  })),
                  ...FOOTER_EXTRA_SERVICES[category.id as ServiceCategoryId],
                ];

                return (
                  <div key={category.id} className="space-y-2">
                    <button
                      type="button"
                      onClick={() => toggleCategory(category.id as ServiceCategoryId)}
                      aria-expanded={isExpanded}
                      aria-controls={listId}
                      className="flex items-center justify-between w-full text-left group"
                    >
                      <div className="flex items-center gap-2">
                        {Icon && <Icon size={16} className="text-primary" />}
                        <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                          {category.title[locale]}
                        </span>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 text-muted-foreground transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>

                    <ul
                      id={listId}
                      className={`space-y-1.5 pl-6 border-l-2 border-primary/20${isExpanded ? '' : ' hidden'}`}
                    >
                      {links.map((link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            className="text-xs text-muted-foreground hover:text-primary transition-colors block"
                          >
                            {link.title[locale]}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Company Links */}
          <div className="space-y-4 lg:text-right">
            <h2 className="text-lg font-semibold text-foreground">
              {FOOTER_MENU.company.title[locale]}
            </h2>
            <ul className="space-y-2">
              {FOOTER_MENU.company.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {item.label[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-12 border-t border-border pt-8">
          <p className="text-xs text-muted-foreground leading-relaxed">
            {SITE_CONFIG.disclaimer[locale]}
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 border-t border-border pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-muted-foreground">
              © {currentYear} {SITE_CONFIG.name[locale]}.{' '}
              {locale === 'tr' ? 'Tüm hakları saklıdır.' : 'All rights reserved.'}
            </p>
            <div className="flex gap-4">
              <div className="flex gap-4 mr-4">
                {SITE_CONFIG.social.instagram && (
                  <a
                    href={SITE_CONFIG.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label="Instagram"
                  >
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>
                )}
                {SITE_CONFIG.social.youtube && (
                  <a
                    href={SITE_CONFIG.social.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label="YouTube"
                  >
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  </a>
                )}
              </div>
              <Link
                href="/gizlilik-politikasi"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {locale === 'tr' ? 'Gizlilik Politikası' : 'Privacy Policy'}
              </Link>
              <Link
                href="/kullanim-kosullari"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {locale === 'tr' ? 'Kullanım Koşulları' : 'Terms of Service'}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
