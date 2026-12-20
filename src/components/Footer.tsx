import { useState } from 'react';
import { BRAND_INFO, Language, UI_COPY } from '../data/wooderaData';

interface FooterProps {
  language: Language;
  onNavigate: (sectionId: string) => void;
}

export function Footer({ language, onNavigate }: FooterProps) {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="overflow-hidden bg-[#19221A] pt-16 pb-6 text-[#E5DDD2]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            {!logoError ? (
              <div className="inline-flex items-center gap-3 rounded-xl bg-black/30 px-3.5 py-2">
                <img
                  src={BRAND_INFO.logoImage}
                  alt="WOODERA furniture"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="h-9 w-auto object-contain"
                />
              </div>
            ) : (
              <span className="font-video-serif text-2xl font-bold text-white" dir="ltr">
                WOODERA furniture
              </span>
            )}
            <p className="max-w-sm text-sm leading-relaxed text-[#E5DDD2]/80">
              {UI_COPY.footer.tagline[language]}
            </p>
            <p className="text-xs text-[#E5DDD2]/65">{BRAND_INFO.address[language]}</p>
          </div>

          <div className="space-y-3 md:col-span-4">
            <h4 className="text-xs font-bold tracking-[0.2em] text-white uppercase">
              {language === 'en' ? 'Navigation' : 'التنقل'}
            </h4>
            <div className="flex flex-col items-start gap-2.5 text-sm text-[#E5DDD2]/80">
              <button
                type="button"
                onClick={() => onNavigate('experience')}
                className="transition-colors hover:text-white"
              >
                {language === 'en' ? 'Interactive Feed' : 'الفيد التفاعلي'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('featured-projects')}
                className="transition-colors hover:text-white"
              >
                {language === 'en' ? 'Featured Projects' : 'أبرز المشاريع'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('pricing')}
                className="transition-colors hover:text-white"
              >
                {language === 'en' ? 'Pricing Packages' : 'الباقات والأسعار'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('estimator')}
                className="transition-colors hover:text-white"
              >
                {UI_COPY.nav.estimate[language]}
              </button>
            </div>
          </div>

          <div className="space-y-3 md:col-span-3">
            <h4 className="text-xs font-bold tracking-[0.2em] text-white uppercase">
              {language === 'en' ? 'Showroom' : 'المعرض'}
            </h4>
            <div className="flex flex-col gap-2 text-sm text-[#E5DDD2]/80 tabular-nums" dir="ltr">
              <a href={BRAND_INFO.phones[0].tel} className="hover:text-white">
                {BRAND_INFO.phones[0].display}
              </a>
              <a href={BRAND_INFO.phones[1].tel} className="hover:text-white">
                {BRAND_INFO.phones[1].display}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-[#E5DDD2]/60 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {UI_COPY.footer.rights[language]}
          </p>
          <span>Mokattam · Cairo</span>
        </div>

        {/* Oversized Editorial Wordmark */}
        <div
          className="mt-8 select-none text-center font-video-serif text-[16vw] font-bold leading-[0.82] tracking-[0.06em] text-white/95 lg:text-[185px]"
          dir="ltr"
          aria-hidden="true"
        >
          WOODERA
        </div>
      </div>
    </footer>
  );
}
