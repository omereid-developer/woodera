import { ReactNode, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Expand,
  Layers,
  MessageCircle,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react';
import { BRAND_INFO, KITCHEN_DESIGNS, Language } from '../data/wooderaData';

interface SectionLangProps {
  language: Language;
  onNavigate?: (sectionId: string) => void;
}

export function ScrollReveal({
  children,
  className = '',
  delayMs = 0,
}: {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`reveal-section ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

export function ScrollProgressToggle({
  language,
  onNavigate,
}: {
  language: Language;
  onNavigate: (sectionId: string) => void;
}) {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = Math.max(doc.scrollHeight - window.innerHeight, 1);
      const pct = Math.min(Math.max(Math.round((window.scrollY / total) * 100), 0), 100);
      setProgress(pct);
      setShowTop(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!showTop) return null;

  return (
    <div className="fixed bottom-5 end-5 z-40 flex items-center gap-2 rounded-full border border-[#171411]/15 bg-[#19221A]/95 p-1.5 text-white shadow-[0_12px_32px_rgba(23,20,17,0.28)] backdrop-blur-md">
      <button
        type="button"
        onClick={() => onNavigate('estimator')}
        className="rounded-full bg-[#D96B27] px-3.5 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#c55d1d]"
      >
        {language === 'en' ? 'Estimate' : 'احسب مقاسك'}
      </button>
      <span className="px-1.5 text-[11px] font-semibold tabular-nums text-[#E5DDD2]">
        {progress}%
      </span>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label={language === 'en' ? 'Scroll to top' : 'العودة للأعلى'}
        className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white hover:text-[#19221A]"
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </div>
  );
}

export function MaterialsTrustBar({ language }: { language: Language }) {
  const partners = [
    'BLUM AUSTRIA',
    'FLUTED WALNUT',
    'TRAVERTINE STONE',
    'HETTICH PRO',
    'EGGER MOISTURE-SHIELD',
    'QUARTZ SURFACES',
  ];

  return (
    <section className="overflow-hidden border-b border-[#171411]/10 bg-white py-8">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-medium tracking-wide text-[#635C54]">
          {language === 'en'
            ? 'Trusted partners — European hardware & natural stone suppliers'
            : 'شركاء الخامات — إكسسوارات أوروبية معتمدة وأحجار طبيعية مختارة'}
        </p>
      </div>

      {/* Infinite Smooth Marquee */}
      <div className="relative mt-5 overflow-hidden" dir="ltr">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-white to-transparent" />

        <div className="animate-woodera-marquee flex items-center gap-12">
          {[...partners, ...partners].map((name, idx) => (
            <div key={`${name}-${idx}`} className="flex items-center gap-3 whitespace-nowrap">
              <span className="h-2 w-2 rounded-full bg-[#D96B27]" />
              <span className="text-xs font-bold tracking-[0.24em] text-[#171411]/75 uppercase">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CuratedSpaces3DSection({ language, onNavigate }: SectionLangProps) {
  const [activeSlide, setActiveSlide] = useState(1);

  const cards = [
    {
      tag: language === 'en' ? '01 / ARCHITECTURE' : '01 / المعاينة الهندسية',
      title: language === 'en' ? 'Laser Site Fit' : 'رفع مقاسات بالليزر',
      sub:
        language === 'en'
          ? 'Exact plumbing & wall alignment before fabrication'
          : 'تنسيق دقيق لنقاط السباكة والكهرباء قبل التصنيع',
      image: KITCHEN_DESIGNS[0]?.image,
      bg: 'bg-[#EFEBE5] text-[#171411]',
    },
    {
      tag: language === 'en' ? '02 / INTERACTIVE FEED' : '02 / الفيد التفاعلي',
      title: language === 'en' ? 'Scroll to Fit the Kitchen' : 'تصميم وتنفيذ متكامل',
      sub:
        language === 'en'
          ? 'Fluted walnut joinery & moisture-resistant cabinetry'
          : 'تجاليد الجوز المضلعة ووحدات مقاومة للرطوبة',
      image: KITCHEN_DESIGNS[1]?.image ?? KITCHEN_DESIGNS[0]?.image,
      bg: 'bg-[#19221A] text-white',
    },
    {
      tag: language === 'en' ? '03 / STONEWORK' : '03 / الرخام والجزيرة',
      title: language === 'en' ? 'Travertine Island' : 'جزيرة ترافرتين طبيعي',
      sub:
        language === 'en'
          ? 'Natural veined stone slabs with brass accents'
          : 'أسطح رخام وكوارتز طبيعية بتشطيب احترافي',
      image: KITCHEN_DESIGNS[2]?.image ?? KITCHEN_DESIGNS[0]?.image,
      bg: 'bg-[#E5DDD2] text-[#171411]',
    },
  ];

  return (
    <section className="overflow-hidden bg-[#FAF8F5] py-20 sm:py-24">
      <ScrollReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="font-editorial text-4xl font-semibold leading-[1.08] tracking-tight text-[#171411] sm:text-5xl">
            {language === 'en' ? (
              <>
                CURATED SPACES.
                <br />
                ICONIC LIVING.
              </>
            ) : (
              <>
                مساحات مدروسة.
                <br />
                حرفية تدوم.
              </>
            )}
          </h2>
          <div className="max-w-md space-y-4">
            <p className="text-sm leading-relaxed text-[#635C54] sm:text-base">
              {language === 'en'
                ? 'Explore our signature architectural workflow — from laser site measurement to fluted walnut joinery and stone islands.'
                : 'استكشف مراحل تنفيذ مطابخ WOODERA — من المعاينة الهندسية بالليزر وحتى تجاليد الجوز والرخام الطبيعي.'}
            </p>
            <button
              type="button"
              onClick={() => onNavigate?.('experience')}
              className="inline-flex items-center gap-2 rounded-full bg-[#2D3A2E] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#19221A]"
            >
              <span>{language === 'en' ? 'Replay Interactive Feed' : 'استعراض الفيد التفاعلي'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* 3D Perspective Stage */}
        <div
          className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 md:items-center"
          style={{ perspective: '1200px' }}
        >
          {cards.map((card, idx) => {
            const isActive = idx === activeSlide;
            const transformStyle = isActive
              ? 'translateZ(36px) scale(1.03)'
              : idx < activeSlide
                ? 'rotateY(12deg) translateZ(-24px)'
                : 'rotateY(-12deg) translateZ(-24px)';

            return (
              <button
                key={card.title}
                type="button"
                onClick={() => setActiveSlide(idx)}
                style={{ transform: transformStyle, transformStyle: 'preserve-3d' }}
                className={`group relative flex h-[360px] flex-col justify-end overflow-hidden rounded-2xl p-6 text-start transition-all duration-500 ${card.bg} ${
                  isActive
                    ? 'shadow-[0_28px_60px_rgba(23,20,17,0.24)] ring-1 ring-[#D96B27]/40'
                    : 'shadow-[0_14px_32px_rgba(23,20,17,0.1)] opacity-90 hover:opacity-100'
                }`}
              >
                {card.image && (
                  <img
                    src={card.image}
                    alt={card.title}
                    className="absolute inset-0 h-full w-full object-cover opacity-35 transition-transform duration-700 group-hover:scale-105"
                  />
                )}
                <div
                  className={`absolute inset-0 ${
                    idx === 1
                      ? 'bg-gradient-to-t from-[#19221A] via-[#19221A]/65 to-transparent'
                      : 'bg-gradient-to-t from-black/70 via-black/25 to-transparent'
                  }`}
                />
                <div className="relative z-10 space-y-1.5 text-white">
                  <span className="text-[10px] font-bold tracking-[0.2em] text-[#D96B27] uppercase">
                    {card.tag}
                  </span>
                  <h3 className="font-editorial text-2xl font-semibold sm:text-3xl">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#E5DDD2] sm:text-sm">{card.sub}</p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-8 flex items-center justify-center gap-2">
          {cards.map((c, idx) => (
            <button
              key={c.title}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`Select ${c.title}`}
              className={`h-2 rounded-full transition-all ${
                idx === activeSlide ? 'w-7 bg-[#19221A]' : 'w-2 bg-[#171411]/20'
              }`}
            />
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}

function CountUpStat({
  target,
  suffix = '',
  decimals = 0,
  label,
}: {
  target: number;
  suffix?: string;
  decimals?: number;
  label: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [value, setValue] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 1400;
          const start = performance.now();

          const step = (now: number) => {
            const elapsed = now - start;
            const t = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            setValue(target * eased);
            if (t < 1) {
              requestAnimationFrame(step);
            } else {
              setValue(target);
            }
          };

          requestAnimationFrame(step);
          observer.unobserve(el);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  const formatted = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();

  return (
    <div ref={ref} className="space-y-1">
      <div className="font-editorial text-4xl font-semibold text-white tabular-nums sm:text-5xl">
        {formatted}
        {suffix}
      </div>
      <div className="text-xs text-[#E5DDD2]/75 sm:text-sm">{label}</div>
    </div>
  );
}

export function FeaturedProjectsSection({ language, onNavigate }: SectionLangProps) {
  const [zoomedItem, setZoomedItem] = useState<{ image: string; title: string } | null>(null);
  const featured = KITCHEN_DESIGNS.slice(0, 4);
  const stats = [
    { target: 300, suffix: '+', decimals: 0, label: language === 'en' ? 'Satisfied Clients' : 'عميل سعيد' },
    { target: 600, suffix: '+', decimals: 0, label: language === 'en' ? 'Custom Units Crafted' : 'وحدة تم تنفيذها' },
    { target: 15, suffix: '+', decimals: 0, label: language === 'en' ? 'Master Carpenters' : 'فني ونجار محترف' },
    { target: 4.9, suffix: '★', decimals: 1, label: language === 'en' ? 'Client Rating' : 'تقييم العملاء' },
  ];

  useEffect(() => {
    if (!zoomedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomedItem]);

  return (
    <section id="featured-projects" className="bg-[#19221A] py-20 text-white sm:py-28">
      <ScrollReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="font-editorial text-4xl font-semibold leading-[1.06] sm:text-6xl">
            {language === 'en' ? (
              <>
                OUR FEATURED
                <br />
                PROJECTS
              </>
            ) : (
              <>
                أبرز مشاريع
                <br />
                WOODERA
              </>
            )}
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-[#E5DDD2]/80 sm:text-base">
            {language === 'en'
              ? 'A glimpse into the kitchens and dressing rooms we’ve crafted — where precision joinery, natural walnut, and comfort meet.'
              : 'لمحة من المطابخ وغرف الملابس التي نفذناها — حيث تجتمع دقة النجارة مع دفء الجوز والرخام الطبيعي.'}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {featured.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setZoomedItem({ image: item.image, title: item.title[language] })}
              className={`group relative w-full cursor-zoom-in overflow-hidden rounded-2xl border border-white/10 bg-[#232E24] text-start transition-transform duration-500 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D96B27] ${
                idx < 2 ? 'h-[340px]' : 'h-[280px]'
              }`}
            >
              <img
                src={item.image}
                alt={item.title[language]}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <span className="absolute top-4 end-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>
              <div className="absolute bottom-5 start-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#171411] shadow-md">
                  <span className="h-2 w-2 rounded-full bg-[#D96B27]" />
                  {item.title[language]}
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => onNavigate?.('estimator')}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-[#E5DDD2] uppercase transition-colors hover:text-white"
          >
            <span>{language === 'en' ? 'Estimate Your Project' : 'احسب تكلفة مشروعك'}</span>
            <ArrowRight className="h-4 w-4 text-[#D96B27]" />
          </button>
        </div>

        {/* Stats Row */}
        <div className="mt-16 grid grid-cols-2 gap-8 border-t border-white/10 pt-12 md:grid-cols-4">
          {stats.map((st) => (
            <CountUpStat
              key={st.label}
              target={st.target}
              suffix={st.suffix}
              decimals={st.decimals}
              label={st.label}
            />
          ))}
        </div>
      </ScrollReveal>

      {/* Fullscreen Zoom Modal with Blurred Website Backdrop */}
      {zoomedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomedItem.title}
          onClick={() => setZoomedItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xl sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-[#19221A] shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
          >
            <button
              type="button"
              onClick={() => setZoomedItem(null)}
              aria-label={language === 'en' ? 'Close zoom preview' : 'إغلاق التكبير'}
              className="absolute top-4 end-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md transition-colors hover:bg-[#D96B27]"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={zoomedItem.image}
              alt={zoomedItem.title}
              className="max-h-[82vh] w-full object-contain bg-black/40"
            />
            <div className="flex items-center justify-between border-t border-white/10 px-6 py-3.5 text-sm font-semibold text-white">
              <span>{zoomedItem.title}</span>
              <span className="text-xs font-normal text-[#E5DDD2]/70">WOODERA furniture</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export function WeBelieveInSection({ language }: { language: Language }) {
  const pillars = [
    {
      num: '01',
      icon: Compass,
      title: language === 'en' ? 'Laser Site Measurement' : 'معاينة ورفع مقاسات بالليزر',
      desc:
        language === 'en'
          ? 'Exact plumbing, electrical, and wall coordination before production begins.'
          : 'رفع مقاسات هندسي دقيق وتنسيق نقاط الكهرباء والسباكة قبل التصنيع.',
    },
    {
      num: '02',
      icon: ShieldCheck,
      title: language === 'en' ? 'Moisture-Resistant Core' : 'خامات مقاومة للرطوبة',
      desc:
        language === 'en'
          ? 'High-density European boards & Blum soft-close hardware built for daily life.'
          : 'ألواح عالية الكثافة مقاومة للرطوبة مع إكسسوارات Blum الأوروبية.',
    },
    {
      num: '03',
      icon: Layers,
      title: language === 'en' ? 'Bespoke Stone & Walnut' : 'الجوز الطبيعي والترافرتين',
      desc:
        language === 'en'
          ? 'Natural fluted walnut veneers paired with hand-selected travertine & quartz.'
          : 'قشرة الجوز المضلعة مع ألواح الرخام الطبيعي والكوارتز المختارة.',
    },
  ];

  return (
    <section id="craft" className="bg-white py-20 sm:py-24">
      <ScrollReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-editorial text-4xl font-semibold text-[#171411] sm:text-5xl">
            {language === 'en' ? 'WHAT WE BELIEVE IN' : 'ما نؤمن به في WOODERA'}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#635C54] sm:text-base">
            {language === 'en'
              ? 'We craft kitchens and dressing rooms that balance comfort, natural materials, and precision engineering.'
              : 'نصمم وننفذ مطابخ وغرف ملابس تجمع بين الراحة العملية، الخامات الطبيعية، والدقة الهندسية.'}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.num}
                className="group rounded-2xl border border-[#171411]/10 bg-[#FAF8F5] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#D96B27]/40 hover:shadow-[0_18px_40px_rgba(23,20,17,0.08)]"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#19221A] shadow-sm ring-1 ring-[#171411]/10 transition-colors group-hover:bg-[#19221A] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-bold tracking-widest text-[#D96B27] tabular-nums">
                    {pillar.num}
                  </span>
                </div>
                <h3 className="mt-6 font-editorial text-2xl font-semibold text-[#171411]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#635C54]">{pillar.desc}</p>
              </div>
            );
          })}
        </div>
      </ScrollReveal>
    </section>
  );
}

export function ServicesSection({ language }: { language: Language }) {
  const rows = [
    {
      title: language === 'en' ? 'BESPOKE KITCHENS' : 'مطابخ مصممة خصيصاً',
      desc:
        language === 'en'
          ? 'Custom L-shape, U-shape, and island kitchens engineered for ergonomics and timeless warmth.'
          : 'تصميم وتنفيذ مطابخ حرف L وU والجزيرة بما يناسب مساحة منزلك واستخدامك اليومي.',
      tags: language === 'en' ? ['L-Shape', 'Island', 'Fluted Walnut'] : ['حرف L', 'جزيرة', 'جوز مضلع'],
      image: '/assets/woodera/kitchen-olive.jpg',
    },
    {
      title: language === 'en' ? 'DRESSING ROOMS' : 'غرف الملابس (الدريسنج)',
      desc:
        language === 'en'
          ? 'Walk-in wardrobes with integrated LED lighting, velvet organizers, and bronze glass.'
          : 'خزائن ملابس متكاملة بإضاءة LED مخفية، تقسيمات ذكية، وزجاج برونزي أنيق.',
      tags: language === 'en' ? ['Walk-In', 'LED Joinery', 'Soft-Close'] : ['ووك إن', 'إضاءة LED', 'سوفت كلوز'],
      image: '/assets/woodera/dressing-room.jpg',
    },
    {
      title: language === 'en' ? 'STONE & COUNTERS' : 'الرخام والكوارتز',
      desc:
        language === 'en'
          ? 'Precision-cut natural travertine, marble, and quartz slabs with seamless waterfall edges.'
          : 'قص وتركيب ألواح الترافرتين والرخام والكوارتز الطبيعي بدقة متناهية.',
      tags: language === 'en' ? ['Travertine', 'Quartz', 'Waterfall'] : ['ترافرتين', 'كوارتز', 'تشطيب فاخر'],
      image: '/assets/woodera/kitchen-marble.jpg',
    },
    {
      title: language === 'en' ? 'FULL HOME JOINERY' : 'تجاليد وأثاث المنزل',
      desc:
        language === 'en'
          ? 'Architectural wall paneling, TV units, and custom cabinetry unified in one material palette.'
          : 'تجاليد حوائط ووحدات تليفزيون وخزائن متناغمة بنفس لغة التصميم والخامات.',
      tags: language === 'en' ? ['Wall Cladding', 'TV Units', 'Bespoke'] : ['تجاليد خشب', 'وحدات TV', 'تنفيذ خاص'],
      image: '/assets/woodera/joinery-tv.jpg',
    },
  ];

  return (
    <section className="bg-[#19221A] py-20 text-white sm:py-28">
      <ScrollReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-editorial text-4xl font-semibold leading-[1.08] sm:text-5xl">
            {language === 'en'
              ? 'TRANSFORMING SPACES, ELEVATING EXPERIENCES'
              : 'نحوّل المساحات إلى تجربة يومية راقية'}
          </h2>
          <p className="mt-4 text-sm text-[#E5DDD2]/80 sm:text-base">
            {language === 'en'
              ? 'From concept and 3D layout to workshop fabrication and installation — tailored to your home.'
              : 'من التصميم ثلاثي الأبعاد وحتى التصنيع والتركيب في الموقع بأعلى معايير الجودة.'}
          </p>
        </div>

        <div className="mt-14 space-y-5">
          {rows.map((row) => (
            <div
              key={row.title}
              className="grid grid-cols-1 items-center gap-6 rounded-2xl border border-white/10 bg-[#232E24] p-6 transition-colors hover:border-[#D96B27]/40 sm:p-8 lg:grid-cols-12"
            >
              <h3 className="font-editorial text-2xl font-semibold tracking-wide text-white lg:col-span-3 sm:text-3xl">
                {row.title}
              </h3>
              <div className="space-y-4 lg:col-span-5">
                <p className="text-sm leading-relaxed text-[#E5DDD2]/85">{row.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {row.tags.map((tg) => (
                    <span
                      key={tg}
                      className="rounded-full border border-white/15 bg-[#19221A] px-3.5 py-1 text-xs font-medium text-[#E5DDD2]"
                    >
                      {tg}
                    </span>
                  ))}
                </div>
              </div>
              <div className="overflow-hidden rounded-xl lg:col-span-4">
                {row.image && (
                  <img
                    src={row.image}
                    alt={row.title}
                    className="h-40 w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}

export function PricingSection({ language }: SectionLangProps) {
  const tiers = [
    {
      name: language === 'en' ? 'ESSENTIAL MATTE' : 'الباقة الأساسية',
      price: '7,500',
      unit: language === 'en' ? 'EGP / meter' : 'جنيه / متر',
      highlighted: false,
      items:
        language === 'en'
          ? [
              'Moisture-resistant MDF core',
              'Soft-close European hinges',
              'Laser site measurement',
              '2D & 3D layout proposal',
            ]
          : [
              'خشب مقاوم للرطوبة عالي الكثافة',
              'مفصلات وإكسسوارات سوفت كلوز',
              'رفع مقاسات بالليزر في الموقع',
              'تصميم 2D و3D قبل التنفيذ',
            ],
      cta: language === 'en' ? 'Order Essential on WhatsApp' : 'اطلب الباقة الأساسية واتساب',
    },
    {
      name: language === 'en' ? 'OLIVE & WALNUT' : 'باقة ووديرا المميزة',
      price: '9,800',
      unit: language === 'en' ? 'EGP / meter' : 'جنيه / متر',
      highlighted: true,
      items:
        language === 'en'
          ? [
              'All Essential features',
              'Fluted natural walnut veneer',
              'Blum Austria drawer systems',
              'Integrated under-cabinet LED',
            ]
          : [
              'تشمل جميع مميزات الأساسية',
              'قشرة جوز طبيعي وتجاليد مضلعة',
              'أنظمة أدراج Blum النمساوية',
              'إضاءة LED مدمجة تحت الوحدات',
            ],
      cta: language === 'en' ? 'Order Signature on WhatsApp' : 'اطلب الباقة المميزة واتساب',
    },
    {
      name: language === 'en' ? 'TRAVERTINE LUXURY' : 'باقة الترافرتين الفاخرة',
      price: '12,500',
      unit: language === 'en' ? 'EGP / meter' : 'جنيه / متر',
      highlighted: false,
      items:
        language === 'en'
          ? [
              'All Signature features',
              'Natural travertine or quartz',
              'Full dressing room integration',
              'Dedicated site engineer',
            ]
          : [
              'تشمل جميع مميزات المميزة',
              'أسطح ترافرتين أو كوارتز طبيعي',
              'تنسيق كامل مع غرف الدريسنج',
              'مهندس موقع مخصص حتى التسليم',
            ],
      cta: language === 'en' ? 'Book Luxury on WhatsApp' : 'احجز الباقة الفاخرة واتساب',
    },
  ];

  const buildPackageWhatsAppUrl = (pkgName: string, price: string, unit: string) => {
    const text =
      language === 'ar'
        ? `مرحبًا WOODERA، أرغب في اختيار "${pkgName}" (${price} ${unit}) وحجز موعد للمعاينة أو الاستفسار عن التفاصيل.`
        : `Hello WOODERA, I would like to select the "${pkgName}" package (${price} ${unit}) and schedule a consultation.`;
    return `https://wa.me/${BRAND_INFO.phones[0].whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="pricing" className="bg-white py-20 sm:py-28">
      <ScrollReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-editorial text-4xl font-semibold text-[#171411] sm:text-5xl">
            {language === 'en' ? 'OUR PRICING PACKAGES' : 'باقات التسعير للمتر'}
          </h2>
          <p className="mt-3 text-sm text-[#635C54] sm:text-base">
            {language === 'en'
              ? 'Transparent per-meter pricing starting at 7,500 EGP/m — calculate your exact kitchen or dressing estimate below.'
              : 'تسعير شفاف للمتر الطولي يبدأ من 7,500 جنيه — احسب التكلفة التقديرية لمساحتك في الخطوة التالية.'}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-7 lg:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`flex flex-col justify-between rounded-2xl p-8 transition-transform duration-300 hover:-translate-y-1 ${
                tier.highlighted
                  ? 'border-2 border-[#D96B27]/60 bg-[#19221A] text-white shadow-[0_24px_50px_rgba(25,34,26,0.22)]'
                  : 'border border-[#171411]/10 bg-[#FAF8F5] text-[#171411]'
              }`}
            >
              <div>
                <span
                  className={`text-xs font-bold tracking-[0.18em] uppercase ${
                    tier.highlighted ? 'text-[#D96B27]' : 'text-[#635C54]'
                  }`}
                >
                  {tier.name}
                </span>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-editorial text-4xl font-bold tabular-nums sm:text-5xl">
                    {tier.price}
                  </span>
                  <span
                    className={`text-xs font-medium ${
                      tier.highlighted ? 'text-[#E5DDD2]/75' : 'text-[#635C54]'
                    }`}
                  >
                    {tier.unit}
                  </span>
                </div>

                <ul className="mt-7 space-y-3.5">
                  {tier.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          tier.highlighted ? 'text-[#D96B27]' : 'text-[#2D3A2E]'
                        }`}
                      />
                      <span className={tier.highlighted ? 'text-[#E5DDD2]' : 'text-[#171411]'}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={buildPackageWhatsAppUrl(tier.name, tier.price, tier.unit)}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-8 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full text-xs font-semibold transition-colors ${
                  tier.highlighted
                    ? 'bg-white text-[#171411] hover:bg-[#FAF8F5]'
                    : 'bg-[#19221A] text-white hover:bg-[#2D3A2E]'
                }`}
              >
                <MessageCircle className="h-4 w-4 text-[#D96B27]" />
                <span>{tier.cta}</span>
              </a>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}

export function Testimonials3DSection({ language }: { language: Language }) {
  const [active, setActive] = useState(0);

  const reviews = [
    {
      quote:
        language === 'en'
          ? '“WOODERA TRANSFORMED OUR MOKATTAM KITCHEN INTO THE HEART OF OUR HOME — THE FLUTED WALNUT AND TRAVERTINE FINISH EXCEEDED EVERY EXPECTATION.”'
          : '«ووديرا حولوا مطبخنا في المقطم لقلب البيت فعلاً — تشطيب الجوز المضلع والترافرتين فاق كل توقعاتنا.»',
      author:
        language === 'en'
          ? 'Karim El-Masry · Villa Owner, New Cairo'
          : 'كريم المصري · التجمع الخامس',
    },
    {
      quote:
        language === 'en'
          ? '“FROM LASER MEASUREMENTS TO FINAL BLUM HARDWARE ALIGNMENT, THEIR TEAM DELIVERED ON TIME WITH ZERO COMPROMISE ON QUALITY.”'
          : '«من أول رفع المقاسات بالليزر لحد تركيب الإكسسوارات، الفريق التزم بالميعاد وبجودة تنفيذ ممتازة.»',
      author:
        language === 'en'
          ? 'Nourhan Tarek · Apartment in Mokattam'
          : 'نورهان طارق · الهضبة الوسطى، المقطم',
    },
    {
      quote:
        language === 'en'
          ? '“OUR WALK-IN DRESSING ROOM FEELS LIKE A BOUTIQUE SHOWROOM. THE WARM LIGHTING AND JOINERY DETAILS ARE UNMATCHED.”'
          : '«غرفة الدريسنج بقت شبه البوتيك الخاص — توزيع الإضاءة وتفاصيل الخشب في قمة الشياكة.»',
      author:
        language === 'en'
          ? 'Hossam Adel · Maadi Residence'
          : 'حسام عادل · المعادي',
    },
  ];

  return (
    <section className="overflow-hidden bg-[#19221A] py-20 text-white sm:py-28">
      <ScrollReveal className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-editorial text-4xl font-semibold text-white sm:text-5xl">
          {language === 'en' ? 'WHAT OUR CUSTOMER SAYS' : 'آراء عملاء WOODERA'}
        </h2>

        {/* 3D Perspective Stacked Card Deck */}
        <div
          className="relative mx-auto mt-14 h-[290px] max-w-3xl sm:h-[260px]"
          style={{ perspective: '1000px' }}
        >
          {reviews.map((rev, idx) => {
            const offset = (idx - active + reviews.length) % reviews.length;
            const translateZ = offset === 0 ? 24 : offset === 1 ? -28 : -64;
            const translateY = offset === 0 ? 18 : offset === 1 ? 0 : -16;
            const rotateX = offset === 0 ? -2 : offset === 1 ? 3 : 6;
            const scale = offset === 0 ? 1 : offset === 1 ? 0.94 : 0.88;
            const zIndex = reviews.length - offset;

            return (
              <div
                key={rev.author}
                style={{
                  transform: `translateY(${translateY}px) translateZ(${translateZ}px) rotateX(${rotateX}deg) scale(${scale})`,
                  zIndex,
                  transformStyle: 'preserve-3d',
                }}
                className={`absolute inset-x-0 top-0 rounded-2xl border p-7 text-start transition-all duration-500 sm:p-10 ${
                  offset === 0
                    ? 'border-white/20 bg-white text-[#171411] shadow-[0_24px_54px_rgba(0,0,0,0.35)]'
                    : offset === 1
                      ? 'border-white/10 bg-[#232E24] text-white/75 opacity-90'
                      : 'border-white/10 bg-[#2D3A2E] text-white/60 opacity-75'
                }`}
              >
                <p
                  className={`font-editorial text-xl font-semibold leading-snug sm:text-2xl ${
                    offset === 0 ? 'text-[#171411]' : 'text-white/80'
                  }`}
                >
                  {rev.quote}
                </p>
                <div
                  className={`mt-6 flex items-center gap-2 text-xs font-medium ${
                    offset === 0 ? 'text-[#635C54]' : 'text-[#E5DDD2]/70'
                  }`}
                >
                  <span className="flex items-center gap-0.5 text-[#D96B27]">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </span>
                  <span>{rev.author}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => setActive((prev) => (prev - 1 + reviews.length) % reviews.length)}
            aria-label="Previous review"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#232E24] text-white transition-colors hover:bg-white hover:text-[#19221A]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-2">
            {reviews.map((r, idx) => (
              <button
                key={r.author}
                type="button"
                onClick={() => setActive(idx)}
                aria-label={`Review ${idx + 1}`}
                className={`h-2 rounded-full transition-all ${
                  idx === active ? 'w-6 bg-white' : 'w-2 bg-white/30'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setActive((prev) => (prev + 1) % reviews.length)}
            aria-label="Next review"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#232E24] text-white transition-colors hover:bg-white hover:text-[#19221A]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </ScrollReveal>
    </section>
  );
}

export function FaqSection({ language, onNavigate }: SectionLangProps) {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q:
        language === 'en'
          ? '01. How does Woodera calculate the price per meter?'
          : '01. كيف يتم حساب سعر المتر في WOODERA؟',
      a:
        language === 'en'
          ? 'Our pricing starts at 7,500 EGP/m based on linear upper and lower cabinetry, moisture-resistant core, and your chosen stone & hardware package.'
          : 'يبدأ سعر المتر من 7,500 جنيه بناءً على الوحدات العلوية والسفلية، الخامات المقاومة للرطوبة، ونوع الرخام والإكسسوارات المختارة.',
    },
    {
      q:
        language === 'en'
          ? '02. How long does fabrication and installation take?'
          : '02. كم تستغرق مدة التصنيع والتركيب؟',
      a:
        language === 'en'
          ? 'Standard bespoke kitchens are fabricated and installed within 25 to 35 working days after final 3D sign-off and site readiness.'
          : 'يتم التصنيع والتركيب خلال 25 إلى 35 يوم عمل بعد اعتماد التصميم النهائي وجاهزية الموقع.',
    },
    {
      q:
        language === 'en'
          ? '03. Do you handle laser site measurements in Cairo & Giza?'
          : '03. هل تقومون برفع المقاسات في القاهرة والجيزة؟',
      a:
        language === 'en'
          ? 'Yes, our engineering team conducts full laser measurements and plumbing/electrical coordination across Cairo, Mokattam, New Cairo, and Giza.'
          : 'نعم، فريقنا الهندسي يقوم برفع المقاسات بالليزر ومراجعة تأسيس السباكة والكهرباء في القاهرة والمقطم والتجمع والجيزة.',
    },
    {
      q:
        language === 'en'
          ? '04. Can I customize fluted walnut and travertine finishes?'
          : '04. هل يمكن تخصيص ألوان الأخشاب والرخام؟',
      a:
        language === 'en'
          ? 'Every project is custom-tailored. Visit our Mokattam showroom to inspect walnut veneers, matte lacquers, and marble slabs in person.'
          : 'كل مطبخ يُصمّم حسب ذوقك، ويمكنك زيارة معرضنا في المقطم لاختيار عينات الخشب والرخام على الطبيعة.',
    },
  ];

  return (
    <section className="bg-white py-20 sm:py-24">
      <ScrollReveal className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-5 lg:col-span-4">
          <h2 className="font-editorial text-4xl font-semibold leading-[1.08] text-[#171411] sm:text-5xl">
            {language === 'en' ? (
              <>
                FREQUENTLY
                <br />
                ASKED
                <br />
                QUESTIONS
              </>
            ) : (
              <>
                الأسئلة
                <br />
                الشائعة
              </>
            )}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate?.('estimator')}
            className="inline-flex items-center gap-2 rounded-full border border-[#171411]/15 bg-[#FAF8F5] px-5 py-2.5 text-xs font-semibold text-[#171411] transition-colors hover:border-[#D96B27]"
          >
            <span>{language === 'en' ? 'Visit Mokattam Showroom' : 'زيارة معرض المقطم'}</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#D96B27]" />
          </button>
        </div>

        <div className="space-y-3 lg:col-span-8">
          {faqs.map((item, idx) => {
            const isOpen = idx === openIndex;
            return (
              <div
                key={item.q}
                className={`rounded-xl border transition-colors ${
                  isOpen
                    ? 'border-[#19221A] bg-[#19221A] text-white'
                    : 'border-[#171411]/10 bg-[#FAF8F5] text-[#171411]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-start text-sm font-semibold sm:text-base"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180 text-[#D96B27]' : 'text-[#635C54]'
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="px-6 pb-5 text-sm leading-relaxed text-[#E5DDD2]/85">{item.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </ScrollReveal>
    </section>
  );
}
