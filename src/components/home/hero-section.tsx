'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { Link } from '@/i18n/routing';
import { cn } from '@/lib/utils';
import { GlowButton } from '@/components/ui/glow-button';
import { ArrowRight, ChatCircle, WhatsappLogo } from '@phosphor-icons/react';
import { useTranslations } from 'next-intl';

const SnakeParticlesEffect = dynamic(
  () => import('@/components/effects/snake-particles').then((m) => m.SnakeParticlesEffect),
  { ssr: false }
);

interface HeroSectionProps {
  title: string;
  subtitle: string;
  description?: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
  className?: string;
}

export function HeroSection({
  title,
  subtitle,
  description,
  primaryCta,
  secondaryCta,
  className,
}: HeroSectionProps) {
  const t = useTranslations('home.hero');
  const [showParticles, setShowParticles] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isDesktop || prefersReduced) return;

    const timer = window.setTimeout(() => setShowParticles(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section className={cn('relative min-h-screen flex items-center py-20 md:py-32 overflow-hidden z-10', className)}>
      {/* Deferred decorative particles effect (desktop only, post-LCP) */}
      {showParticles && <SnakeParticlesEffect />}

      <div className="container mx-auto px-4 w-full pt-16 relative z-50">
        <div className="max-w-4xl lg:max-w-none lg:w-1/2 space-y-8">
          {/* Main title with gradient */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-center lg:text-left">
            <span className="bg-linear-to-r from-foreground via-foreground/90 to-foreground/80 bg-clip-text text-transparent">
              {title}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl leading-relaxed text-center lg:text-left">
            {subtitle}
          </p>

          {/* Optional description */}
          {description && (
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl text-center lg:text-left">
              {description}
            </p>
          )}

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center lg:items-start lg:justify-start justify-center gap-4 pt-4">
            <GlowButton
              size="lg"
              asChild
            >
              <Link href={primaryCta.href} className="group">
                <ChatCircle size={20} className="mr-2" weight="duotone" />
                {primaryCta.label}
                <ArrowRight
                  size={20}
                  className="ml-2 transition-transform group-hover:translate-x-1"
                  weight="bold"
                />
              </Link>
            </GlowButton>

            {secondaryCta && (
              <GlowButton
                mode="both"
                size="lg"
                asChild
                glowColor="21, 128, 61"
                className="bg-[#15803d] hover:bg-[#166534] text-white border-none"
              >
                <a
                  href={secondaryCta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                >
                  <WhatsappLogo size={20} className="mr-2" weight="duotone" aria-hidden="true" />
                  {secondaryCta.label}
                </a>
              </GlowButton>
            )}
          </div>

          {/* Trust badges or additional info */}
          <div className="pt-8 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span>{t('badges.fastDelivery')}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              <span>{t('badges.expertTeam')}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
              <span>{t('badges.support247')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
