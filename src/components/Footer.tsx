import { useState } from 'react';
import { BRAND_INFO, Language, UI_COPY } from '../data/wooderaData';

interface FooterProps {
  language: Language;
  onNavigate: (sectionId: string) => void;
}

export function Footer({ language, onNavigate }: FooterProps) {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="bg-[#FAF8F5] py-12 text-[#635C54]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-[#171411]/10 pb-8 md:flex-row md:items-center">
          <div className="space-y-3">
            {!logoError ? (
              <div className="inline-block overflow-hidden rounded-md bg-[#0F0D0B] px-3 py-1.5">
                <img
                  src={BRAND_INFO.logoImage}
                  alt="WOODERA furniture"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="h-10 w-auto object-contain"
                />
              </div>
            ) : (
              <span className="font-video-serif text-xl font-bold text-[#171411]" dir="ltr">
                WOODERA furniture
              </span>
            )}
            <p className="text-sm font-medium text-[#171411]">{UI_COPY.footer.tagline[language]}</p>
            <p className="text-xs text-[#635C54]">{BRAND_INFO.address[language]}</p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-medium">
            <button
              type="button"
              onClick={() => onNavigate('experience')}
              className="transition-colors hover:text-[#171411]"
            >
              {UI_COPY.nav.process[language]}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('craft')}
              className="transition-colors hover:text-[#171411]"
            >
              {UI_COPY.nav.craft[language]}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="transition-colors hover:text-[#171411]"
            >
              {UI_COPY.nav.work[language]}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('estimator')}
              className="transition-colors hover:text-[#171411]"
            >
              {UI_COPY.nav.estimate[language]}
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {UI_COPY.footer.rights[language]}
          </p>
          <div className="flex items-center gap-4 tabular-nums" dir="ltr">
            <a href={BRAND_INFO.phones[0].tel} className="hover:text-[#171411]">
              {BRAND_INFO.phones[0].display}
            </a>
            <span aria-hidden="true">|</span>
            <a href={BRAND_INFO.phones[1].tel} className="hover:text-[#171411]">
              {BRAND_INFO.phones[1].display}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
