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
    { id: 'craft', label: UI_COPY.nav.craft[language] },
    { id: 'featured-projects', label: language === 'en' ? 'Projects' : 'أعمالنا' },
    { id: 'pricing', label: language === 'en' ? 'Packages' : 'الباقات' },
  ];

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-4 sm:pt-5">
      <div className="pointer-events-auto flex w-full max-w-4xl items-center justify-between gap-4 rounded-full border border-[#171411]/10 bg-white/95 px-4 py-2 text-[#171411] shadow-[0_12px_36px_rgba(23,20,17,0.16)] backdrop-blur-md sm:px-5">
        {/* Brand Logo with Orange W Mark */}
        <a
          href="#experience"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('experience');
          }}
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D96B27]"
          aria-label="WOODERA furniture home"
        >
          {/* Orange W Logo */}
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#19221A] shadow-sm transition-transform duration-200 group-hover:scale-105">
            <svg
              width="18"
              height="14"
              viewBox="0 0 36 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M2 3L9.5 25H14.5L18 14L21.5 25H26.5L34 3H28L24 16.5L20 5.5H16L12 16.5L8 3H2Z"
                fill="#D96B27"
              />
            </svg>
          </span>

          <div className="flex flex-col leading-none" dir="ltr">
            <span className="font-video-serif text-lg font-bold tracking-wider text-[#171411] sm:text-xl">
              WOODERA
            </span>
            <span className="text-[8px] font-semibold tracking-[0.26em] text-[#635C54] uppercase">
              FURNITURE
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-5 text-xs font-medium text-[#635C54] md:flex">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.id);
              }}
              className="whitespace-nowrap transition-colors hover:text-[#171411] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D96B27]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={onToggleLanguage}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#171411]/15 bg-[#FAF8F5] px-3 text-xs font-semibold text-[#171411] whitespace-nowrap transition-colors hover:border-[#D96B27]/50"
            aria-label={language === 'en' ? 'التبديل إلى اللغة العربية' : 'Switch to English'}
          >
            <Globe className="h-3.5 w-3.5 text-[#D96B27]" />
            <span>{language === 'en' ? 'AR' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('estimator')}
            className="inline-flex h-9 items-center justify-center rounded-full bg-[#19221A] px-5 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#2D3A2E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B27]"
          >
            {UI_COPY.nav.cta[language]}
          </button>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleLanguage}
            className="inline-flex h-9 items-center gap-1 rounded-full border border-[#171411]/15 bg-[#FAF8F5] px-2.5 text-xs font-semibold text-[#171411]"
            aria-label={language === 'en' ? 'التبديل إلى اللغة العربية' : 'Switch to English'}
          >
            <Globe className="h-3.5 w-3.5 text-[#D96B27]" />
            <span>{language === 'en' ? 'AR' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#19221A] text-white"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="pointer-events-auto absolute inset-x-4 top-20 rounded-2xl border border-[#171411]/10 bg-white/95 p-4 shadow-xl backdrop-blur-md md:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#171411] hover:bg-[#FAF8F5]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => handleLinkClick('estimator')}
              className="mt-2 inline-flex h-11 items-center justify-center rounded-full bg-[#19221A] px-5 text-sm font-semibold text-white"
            >
              {UI_COPY.nav.cta[language]}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
