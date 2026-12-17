import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { BRAND_INFO, Language, UI_COPY, VIDEO_CHAPTERS } from '../data/wooderaData';

export type ScrollVideoState = 'idle' | 'scrubbing' | 'complete';

interface ScrollVideoSectionProps {
  language: Language;
  onNavigate: (sectionId: string) => void;
}

const TOTAL_FRAMES = 192;
const STICKY_HEADER_PX = 96;
const CHAPTER_LOCK_MS = 850;
const COMPLETION_PROGRESS = 0.89;
const OPENING_TITLE_THRESHOLD = 0.08;

type FrameSource = ImageBitmap | HTMLImageElement;

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function frameUrl(indexZeroBased: number): string {
  const num = String(indexZeroBased + 1).padStart(3, '0');
  return `/assets/frames/frame_${num}.webp`;
}

function buildPriorityOrder(total: number): number[] {
  const order: number[] = [];
  const seen = new Set<number>();

  // Pass 0: Frame 0 and final frame first
  for (const idx of [0, total - 1]) {
    if (!seen.has(idx)) {
      seen.add(idx);
      order.push(idx);
    }
  }
  // Pass 1: Stride 8 (24 evenly spaced frames across all 4 stages)
  for (let i = 0; i < total; i += 8) {
    if (!seen.has(i)) {
      seen.add(i);
      order.push(i);
    }
  }
  // Pass 2: Stride 2 (half resolution fill)
  for (let i = 0; i < total; i += 2) {
    if (!seen.has(i)) {
      seen.add(i);
      order.push(i);
    }
  }
  // Pass 3: Remaining odd frames for full 24fps smoothness
  for (let i = 0; i < total; i += 1) {
    if (!seen.has(i)) {
      seen.add(i);
      order.push(i);
    }
  }
  return order;
}

function getSourceDimensions(src: FrameSource): { w: number; h: number } {
  if (src instanceof HTMLImageElement) {
    return { w: src.naturalWidth || 1280, h: src.naturalHeight || 720 };
  }
  return { w: src.width || 1280, h: src.height || 720 };
}

function drawCoverFrame(
  ctx: CanvasRenderingContext2D,
  src: FrameSource,
  canvasWidth: number,
  canvasHeight: number
) {
  const { w: srcW, h: srcH } = getSourceDimensions(src);
  if (srcW === 0 || srcH === 0 || canvasWidth === 0 || canvasHeight === 0) return;

  const scale = Math.max(canvasWidth / srcW, canvasHeight / srcH);
  const drawW = srcW * scale;
  const drawH = srcH * scale;
  const offsetX = (canvasWidth - drawW) * 0.5;
  const offsetY = (canvasHeight - drawH) * 0.5;

  ctx.drawImage(src, offsetX, offsetY, drawW, drawH);
}

