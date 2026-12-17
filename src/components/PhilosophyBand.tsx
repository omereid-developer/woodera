import { useState } from 'react';
import { BRAND_INFO, Language, UI_COPY } from '../data/wooderaData';

interface PhilosophyBandProps {
  language: Language;
}

export function PhilosophyBand({ language }: PhilosophyBandProps) {
  const [logoError, setLogoError] = useState(false);

  return (
    <section
      id="craft"
      className="border-b border-[#171411]/10 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Statement */}
          <div className="space-y-5 lg:col-span-7">
            <p className="text-xs font-semibold tracking-widest text-[#2D3A2E] uppercase">
              {UI_COPY.philosophy.kicker[language]}
            </p>
            <h2
              className="font-editorial text-3xl font-semibold leading-[1.15] text-[#171411] sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              {UI_COPY.philosophy.headline[language]}
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-[#635C54]">
              {UI_COPY.philosophy.lead[language]}
            </p>
          </div>

          {/* Official WOODERA Emblem Plate */}
          <div className="flex flex-col items-start justify-between rounded-xl border border-[#171411]/10 bg-[#FAF8F5] p-6 lg:col-span-5">
            {!logoError ? (
              <div className="overflow-hidden rounded-lg bg-[#0F0D0B] px-5 py-3">
                <img
                  src={BRAND_INFO.logoImage}
                  alt="WOODERA furniture logo"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="h-12 w-auto object-contain"
                />
              </div>
            ) : (
              <span className="font-video-serif text-2xl font-bold text-[#171411]" dir="ltr">
                WOODERA furniture
              </span>
            )}
            <p className="mt-5 text-sm font-medium text-[#171411]">
              {BRAND_INFO.address[language]}
            </p>
            <p className="mt-1 text-xs text-[#635C54] tabular-nums" dir="ltr">
              01101000915 · 01011903390
            </p>
          </div>
        </div>

        {/* Clean 3-Column Editorial Pillars */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#171411]/10 pt-10 md:grid-cols-3">
          {UI_COPY.philosophy.pillars.map((pillar) => (
            <div key={pillar.index} className="space-y-2">
              <span className="text-xs font-bold tracking-wider text-[#D96B27] tabular-nums">
                {pillar.index}
              </span>
              <h3 className="font-editorial text-xl font-semibold text-[#171411]">
                {pillar.title[language]}
              </h3>
              <p className="text-sm leading-relaxed text-[#635C54]">
                {pillar.body[language]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
