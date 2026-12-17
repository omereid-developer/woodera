import { useState } from 'react';
import {
  Check,
  Copy,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
} from 'lucide-react';
import {
  BRAND_INFO,
  LAYOUT_OPTIONS,
  Language,
  STYLE_ESTIMATOR_OPTIONS,
  UI_COPY,
  buildWhatsAppUrl,
} from '../data/wooderaData';

interface EstimatorAndContactSectionProps {
  language: Language;
  selectedStyleId: string;
  onChangeStyleId: (styleId: string) => void;
}

export function EstimatorAndContactSection({
  language,
  selectedStyleId,
  onChangeStyleId,
}: EstimatorAndContactSectionProps) {
  const [projectType, setProjectType] = useState<'kitchen' | 'dressing'>('kitchen');
  const [layoutId, setLayoutId] = useState<string>('l-shape');
  const [meters, setMeters] = useState<number>(6);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const selectedLayout =
    LAYOUT_OPTIONS.find((item) => item.id === layoutId) || LAYOUT_OPTIONS[1];

  const selectedStyle =
    STYLE_ESTIMATOR_OPTIONS.find((item) => item.id === selectedStyleId) ||
    STYLE_ESTIMATOR_OPTIONS[0];

  const baseStartingEstimate = Math.round(
    meters * BRAND_INFO.startingPricePerMeter * selectedLayout.factor
  );

  const handleLayoutSelect = (nextLayoutId: string) => {
    setLayoutId(nextLayoutId);
    const found = LAYOUT_OPTIONS.find((item) => item.id === nextLayoutId);
    if (found) {
      setMeters(found.recommendedMeters);
    }
  };

  const adjustMeters = (delta: number) => {
    setMeters((prev) => {
      const next = Math.round((prev + delta) * 2) / 2;
      return Math.min(Math.max(next, 2), 18);
    });
  };

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const primaryWhatsAppUrl = buildWhatsAppUrl({
    whatsappNumber: BRAND_INFO.phones[0].whatsappNumber,
    language,
    projectType,
    styleTitle: selectedStyle.title[language],
    layoutLabel: selectedLayout.label[language],
    meters,
    estimatedPrice: baseStartingEstimate,
  });

  const secondaryWhatsAppUrl = buildWhatsAppUrl({
    whatsappNumber: BRAND_INFO.phones[1].whatsappNumber,
    language,
    projectType,
    styleTitle: selectedStyle.title[language],
    layoutLabel: selectedLayout.label[language],
    meters,
    estimatedPrice: baseStartingEstimate,
  });

  return (
    <section
      id="estimator"
      className="border-b border-[#171411]/10 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl space-y-2.5">
          <p className="text-xs font-semibold tracking-widest text-[#2D3A2E] uppercase">
            {UI_COPY.estimator.kicker[language]}
          </p>
          <h2
            className="font-editorial text-3xl font-semibold text-[#171411] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            {UI_COPY.estimator.headline[language]}
          </h2>
          <p className="text-sm leading-relaxed text-[#635C54] sm:text-base">
            {UI_COPY.estimator.lead[language]}
          </p>
        </div>

        {/* Interactive Estimator Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Controls Column */}
          <div className="space-y-7 rounded-2xl border border-[#171411]/10 bg-[#FAF8F5] p-5 sm:p-8 lg:col-span-7">
            {/* Step 1: Project Scope */}
            <div className="space-y-3">
              <span className="block text-sm font-bold text-[#171411]">
                {UI_COPY.estimator.stepType[language]}
              </span>
              <div className="grid grid-cols-2 gap-3">
                {(
                  [
                    { id: 'kitchen', label: UI_COPY.estimator.typeKitchen[language] },
                    { id: 'dressing', label: UI_COPY.estimator.typeDressing[language] },
                  ] as const
                ).map((option) => {
                  const active = projectType === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setProjectType(option.id)}
                      className={`min-h-[46px] rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D3A2E] ${
                        active
                          ? 'border-[#2D3A2E] bg-[#2D3A2E] text-white'
                          : 'border-[#171411]/15 bg-white text-[#635C54] hover:border-[#2D3A2E]/40 hover:text-[#171411]'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Style Select */}
            <div className="space-y-3 border-t border-[#171411]/10 pt-6">
              <label
                htmlFor="style-select"
                className="block text-sm font-bold text-[#171411]"
              >
                {UI_COPY.estimator.stepStyle[language]}
              </label>
              <select
                id="style-select"
                value={selectedStyle.id}
                onChange={(e) => onChangeStyleId(e.target.value)}
                className="min-h-[46px] w-full rounded-lg border border-[#171411]/15 bg-white px-4 py-2.5 text-sm font-medium text-[#171411] transition-colors focus:border-[#2D3A2E] focus:outline-none"
              >
                {STYLE_ESTIMATOR_OPTIONS.map((styleOpt) => (
                  <option key={styleOpt.id} value={styleOpt.id}>
                    {styleOpt.title[language]}
                  </option>
                ))}
              </select>
            </div>

            {/* Step 3: Layout Selector */}
            <div className="space-y-3 border-t border-[#171411]/10 pt-6">
              <span className="block text-sm font-bold text-[#171411]">
                {UI_COPY.estimator.stepLayout[language]}
              </span>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {LAYOUT_OPTIONS.map((layoutOpt) => {
                  const active = layoutOpt.id === layoutId;
                  return (
                    <button
                      key={layoutOpt.id}
                      type="button"
                      onClick={() => handleLayoutSelect(layoutOpt.id)}
                      className={`flex flex-col items-start rounded-lg border p-3.5 text-start transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D3A2E] ${
                        active
                          ? 'border-[#2D3A2E] bg-[#2D3A2E]/8 text-[#171411]'
                          : 'border-[#171411]/10 bg-white text-[#635C54] hover:border-[#2D3A2E]/35'
                      }`}
                    >
                      <span className="text-sm font-bold text-[#171411]">
                        {layoutOpt.label[language]}
                      </span>
                      <span className="mt-1 text-xs text-[#635C54]">
                        {layoutOpt.note[language]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Approximate Meters */}
            <div className="space-y-4 border-t border-[#171411]/10 pt-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label htmlFor="meters-range" className="text-sm font-bold text-[#171411]">
                  {UI_COPY.estimator.stepMeters[language]}
                </label>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => adjustMeters(-0.5)}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#171411]/15 bg-white text-[#171411] transition-colors hover:border-[#2D3A2E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D3A2E]"
                    aria-label={language === 'en' ? 'Decrease 0.5 meters' : 'تقليل نصف متر'}
                  >
                    <Minus className="h-4 w-4" />
                  </button>

                  <span className="min-w-[80px] text-center text-lg font-bold text-[#2D3A2E] tabular-nums">
                    {meters} {UI_COPY.estimator.meterUnit[language]}
                  </span>

                  <button
                    type="button"
                    onClick={() => adjustMeters(0.5)}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#171411]/15 bg-white text-[#171411] transition-colors hover:border-[#2D3A2E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D3A2E]"
                    aria-label={language === 'en' ? 'Increase 0.5 meters' : 'زيادة نصف متر'}
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <input
                id="meters-range"
                type="range"
                min={2}
                max={18}
                step={0.5}
                value={meters}
                onChange={(e) => setMeters(parseFloat(e.target.value))}
                className="woodera-slider w-full"
              />

              <div className="flex justify-between text-xs text-[#635C54] tabular-nums">
                <span>2 {UI_COPY.estimator.meterUnit[language]}</span>
                <span>10 {UI_COPY.estimator.meterUnit[language]}</span>
                <span>18 {UI_COPY.estimator.meterUnit[language]}</span>
              </div>
            </div>
          </div>

          {/* Summary Result & Promotional Offer Banner */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#2D3A2E]/25 bg-[#FAF8F5] p-6 sm:p-8">
              <p className="text-[11px] font-bold tracking-wider text-[#D96B27] uppercase">
                {UI_COPY.estimator.resultEyebrow[language]}
              </p>

              <div className="mt-4 flex items-baseline gap-2.5">
                <span className="font-editorial text-4xl font-bold text-[#171411] tabular-nums sm:text-5xl">
                  {baseStartingEstimate.toLocaleString('en-US')}
                </span>
                <span className="text-base font-bold text-[#2D3A2E]">
                  {UI_COPY.estimator.currency[language]}
                </span>
              </div>

              <div className="mt-5 space-y-2 border-t border-[#171411]/10 pt-4 text-xs">
                <div className="flex justify-between gap-4">
                  <span className="text-[#635C54]">{UI_COPY.estimator.summaryScope[language]}</span>
                  <span className="font-semibold text-[#171411]">
                    {projectType === 'kitchen'
                      ? UI_COPY.estimator.typeKitchen[language]
                      : UI_COPY.estimator.typeDressing[language]}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#635C54]">{UI_COPY.estimator.summaryStyle[language]}</span>
                  <span className="font-semibold text-[#171411]">
                    {selectedStyle.title[language]}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#635C54]">{UI_COPY.estimator.summaryLayout[language]}</span>
                  <span className="font-semibold text-[#171411] tabular-nums">
                    {selectedLayout.label[language]} · {meters}{' '}
                    {UI_COPY.estimator.meterUnit[language]}
                  </span>
                </div>
              </div>

              <p className="mt-5 rounded-lg border border-[#171411]/10 bg-white p-3.5 text-xs leading-relaxed text-[#635C54]">
                {UI_COPY.estimator.disclaimer[language]}
              </p>

              <div className="mt-6 space-y-2.5">
                <a
                  href={primaryWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-lg bg-[#2D3A2E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#D96B27] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D3A2E]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>
                    {UI_COPY.estimator.whatsappPrimary[language]} ({BRAND_INFO.phones[0].display})
                  </span>
                </a>

                <a
                  href={secondaryWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#171411]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#171411] transition-colors hover:border-[#2D3A2E] hover:bg-[#FAF8F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D3A2E]"
                >
                  <MessageCircle className="h-4 w-4 text-[#D96B27]" />
                  <span>
                    {UI_COPY.estimator.whatsappSecondary[language]} ({BRAND_INFO.phones[1].display})
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Showroom & Direct Phone Lines */}
        <div
          id="contact"
          className="mt-16 grid grid-cols-1 gap-6 border-t border-[#171411]/10 pt-12 md:grid-cols-12"
        >
          <div className="space-y-2 md:col-span-5">
            <p className="text-xs font-semibold tracking-widest text-[#2D3A2E] uppercase">
              {UI_COPY.contact.kicker[language]}
            </p>
            <h3 className="font-editorial text-2xl font-semibold text-[#171411] sm:text-3xl">
              {UI_COPY.contact.headline[language]}
            </h3>
            <p className="text-sm leading-relaxed text-[#635C54]">
              {UI_COPY.contact.lead[language]}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:col-span-7">
            <div className="flex flex-col justify-between rounded-xl border border-[#171411]/10 bg-[#FAF8F5] p-5 sm:col-span-2">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#2D3A2E]">
                    <MapPin className="h-4 w-4 text-[#D96B27]" />
                    <span>{UI_COPY.contact.addressLabel[language]}</span>
                  </div>
                  <p className="text-base font-bold text-[#171411]">
                    {BRAND_INFO.address[language]}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy('address', BRAND_INFO.address[language])}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#171411]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#171411] whitespace-nowrap shrink-0 transition-colors hover:border-[#2D3A2E]"
                >
                  {copiedKey === 'address' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#2D3A2E]" />
                      <span>{UI_COPY.contact.copied[language]}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#635C54]" />
                      <span>{UI_COPY.contact.copyAddress[language]}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {BRAND_INFO.phones.map((phone) => (
              <div
                key={phone.display}
                className="flex flex-col justify-between gap-4 rounded-xl border border-[#171411]/10 bg-[#FAF8F5] p-5"
              >
                <div>
                  <span className="text-xs font-medium text-[#635C54]">
                    {phone.label[language]}
                  </span>
                  <p
                    className="mt-1 text-xl font-bold text-[#171411] tabular-nums"
                    dir="ltr"
                  >
                    {phone.display}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={phone.tel}
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-md border border-[#171411]/15 bg-white px-3 py-2 text-xs font-bold text-[#171411] transition-colors hover:border-[#2D3A2E] hover:bg-[#2D3A2E] hover:text-white"
                  >
                    <Phone className="h-4 w-4 text-[#D96B27]" />
                    <span>{UI_COPY.contact.callDirect[language]}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy(phone.display, phone.display)}
                    className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-md border border-[#171411]/15 bg-white text-[#635C54] transition-colors hover:border-[#2D3A2E] hover:text-[#171411]"
                    aria-label={`Copy ${phone.display}`}
                  >
                    {copiedKey === phone.display ? (
                      <Check className="h-4 w-4 text-[#2D3A2E]" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
