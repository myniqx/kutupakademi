import Image from 'next/image';
import { ComponentProps } from 'react';

interface MDXImageProps extends Omit<ComponentProps<'img'>, 'src' | 'alt'> {
  src?: string;
  alt?: string;
  slug: string;
}

export function MDXImage({ src, alt = '', slug }: MDXImageProps) {
  if (!src) {
    return null;
  }

  if (src.startsWith('http')) {
    return (
      <Image
        src={src}
        alt={alt}
        width={1200}
        height={675}
        className="rounded-lg w-full h-auto"
      />
    );
  }

  const imageName = src.replace(/^\.\//, '');

  const imageUrl = src.startsWith('/')
    ? src
    : `/blogs/${slug}/${imageName}`;

  const isScaleInfographic =
  slug === 'spss-ile-olcek-gelistirme-ve-uyarlama-hizmeti' &&
  (
    imageUrl === `/blogs/${slug}/olcek-gelistirme-asamalari.webp` ||
    imageUrl === `/blogs/${slug}/olcek-uyarlama-asamalari.webp` ||
    imageUrl === `/blogs/${slug}/scale-development-stages-en.webp` ||
    imageUrl === `/blogs/${slug}/scale-adaptation-stages-en.webp` ||
    imageUrl === `/blogs/${slug}/olcek-gelistirme-asamalari.png` ||
    imageUrl === `/blogs/${slug}/olcek-uyarlama-asamalari.png` ||
    imageUrl === `/blogs/${slug}/scale-development-stages-en.png` ||
    imageUrl === `/blogs/${slug}/scale-adaptation-stages-en.png`
  );

  const guideInfographics: Record<string, string> = {
    '/blogs/cronbach-alfa/cronbach-alfa-degerlendirme-kriterleri.webp': 'min(65vh, 560px)',
    '/blogs/cronbach-alfa/cronbachs-alpha-evaluation-criteria-en.webp': 'min(65vh, 560px)',
    '/blogs/acimlayici-faktor-analizi/faktor-dondurme-turleri.webp': 'min(80vh, 640px)',
    '/blogs/acimlayici-faktor-analizi/factor-rotation-types-en.webp': 'min(80vh, 640px)',
    '/blogs/spss-process-makro-odev/spss-process-makro-kurulum-menusu.webp': 'min(65vh, 560px)',
    '/blogs/spss-process-makro-odev/spss-process-makro-modelleri-yol-diyagrami.webp': 'min(65vh, 560px)',
    '/blogs/spss-process-makro-odev/spss-process-model-4-aracilik-analizi-ekrani.webp': 'min(65vh, 560px)',
    '/blogs/spss-process-makro-odev/spss-process-model-1-duzenleyici-degisken-ekrani.webp': 'min(65vh, 560px)',
    '/blogs/spss-process-makro-odev/spss-process-model-4-cikti-yorumlama-tablosu.webp': 'min(65vh, 560px)',
    '/blogs/yapisal-esitlik-modellemesi-analizi/yapisal-esitlik-modellemesi-olcum-ve-yapisal-model.webp': 'min(65vh, 560px)',
    '/blogs/yapisal-esitlik-modellemesi-analizi/yapisal-esitlik-modellemesi-uyum-indeksleri-yorumlama.webp': 'min(65vh, 560px)',
    '/blogs/dogrulayici-faktor-analizi/dogrulayici-faktor-analizi-afa-dfa-karsilastirma.webp': 'min(65vh, 560px)',
    '/blogs/dogrulayici-faktor-analizi/amos-dogrulayici-faktor-analizi-adim-1-veri-baglama.webp': 'min(65vh, 560px)',
    '/blogs/dogrulayici-faktor-analizi/amos-dogrulayici-faktor-analizi-adim-2-olcum-modeli-cizme.webp': 'min(65vh, 560px)',
    '/blogs/dogrulayici-faktor-analizi/amos-dogrulayici-faktor-analizi-adim-3-degisken-eslestirme.webp': 'min(65vh, 560px)',
    '/blogs/dogrulayici-faktor-analizi/amos-dogrulayici-faktor-analizi-adim-4-olcek-sabitleme-kovaryans.webp': 'min(65vh, 560px)',
    '/blogs/dogrulayici-faktor-analizi/amos-dogrulayici-faktor-analizi-adim-5-analysis-properties.webp': 'min(65vh, 560px)',
    '/blogs/dogrulayici-faktor-analizi/amos-dogrulayici-faktor-analizi-adim-6-modeli-calistirma-cikti.webp': 'min(65vh, 560px)',
    '/blogs/dogrulayici-faktor-analizi/dogrulayici-faktor-analizi-yol-diyagrami-uyum-indeksleri.webp': 'min(65vh, 560px)',
    '/blogs/dogrulayici-faktor-analizi/dogrulayici-faktor-analizi-modifikasyon-indeksleri-kurallari.webp': 'min(65vh, 560px)',
    '/blogs/dogrulayici-faktor-analizi/dogrulayici-faktor-analizi-ornek-senaryo-model-fit-cikti.webp': 'min(65vh, 560px)',
    '/blogs/vosviewer-ile-bibliyometrik-analiz-yaptirma/image-3.webp': 'min(65vh, 560px)',
    '/blogs/vosviewer-ile-bibliyometrik-analiz-yaptirma/image-5.webp': 'min(65vh, 560px)',
    '/blogs/maxqda-ile-tematik-analiz-hizmeti/image-1.webp': 'min(65vh, 560px)',
    '/blogs/maxqda-ile-tematik-analiz-hizmeti/image-2.webp': 'min(65vh, 560px)',
    '/blogs/g-power-ile-orneklem-buyuklugu-hesaplama-analizi/image-1.webp': 'min(65vh, 560px)',
    '/blogs/g-power-ile-orneklem-buyuklugu-hesaplama-analizi/image-2.webp': 'min(65vh, 560px)',
    '/blogs/meta-analiz-yaptirma/image-1.webp': 'min(65vh, 560px)',
    '/blogs/meta-analiz-yaptirma/image-2.webp': 'min(65vh, 560px)',
    '/blogs/meta-analiz-yaptirma/image-3.webp': 'min(65vh, 560px)',
    '/blogs/aracilik-etkisi-analizi-yaptirma/aracilik-etkisi-analizi-model-4-yol-diyagrami.webp': 'min(65vh, 560px)',
    '/blogs/aracilik-etkisi-analizi-yaptirma/mediation-analysis-model-4-path-diagram-en.webp': 'min(65vh, 560px)',
    '/blogs/aracilik-etkisi-analizi-yaptirma/spss-process-makro-aracilik-duzenleyicili-modeller.webp': 'min(65vh, 560px)',
    '/blogs/duzenleyici-degisken-analizi/duzenleyici-degisken-analizi-model-1-etkilesim-diyagrami.webp': 'min(65vh, 560px)',
    '/blogs/duzenleyici-degisken-analizi/moderation-analysis-model-1-interaction-diagram-en.webp': 'min(65vh, 560px)',
    '/blogs/duzenleyici-degisken-analizi/spss-process-model-1-options-merkezleme-ekrani.webp': 'min(65vh, 560px)',
  };
  const guideMaxHeight = guideInfographics[imageUrl];

  if (isScaleInfographic || guideMaxHeight) {
    return (
      <span className="block my-8">
        <a
          href={imageUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={
            `${alt} — ${
              slug && alt
                ? 'Görseli yeni sekmede aç / Open image in a new tab'
                : 'Open image in a new tab'
            }`
          }
          className="block rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <Image
            src={imageUrl}
            alt={alt}
            width={1448}
            height={1086}
            className="rounded-lg"
            style={{
              display: 'block',
              width: 'auto',
              height: 'auto',
              maxWidth: '100%',
              maxHeight: guideMaxHeight || 'min(65vh, 560px)',
              marginInline: 'auto',
              objectFit: 'contain',
            }}
            sizes="(max-width: 640px) 100vw, 750px"
            unoptimized
          />
        </a>
      </span>
    );
  }

  return (
    <span className="block my-8">
      <Image
        src={imageUrl}
        alt={alt}
        width={1200}
        height={675}
        className="rounded-lg w-full h-auto"
        unoptimized
      />
    </span>
  );
}
