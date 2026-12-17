import { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { Language, UI_COPY } from '../data/wooderaData';

interface NavbarProps {
  language: Language;
  onToggleLanguage: () => void;
  onNavigate: (sectionId: string) => void;
}

export function Navbar({ language, onToggleLanguage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { id: 'experience', label: UI_COPY.nav.process[language] },
    { id: 'craft', label: UI_COPY.nav.craft[language] },
    { id: 'gallery', label: UI_COPY.nav.work[language] },
    { id: 'estimator', label: UI_COPY.nav.estimate[language] },
  ];

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <div className="sticky top-0 z-40 w-full">
      {/* Slim Top Announcement & Language Bar */}
      <div className="h-8 w-full bg-[#171411] text-[#FAF8F5]">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 text-[11px] font-medium sm:px-6 lg:px-8">
          <span className="truncate text-[#E5DDD2]">{UI_COPY.topStrip[language]}</span>

          <button
            type="button"
            onClick={onToggleLanguage}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-[#FAF8F5] transition-colors hover:text-[#D96B27] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B27]"
            aria-label={language === 'en' ? 'التبديل إلى اللغة العربية' : 'Switch to English'}
          >
            <Globe className="h-3.5 w-3.5 text-[#D96B27]" />
            <span>{language === 'en' ? 'العربية' : 'English'}</span>
          </button>
        </div>
      </div>

      {/* Main White 3-Zone Header */}
      <header className="h-16 w-full border-b border-[#171411]/10 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#experience"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('experience');
            }}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D3A2E]"
            aria-label="WOODERA furniture home"
          >
            <svg
              width="26"
              height="20"
              viewBox="0 0 36 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="shrink-0"
            >
              <path
                d="M2 3L9.5 25H14.5L18 14L21.5 25H26.5L34 3H28L24 16.5L20 5.5H16L12 16.5L8 3H2Z"
                fill="#D96B27"
              />
            </svg>
            <span
              className="font-video-serif text-xl font-bold tracking-wide text-[#171411]"
              dir="ltr"
            >
              WOODERA
            </span>
          </a>

          {/* Zone 2: Concise Single-Line Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#635C54]">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#171411] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-center after:scale-x-0 after:bg-[#D96B27] after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D3A2E]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Olive CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('estimator')}
              className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#2D3A2E] px-5 py-2 text-xs font-semibold tracking-wide text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#222D23] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B27]"
            >
              {UI_COPY.nav.cta[language]}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#171411]/15 text-[#171411] transition-colors hover:bg-[#FAF8F5] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D3A2E]"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div className="border-b border-[#171411]/10 bg-white px-4 py-4 md:hidden">
            <nav className="flex flex-col gap-1.5">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-semibold text-[#171411] transition-colors hover:bg-[#FAF8F5]"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => handleLinkClick('estimator')}
                className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#2D3A2E] px-4 py-2.5 text-sm font-semibold text-white"
              >
                {UI_COPY.nav.cta[language]}
              </button>
            </nav>
          </div>
        )}
      </header>
    </div>
  );
}
