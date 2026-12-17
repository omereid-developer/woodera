import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, MessageCircle, X } from 'lucide-react';
import {
  BRAND_INFO,
  GALLERY_CATEGORIES,
  KITCHEN_DESIGNS,
  KitchenCategoryId,
  KitchenDesignItem,
  Language,
  UI_COPY,
  buildWhatsAppUrl,
} from '../data/wooderaData';

interface GallerySectionProps {
  language: Language;
  onSelectStyleForEstimate: (styleId: string) => void;
}

export function GallerySection({
  language,
  onSelectStyleForEstimate,
}: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<KitchenCategoryId>('all');
  const [lightboxItem, setLightboxItem] = useState<KitchenDesignItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredDesigns =
    activeCategory === 'all'
      ? KITCHEN_DESIGNS
      : KITCHEN_DESIGNS.filter((item) => item.category === activeCategory);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  useEffect(() => {
    if (!lightboxItem) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxItem(null);
        return;
      }

      const currentIndex = filteredDesigns.findIndex((item) => item.id === lightboxItem.id);
      if (currentIndex === -1) return;

      const goNext = () => {
        const nextIdx = (currentIndex + 1) % filteredDesigns.length;
        setLightboxItem(filteredDesigns[nextIdx]);
      };
      const goPrev = () => {
        const prevIdx = (currentIndex - 1 + filteredDesigns.length) % filteredDesigns.length;
        setLightboxItem(filteredDesigns[prevIdx]);
      };

      if (event.key === 'ArrowRight') {
        if (language === 'ar') goPrev();
        else goNext();
      } else if (event.key === 'ArrowLeft') {
        if (language === 'ar') goNext();
        else goPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxItem, filteredDesigns, language]);

  const navigateLightbox = (direction: 'next' | 'prev') => {
    if (!lightboxItem || filteredDesigns.length === 0) return;
    const currentIndex = filteredDesigns.findIndex((item) => item.id === lightboxItem.id);
    if (currentIndex === -1) return;

    const nextIndex =
      direction === 'next'
        ? (currentIndex + 1) % filteredDesigns.length
        : (currentIndex - 1 + filteredDesigns.length) % filteredDesigns.length;
    setLightboxItem(filteredDesigns[nextIndex]);
  };

  return (
    <section
      id="gallery"
      className="border-b border-[#171411]/10 bg-[#FAF8F5] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#171411]/10 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-semibold tracking-widest text-[#2D3A2E] uppercase">
              {UI_COPY.gallery.kicker[language]}
            </p>
            <h2
              className="font-editorial text-3xl font-semibold text-[#171411] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              {UI_COPY.gallery.headline[language]}
            </h2>
            <p className="text-sm leading-relaxed text-[#635C54] sm:text-base">
              {UI_COPY.gallery.lead[language]}
            </p>
          </div>

          {/* Segmented Category Filter Tabs */}
          <div
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#171411]/10 bg-white p-1"
            role="tablist"
            aria-label={language === 'en' ? 'Filter kitchen finishes' : 'تصفية تصميمات المطابخ'}
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category.id)}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D3A2E] ${
                    isSelected
                      ? 'bg-[#2D3A2E] text-white'
                      : 'text-[#635C54] hover:bg-[#FAF8F5] hover:text-[#171411]'
                  }`}
                >
                  {category.label[language]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Light Editorial Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {filteredDesigns.map((design) => {
            const isFailed = Boolean(failedImages[design.id]);
            return (
              <article
                key={design.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#171411]/10 bg-white transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#2D3A2E]/35"
              >
                <button
                  type="button"
                  onClick={() => setLightboxItem(design)}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#FAF8F5] text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D3A2E]"
                  aria-label={`${UI_COPY.gallery.viewFull[language]}: ${design.title[language]}`}
                >
                  {!isFailed ? (
                    <img
                      src={design.image}
                      alt={design.title[language]}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(design.id)}
                      className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${
                        design.isOfferBanner ? 'bg-[#11100E] object-contain' : 'object-cover'
                      }`}
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-[#FAF8F5] p-6 text-center">
                      <span className="font-video-serif text-lg font-bold text-[#171411]">
                        WOODERA furniture
                      </span>
                      <span className="mt-1 text-xs text-[#635C54]">
                        {design.title[language]}
                      </span>
                    </div>
                  )}

                  <span className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#171411]/15 bg-white/90 text-[#171411] backdrop-blur-sm transition-colors group-hover:bg-[#2D3A2E] group-hover:text-white">
                    <Expand className="h-4 w-4" />
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#635C54]">
                      <span className="font-semibold text-[#2D3A2E]">
                        {design.categoryLabel[language]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{design.layoutTag[language]}</span>
                    </div>

                    <h3 className="font-editorial mt-2 text-xl font-semibold text-[#171411]">
                      {design.title[language]}
                    </h3>

                    <p className="mt-1.5 text-sm leading-relaxed text-[#635C54]">
                      {design.description[language]}
                    </p>

                    <p className="mt-3 text-xs text-[#635C54]">
                      {design.materials[language].join(' · ')}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#171411]/10 pt-4">
                    <button
                      type="button"
                      onClick={() => setLightboxItem(design)}
                      className="text-xs font-semibold text-[#171411] underline-offset-4 hover:text-[#D96B27] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D3A2E]"
                    >
                      {UI_COPY.gallery.viewFull[language]}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        onSelectStyleForEstimate(
                          design.isOfferBanner ? 'warm-travertine-island' : design.id
                        );
                      }}
                      className="inline-flex min-h-[38px] items-center justify-center rounded-md border border-[#2D3A2E]/30 px-3.5 py-1.5 text-xs font-semibold text-[#2D3A2E] whitespace-nowrap shrink-0 transition-colors hover:bg-[#2D3A2E] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D3A2E]"
                    >
                      {UI_COPY.gallery.estimateStyle[language]}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Light Editorial Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171411]/75 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#171411]/15 bg-white shadow-2xl lg:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              className="absolute top-3 right-3 z-20 inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#171411]/15 bg-white/95 text-[#171411] transition-colors hover:bg-[#2D3A2E] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D3A2E]"
              aria-label={language === 'en' ? 'Close preview' : 'إغلاق المعاينة'}
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative flex min-h-[260px] flex-1 items-center justify-center bg-[#FAF8F5] lg:min-h-[520px]">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title[language]}
                referrerPolicy="no-referrer"
                className="max-h-[56vh] w-full object-contain lg:max-h-[86vh]"
              />

              {filteredDesigns.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => navigateLightbox('prev')}
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#171411]/15 bg-white/90 text-[#171411] transition-colors hover:bg-[#2D3A2E] hover:text-white"
                    aria-label={language === 'en' ? 'Previous design' : 'التصميم السابق'}
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateLightbox('next')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#171411]/15 bg-white/90 text-[#171411] transition-colors hover:bg-[#2D3A2E] hover:text-white"
                    aria-label={language === 'en' ? 'Next design' : 'التصميم التالي'}
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex w-full flex-col justify-between border-t border-[#171411]/10 bg-white p-5 sm:p-6 lg:w-[360px] lg:border-t-0 lg:border-s">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs text-[#635C54]">
                  <span className="font-semibold text-[#2D3A2E]">
                    {lightboxItem.categoryLabel[language]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{lightboxItem.layoutTag[language]}</span>
                </div>

                <h3 id="lightbox-title" className="font-editorial text-2xl font-semibold text-[#171411]">
                  {lightboxItem.title[language]}
                </h3>

                <p className="text-sm leading-relaxed text-[#635C54]">
                  {lightboxItem.description[language]}
                </p>

                <div className="border-t border-[#171411]/10 pt-4">
                  <p className="text-xs font-semibold text-[#635C54]">
                    {UI_COPY.gallery.materialsLabel[language]}
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-[#171411]">
                    {lightboxItem.materials[language].map((mat) => (
                      <li key={mat} className="flex items-center gap-2">
                        <span className="text-[#D96B27]" aria-hidden="true">
                          —
                        </span>
                        <span>{mat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5 border-t border-[#171411]/10 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    const targetId = lightboxItem.isOfferBanner
                      ? 'warm-travertine-island'
                      : lightboxItem.id;
                    setLightboxItem(null);
                    onSelectStyleForEstimate(targetId);
                  }}
                  className="flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#2D3A2E] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#222D23]"
                >
                  {UI_COPY.gallery.estimateStyle[language]}
                </button>

                <a
                  href={buildWhatsAppUrl({
                    whatsappNumber: BRAND_INFO.phones[0].whatsappNumber,
                    language,
                    projectType: 'kitchen',
                    styleTitle: lightboxItem.title[language],
                    layoutLabel: lightboxItem.layoutTag[language],
                    meters: 6,
                    estimatedPrice: 6 * BRAND_INFO.startingPricePerMeter,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-[#171411]/20 px-4 py-2.5 text-sm font-semibold text-[#171411] transition-colors hover:border-[#D96B27] hover:bg-[#FAF8F5]"
                >
                  <MessageCircle className="h-4 w-4 text-[#D96B27]" />
                  <span>{UI_COPY.gallery.askWhatsApp[language]}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
