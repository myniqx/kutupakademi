import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { cn } from '@/lib/utils';
import { HOMEPAGE } from '@/constants/homepage';

interface TechnologyPartnersProps {
  className?: string;
}

/**
 * Server Component using pure GPU-composited CSS marquee instead of framer-motion,
 * eliminating main-thread JS animation and hydration overhead on the homepage.
 */
export async function TechnologyPartners({ className }: TechnologyPartnersProps) {
  const t = await getTranslations('home.partners');
  const duplicatedPartners = [...HOMEPAGE.partners.list, ...HOMEPAGE.partners.list];

  return (
    <section className={cn('min-h-screen flex items-center py-16 md:py-24', className)}>
      <div className="container mx-auto px-4 w-full">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('title')}</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        <div className="relative overflow-hidden py-2">
          <div className="flex gap-8 md:gap-12 w-max animate-partner-marquee hover:[animation-play-state:paused]">
            {duplicatedPartners.map((partner, index) => {
              const isDuplicate = index >= HOMEPAGE.partners.list.length;
              return (
              <div
                key={`${partner.name}-${index}`}
                aria-hidden={isDuplicate ? true : undefined}
                className="shrink-0 w-48 md:w-52 aspect-3/2 transition-transform duration-300 ease-out hover:scale-110"
              >
                <div
                  className={cn(
                    'relative w-full h-full rounded-lg border border-border/50',
                    'bg-white dark:bg-black dark:border-white/10 p-6 backdrop-blur-sm',
                    'transition-all duration-300 grayscale opacity-70 hover:grayscale-0 hover:opacity-100'
                  )}
                >
                  <Image
                    src={partner.logo}
                    alt={isDuplicate ? '' : partner.name}
                    fill
                    className="object-contain p-2 dark:invert"
                    sizes="160px"
                  />
                </div>
              </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