export function ScrollVideoSection({ language, onNavigate }: ScrollVideoSectionProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  // Only React state for low-frequency UI milestones (chapter text, opening fade, end CTA)
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [showOpeningTitle, setShowOpeningTitle] = useState<boolean>(true);
  const [showEndCta, setShowEndCta] = useState<boolean>(false);
  const [scrollState, setScrollState] = useState<ScrollVideoState>('idle');
  const [framesLoadedCount, setFramesLoadedCount] = useState<number>(0);
  const [useVideoFallback, setUseVideoFallback] = useState<boolean>(false);

  // High-frequency refs (mutated at 60-120fps without triggering React re-renders)
  const framesRef = useRef<(FrameSource | null)[]>(Array(TOTAL_FRAMES).fill(null));
  const targetProgressRef = useRef<number>(0);
  const smoothedProgressRef = useRef<number>(0);
  const lastDrawnFrameRef = useRef<number>(-1);
  const activeIndexRef = useRef<number>(0);
  const showOpeningRef = useRef<boolean>(true);
  const showEndCtaRef = useRef<boolean>(false);
  const stateRef = useRef<ScrollVideoState>('idle');
  const chapterJumpLockRef = useRef<{ targetProgress: number; expiresAt: number } | null>(null);
  const prefersReducedMotionRef = useRef<boolean>(false);
  const canvasSizeRef = useRef<{ w: number; h: number }>({ w: 0, h: 0 });

  const computeScrollProgress = useCallback((): number => {
    const container = containerRef.current;
    if (!container) return 0;

    const rect = container.getBoundingClientRect();
    const stickyViewportHeight = Math.max(window.innerHeight - STICKY_HEADER_PX, 1);
    const scrollableDistance = Math.max(container.offsetHeight - stickyViewportHeight, 1);
    const scrolled = clamp(-rect.top + STICKY_HEADER_PX, 0, scrollableDistance);
    return clamp(scrolled / scrollableDistance, 0, 1);
  }, []);

  const findNearestLoadedFrame = useCallback((targetIdx: number): { idx: number; src: FrameSource } | null => {
    const frames = framesRef.current;
    const direct = frames[targetIdx];
    if (direct) return { idx: targetIdx, src: direct };

    for (let offset = 1; offset < TOTAL_FRAMES; offset += 1) {
      const right = targetIdx + offset;
      if (right < TOTAL_FRAMES && frames[right]) {
        return { idx: right, src: frames[right]! };
      }
      const left = targetIdx - offset;
      if (left >= 0 && frames[left]) {
        return { idx: left, src: frames[left]! };
      }
    }
    return null;
  }, []);

  const syncUiMilestones = useCallback((p: number) => {
    // 1. Compositor-only progress hairline update (0 React re-renders)
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${Math.max(0.03, p)})`;
    }

    // 2. Opening title visibility
    const nextOpening = p < OPENING_TITLE_THRESHOLD;
    if (nextOpening !== showOpeningRef.current) {
      showOpeningRef.current = nextOpening;
      setShowOpeningTitle(nextOpening);
    }

    // 3. Stage 04 completion CTA visibility
    const nextEndCta = p >= COMPLETION_PROGRESS;
    if (nextEndCta !== showEndCtaRef.current) {
      showEndCtaRef.current = nextEndCta;
      setShowEndCta(nextEndCta);
    }

    // 4. Scroll state
    const nextState: ScrollVideoState =
      p >= COMPLETION_PROGRESS ? 'complete' : p > 0.002 ? 'scrubbing' : 'idle';
    if (nextState !== stateRef.current) {
      stateRef.current = nextState;
      setScrollState(nextState);
    }

    // 5. Active chapter index (aligned to visual component entrances)
    let nextIdx = 0;
    for (let i = 0; i < VIDEO_CHAPTERS.length; i += 1) {
      const c = VIDEO_CHAPTERS[i];
      if (i === VIDEO_CHAPTERS.length - 1) {
        if (p >= c.startProgress) nextIdx = i;
      } else if (p >= c.startProgress && p < c.endProgress) {
        nextIdx = i;
        break;
      }
    }
    if (nextIdx !== activeIndexRef.current) {
      activeIndexRef.current = nextIdx;
      setActiveIndex(nextIdx);
    }
  }, []);

  // 1. Reduced-motion listener
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    prefersReducedMotionRef.current = mediaQuery.matches;
    const handleChange = (event: MediaQueryListEvent) => {
      prefersReducedMotionRef.current = event.matches;
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // 2. Progressive priority preloader decoding WebP frames into GPU ImageBitmaps
  useEffect(() => {
    let cancelled = false;
    const order = buildPriorityOrder(TOTAL_FRAMES);
    let cursor = 0;
    let loaded = 0;
    let firstFrameFailed = false;

    const loadSingleFrame = async (frameIdx: number) => {
      try {
        const res = await fetch(frameUrl(frameIdx), { cache: 'force-cache' });
        if (!res.ok) throw new Error('Frame fetch failed');
        const blob = await res.blob();

        let decoded: FrameSource;
        if (typeof window.createImageBitmap === 'function') {
          decoded = await window.createImageBitmap(blob);
        } else {
          const objectUrl = URL.createObjectURL(blob);
          decoded = await new Promise<HTMLImageElement>((resolve, reject) => {
            const img = new Image();
            img.onload = () => {
              URL.revokeObjectURL(objectUrl);
              resolve(img);
            };
            img.onerror = (err) => {
              URL.revokeObjectURL(objectUrl);
              reject(err);
            };
            img.src = objectUrl;
          });
        }

        if (cancelled) {
          if ('close' in decoded && typeof decoded.close === 'function') {
            decoded.close();
          }
          return;
        }

        framesRef.current[frameIdx] = decoded;
        loaded += 1;

        // Immediately force a redraw if frame 0 or current target frame just landed
        const currentTargetIdx = Math.round(smoothedProgressRef.current * (TOTAL_FRAMES - 1));
        if (frameIdx === 0 || Math.abs(frameIdx - currentTargetIdx) <= 4) {
          lastDrawnFrameRef.current = -1;
        }

        if (loaded === 1 || loaded % 24 === 0 || loaded === TOTAL_FRAMES) {
          setFramesLoadedCount(loaded);
        }
      } catch {
        if (frameIdx === 0 && !firstFrameFailed) {
          firstFrameFailed = true;
          if (!cancelled) setUseVideoFallback(true);
        }
      }
    };

    const CONCURRENCY = 6;
    const workers = Array.from({ length: CONCURRENCY }, async () => {
      while (!cancelled && cursor < order.length) {
        const nextIdx = order[cursor];
        cursor += 1;
        await loadSingleFrame(nextIdx);
      }
    });

    void Promise.all(workers);

    return () => {
      cancelled = true;
      framesRef.current.forEach((frame) => {
        if (frame && 'close' in frame && typeof frame.close === 'function') {
          frame.close();
        }
      });
      framesRef.current = Array(TOTAL_FRAMES).fill(null);
    };
  }, []);

  // 3. Canvas ResizeObserver (matches container DPR up to 2x for crisp edges without overdraw)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const updateCanvasSize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.max(1, Math.round(rect.width * dpr));
      const targetH = Math.max(1, Math.round(rect.height * dpr));

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
        canvasSizeRef.current = { w: targetW, h: targetH };
        lastDrawnFrameRef.current = -1;
      }
    };

    updateCanvasSize();
    const observer = new ResizeObserver(updateCanvasSize);
    if (canvas.parentElement) {
      observer.observe(canvas.parentElement);
    }
    window.addEventListener('resize', updateCanvasSize, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateCanvasSize);
    };
  }, []);

  // 4. Lightweight scroll listener (only records normalized progress; zero DOM/canvas work)
  useEffect(() => {
    const initial = computeScrollProgress();
    targetProgressRef.current = initial;
    smoothedProgressRef.current = initial;
    syncUiMilestones(initial);

    const onScroll = () => {
      const normalized = computeScrollProgress();
      const lock = chapterJumpLockRef.current;

      if (lock) {
        const arrived = Math.abs(normalized - lock.targetProgress) < 0.015;
        const expired = performance.now() > lock.expiresAt;
        if (!arrived && !expired) {
          return;
        }
        chapterJumpLockRef.current = null;
      }

      targetProgressRef.current = normalized;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [computeScrollProgress, syncUiMilestones]);

  // 5. Locked 60-120fps Canvas Render Loop
  useEffect(() => {
    if (useVideoFallback) return;

    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;

      const target = targetProgressRef.current;
      if (prefersReducedMotionRef.current) {
        smoothedProgressRef.current = target;
      } else {
        const alpha = 1 - Math.exp(-15 * dt);
        const diff = target - smoothedProgressRef.current;
        if (Math.abs(diff) < 0.0005) {
          smoothedProgressRef.current = target;
        } else {
          smoothedProgressRef.current += diff * alpha;
        }
      }

      const p = clamp(smoothedProgressRef.current, 0, 1);
      syncUiMilestones(p);

      const desiredIdx = clamp(Math.round(p * (TOTAL_FRAMES - 1)), 0, TOTAL_FRAMES - 1);
      const nearest = findNearestLoadedFrame(desiredIdx);

      if (nearest && nearest.idx !== lastDrawnFrameRef.current) {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d', { alpha: false });
        if (canvas && ctx) {
          drawCoverFrame(ctx, nearest.src, canvas.width, canvas.height);
          lastDrawnFrameRef.current = nearest.idx;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [findNearestLoadedFrame, syncUiMilestones, useVideoFallback]);

  const jumpToChapter = (chapterProgress: number) => {
    const container = containerRef.current;
    const clampedProg = clamp(chapterProgress, 0, 1);

    targetProgressRef.current = clampedProg;
    chapterJumpLockRef.current = {
      targetProgress: clampedProg,
      expiresAt: performance.now() + CHAPTER_LOCK_MS,
    };

    if (prefersReducedMotionRef.current) {
      smoothedProgressRef.current = clampedProg;
      syncUiMilestones(clampedProg);
    }

    if (container) {
      const containerTop = container.getBoundingClientRect().top + window.scrollY;
      const stickyViewportHeight = Math.max(window.innerHeight - STICKY_HEADER_PX, 1);
      const scrollableDistance = Math.max(container.offsetHeight - stickyViewportHeight, 1);
      const targetScrollY = Math.max(
        0,
        containerTop - STICKY_HEADER_PX + clampedProg * scrollableDistance
      );

      window.scrollTo({
        top: targetScrollY,
        behavior: prefersReducedMotionRef.current ? 'auto' : 'smooth',
      });
    }
  };

  const activeChapter = VIDEO_CHAPTERS[activeIndex] || VIDEO_CHAPTERS[0];

  return (
    <section
      id="experience"
      ref={containerRef}
      dir="ltr"
      data-video-state={scrollState}
      data-frames-loaded={`${framesLoadedCount}/${TOTAL_FRAMES}`}
      className="relative h-[260vh] md:h-[310vh] bg-[#171411]"
      aria-label="WOODERA interactive kitchen assembly"
    >
      <div className="sticky top-24 h-[calc(100vh-6rem)] w-full overflow-hidden">
        {/* Instant Frame-0 Base Image (Visible immediately before JS finishes decoding) */}
        <img
          src="/assets/frames/frame_001.webp"
          alt="WOODERA Olive Green & Walnut Kitchen"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Zero-Lag 24fps GPU Canvas Renderer */}
        {!useVideoFallback ? (
          <canvas
            ref={canvasRef}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <video
            src={BRAND_INFO.heroVideo}
            muted
            playsInline
            preload="auto"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}

        {/* Lightweight Edge-Only Scrims (Zero boxes blocking the center kitchen) */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/25" />

        {/* Opening Centered Minimal Typography (Fades immediately once scrolling begins) */}
        <div
          className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center transition-opacity duration-300 ${
            showOpeningTitle ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <p className="text-[11px] font-semibold tracking-[0.28em] text-white/85 uppercase drop-shadow-sm">
            {UI_COPY.videoHero.eyebrow}
          </p>
          <h1
            className="font-video-serif mt-3 max-w-3xl font-medium leading-[1.04] tracking-tight text-white drop-shadow-md"
            style={{ fontSize: 'clamp(2.5rem, 5.4vw, 4.75rem)', textWrap: 'balance' }}
          >
            {UI_COPY.videoHero.headline}
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/90 drop-shadow sm:text-base">
            {UI_COPY.videoHero.subline}
          </p>

          <button
            type="button"
            onClick={() => jumpToChapter(VIDEO_CHAPTERS[0].focusProgress)}
            className="pointer-events-auto mt-8 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-white/90 uppercase transition-colors hover:text-[#D96B27]"
          >
            <span>{UI_COPY.videoHero.scrollHint}</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Floating Editorial Chapter Text (Unboxed, Bottom-Left, Never Hides Kitchen) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 mx-auto flex max-w-7xl flex-col justify-end gap-5 px-4 pb-8 sm:px-6 md:flex-row md:items-end md:justify-between lg:px-8 lg:pb-10">
          <div
            className={`max-w-lg transition-opacity duration-300 ${
              showOpeningTitle ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#F2B585] uppercase drop-shadow-sm">
              {activeChapter.eyebrowEn}
            </p>
            <h2
              className="font-video-serif mt-1.5 font-medium leading-[1.08] text-white drop-shadow-md"
              style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3rem)' }}
            >
              {activeChapter.titleEn}
            </h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-white/90 drop-shadow">
              {activeChapter.captionEn}
            </p>
            {language === 'ar' && (
              <p className="mt-1 text-xs text-white/80 drop-shadow" dir="rtl">
                {activeChapter.captionAr}
              </p>
            )}
          </div>

          {/* Right Side: Start to kitchen CTA (after stage 04 finishes) + Chapter Index */}
          <div className="pointer-events-auto flex flex-col items-start gap-4 md:items-end">
            {showEndCta && (
              <button
                type="button"
                onClick={() => onNavigate('estimator')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#2D3A2E] px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase shadow-sm transition-colors hover:bg-[#D96B27] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>{UI_COPY.videoHero.ctaPrimary}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}

            <div className="flex items-center gap-4">
              {VIDEO_CHAPTERS.map((chapter, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => jumpToChapter(chapter.focusProgress)}
                    className={`border-b-2 pb-1 text-xs font-semibold tabular-nums transition-colors ${
                      isActive
                        ? 'border-[#D96B27] text-white'
                        : 'border-transparent text-white/60 hover:text-white'
                    }`}
                    aria-label={`Jump to stage ${chapter.index}: ${chapter.titleEn}`}
                  >
                    {chapter.index}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Compositor-Only Hairline Progress Indicator */}
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/15">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-[#D96B27] will-change-transform"
            style={{ transform: 'scaleX(0.03)' }}
          />
        </div>
      </div>
    </section>
  );
}
