import { ShieldCheck, RefreshCw } from 'lucide-react';

type EditorialTrustStripProps = {
  locale: 'tr' | 'en';
  lastModified?: string;
};

export function EditorialTrustStrip({ locale, lastModified }: EditorialTrustStripProps) {
  const isTr = locale === 'tr';
  const parsedDate = lastModified ? new Date(lastModified) : null;
  const isValidDate = parsedDate && !Number.isNaN(parsedDate.getTime());
  const formattedUpdated = isValidDate
    ? parsedDate.toLocaleDateString(isTr ? 'tr-TR' : 'en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null;

  return (
    <aside
      aria-label={isTr ? 'Akademik ve Metodolojik İnceleme' : 'Academic and Methodological Review'}
      className="container mx-auto px-4 pb-10"
    >
      <div className="max-w-4xl mx-auto rounded-xl border border-border/70 bg-muted/30 px-5 py-4 text-sm text-muted-foreground">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <span className="font-semibold text-foreground">
                {isTr
                  ? 'Akademik & Metodolojik İnceleme: '
                  : 'Academic & Methodological Review: '}
              </span>
              <span>
                {isTr
                  ? 'Kutup Akademi Araştırma ve Yöntem Kurulu (Doktora Düzeyi Uzman Ekip)'
                  : 'Kutup Akademi Research & Methodology Board (Doctoral Specialist Team)'}
              </span>
            </div>
          </div>
          {formattedUpdated && isValidDate && (
            <div className="flex items-center gap-1.5 text-xs sm:text-sm shrink-0">
              <RefreshCw className="h-3.5 w-3.5 text-primary/80" aria-hidden="true" />
              <span>{isTr ? 'Son güncelleme:' : 'Last updated:'}</span>
              <time dateTime={parsedDate.toISOString()} className="font-medium text-foreground">
                {formattedUpdated}
              </time>
            </div>
          )}
        </div>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground/90">
          {isTr
            ? 'Bu içerik güncel APA 7 raporlama standartları ve birincil hakemli literatür (Crossref doğrulamalı kaynakça) esas alınarak hazırlanmış ve yöntem ekibimiz tarafından gözden geçirilmiştir.'
            : 'This guide has been prepared and reviewed by our methodology board in alignment with APA 7 reporting standards and primary peer-reviewed literature (Crossref-verified references).'}
        </p>
      </div>
    </aside>
  );
}
