import {useEffect, useRef, useState} from 'react';

interface PreloaderProps {
  portraitReady: boolean;
  onRevealStart: () => void;
  onComplete: () => void;
}

const TOTAL_ASSETS = 4;
const PORTRAIT_ASSET_SRC = '/assets/aistudio/port_folo_22b07a24.jpeg';

function getStageLabel(progress: number): string {
  if (progress >= 99.5) return 'Ready';
  if (progress >= 68) return 'Preparing interface...';
  if (progress >= 30) return 'Loading visual assets...';
  return 'Initializing environment...';
}

export default function Preloader({
  portraitReady,
  onRevealStart,
  onComplete,
}: PreloaderProps) {
  const [displayPercent, setDisplayPercent] = useState(0);
  const [loadedAssets, setLoadedAssets] = useState(0);
  const [hudFading, setHudFading] = useState(false);
  const [curtainsOpen, setCurtainsOpen] = useState(false);

  const barRef = useRef<HTMLDivElement>(null);
  const portraitReadyRef = useRef(portraitReady);
  const onRevealStartRef = useRef(onRevealStart);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    portraitReadyRef.current = portraitReady;
  }, [portraitReady]);

  useEffect(() => {
    onRevealStartRef.current = onRevealStart;
    onCompleteRef.current = onComplete;
  }, [onRevealStart, onComplete]);

  useEffect(() => {
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const reducedMotionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    );

    if (reducedMotionQuery.matches) {
      setLoadedAssets(TOTAL_ASSETS);
      setDisplayPercent(100);
      if (barRef.current) {
        barRef.current.style.transform = 'scaleX(1)';
      }
      setHudFading(true);
      setCurtainsOpen(true);
      onRevealStartRef.current();
      const quickDone = window.setTimeout(() => {
        document.body.style.overflow = prevBodyOverflow;
        document.documentElement.style.overflow = prevHtmlOverflow;
        onCompleteRef.current();
      }, 120);
      return () => {
        window.clearTimeout(quickDone);
        document.body.style.overflow = prevBodyOverflow;
        document.documentElement.style.overflow = prevHtmlOverflow;
      };
    }

    let cancelled = false;
    let fontsLoaded = false;
    let imageLoaded = false;
    let domLoaded = document.readyState === 'complete';

    const onDomLoad = () => {
      domLoaded = true;
    };
    if (!domLoaded) {
      window.addEventListener('load', onDomLoad, {once: true});
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready
        .then(() => {
          fontsLoaded = true;
        })
        .catch(() => {
          fontsLoaded = true;
        });
    } else {
      fontsLoaded = true;
    }

    const probeImg = new Image();
    probeImg.onload = () => {
      imageLoaded = true;
    };
    probeImg.onerror = () => {
      imageLoaded = true;
    };
    probeImg.src = PORTRAIT_ASSET_SRC;
    if (probeImg.complete) {
      imageLoaded = true;
    }

    const startTime = performance.now();
    // Minimum smooth pacing (~1.65s) so 000% -> 100% glides visibly at 60fps
    const minPacingMs = 1650;
    const safetyCapMs = 3400;

    let current = 0;
    let lastShownPct = -1;
    let lastShownAssets = -1;
    let rafId = 0;
    let hudFadeTimer = 0;
    let curtainTimer = 0;
    let completeTimer = 0;
    let finished = false;

    const tick = (now: number) => {
      if (cancelled || finished) return;

      const elapsed = now - startTime;
      const pacingRatio = Math.min(elapsed / minPacingMs, 1);

      const realCompletedCount =
        (domLoaded ? 1 : 0) +
        (fontsLoaded ? 1 : 0) +
        (imageLoaded ? 1 : 0) +
        (portraitReadyRef.current ? 1 : 0);

      // Gate reported asset count cleanly against minimum pacing so it steps 0 -> 4 smoothly
      const pacedCap = Math.floor(pacingRatio * TOTAL_ASSETS);
      const effectiveAssets =
        elapsed >= safetyCapMs
          ? TOTAL_ASSETS
          : Math.min(realCompletedCount, pacedCap);

      if (effectiveAssets !== lastShownAssets) {
        lastShownAssets = effectiveAssets;
        setLoadedAssets(effectiveAssets);
      }

      const allReady =
        (realCompletedCount === TOTAL_ASSETS && elapsed >= minPacingMs) ||
        elapsed >= safetyCapMs;

      const realRatio = realCompletedCount / TOTAL_ASSETS;
      const target = allReady
        ? 100
        : Math.min(96, Math.min(realRatio * 100, pacingRatio * 96));

      // 60fps linear interpolation (lerp)
      current += (target - current) * 0.08;
      if (allReady && 100 - current < 0.35) {
        current = 100;
      }

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, current / 100)).toFixed(4)})`;
      }

      const roundedPct = Math.min(100, Math.round(current));
      if (roundedPct !== lastShownPct) {
        lastShownPct = roundedPct;
        setDisplayPercent(roundedPct);
      }

      if (allReady && current >= 100) {
        finished = true;
        setLoadedAssets(TOTAL_ASSETS);
        setDisplayPercent(100);
        if (barRef.current) {
          barRef.current.style.transform = 'scaleX(1)';
        }

        // Brief beat at 100% Ready -> fade foreground HUD -> split curtains vertically
        hudFadeTimer = window.setTimeout(() => {
          if (cancelled) return;
          setHudFading(true);
        }, 220);

        curtainTimer = window.setTimeout(() => {
          if (cancelled) return;
          setCurtainsOpen(true);
          onRevealStartRef.current();
        }, 520);

        completeTimer = window.setTimeout(() => {
          if (cancelled) return;
          document.body.style.overflow = prevBodyOverflow;
          document.documentElement.style.overflow = prevHtmlOverflow;
          onCompleteRef.current();
        }, 1420);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      window.removeEventListener('load', onDomLoad);
      if (rafId) window.cancelAnimationFrame(rafId);
      if (hudFadeTimer) window.clearTimeout(hudFadeTimer);
      if (curtainTimer) window.clearTimeout(curtainTimer);
      if (completeTimer) window.clearTimeout(completeTimer);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, []);

  const paddedPercent = String(displayPercent).padStart(3, '0');
  const stageText = getStageLabel(displayPercent);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading portfolio: ${displayPercent}%`}
      dir="ltr"
      className="fixed inset-0 z-[120] h-screen w-screen overflow-hidden select-none"
      style={{
        pointerEvents: curtainsOpen ? 'none' : 'auto',
      }}
    >
      {/* Top Curtain */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1/2 border-b will-change-transform"
        style={{
          background: 'linear-gradient(180deg, #07020d 0%, #170626 100%)',
          borderColor: 'rgba(217, 70, 239, 0.24)',
          transform: curtainsOpen ? 'translate3d(0, -100%, 0)' : 'translate3d(0, 0, 0)',
          transition: 'transform 880ms cubic-bezier(0.76, 0, 0.24, 1)',
        }}
      />

      {/* Bottom Curtain */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/2 border-t will-change-transform"
        style={{
          background: 'linear-gradient(180deg, #1a062c 0%, #11041d 60%, #05010a 100%)',
          borderColor: 'rgba(217, 70, 239, 0.24)',
          transform: curtainsOpen ? 'translate3d(0, 100%, 0)' : 'translate3d(0, 0, 0)',
          transition: 'transform 880ms cubic-bezier(0.76, 0, 0.24, 1)',
        }}
      />

      {/* Foreground Obsidian-to-Violet Preloader HUD */}
      <div
        className={`relative z-10 flex h-full w-full flex-col justify-between px-5 py-6 text-[#fafafa] transition-opacity duration-300 ease-out sm:px-10 sm:py-8 ${
          hudFading ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {/* 1. Top Row */}
        <div
          className="flex items-center justify-between gap-4 border-b pb-4 text-[11px] font-medium tracking-[0.18em] uppercase"
          style={{borderColor: 'rgba(217, 70, 239, 0.22)'}}
        >
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e879f9] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#e879f9]" />
            </span>
            <span className="font-display text-[#fafafa]">PORTFOLIO SYSTEM</span>
          </div>

          <span className="font-display text-[#e9d5ff]/80 tabular-nums">
            {loadedAssets} / {TOTAL_ASSETS} ASSETS
          </span>
        </div>

        {/* 2. Center Stage Card matching the Obsidian-to-Magenta Gradient Reference */}
        <div className="mx-auto flex w-full max-w-[460px] items-center justify-center py-4">
          <div
            className="relative flex min-h-[370px] w-full flex-col justify-between overflow-hidden rounded-[30px] border border-white/15 p-7 shadow-[0_24px_80px_rgba(168,85,247,0.36),inset_0_-1.5px_0_rgba(245,208,254,0.85),inset_0_1px_0_rgba(255,255,255,0.16)] sm:min-h-[410px] sm:p-9"
            style={{
              background:
                'radial-gradient(118% 112% at 88% 96%, #e879f9 0%, #a21caf 22%, #6b21a8 44%, #1e0b36 72%, #07030d 95%)',
            }}
          >
            {/* Subtle luminous bottom edge rim sheen */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-gradient-to-r from-white/30 via-[#fae8ff] to-white/75"
            />

            {/* Top Card Header: HARÉIS Wordmark + Live Stage */}
            <div className="flex items-center justify-between gap-3">
              <span className="font-display text-base font-semibold tracking-[0.22em] text-white uppercase drop-shadow-[0_0_12px_rgba(245,208,254,0.6)] sm:text-lg">
                HARÉIS
              </span>

              <span className="font-display text-[11px] font-medium tracking-[0.14em] text-[#e9d5ff]/85 uppercase">
                {displayPercent >= 100 ? 'Ready' : 'Loading'}
              </span>
            </div>

            {/* Middle Card Content: Bold MADE BY HARIS + Stage Copy + Counter + 2px ScaleX Bar */}
            <div className="my-auto py-6">
              <h2 className="font-display text-3xl leading-tight font-bold tracking-tight text-white uppercase sm:text-4xl">
                MADE BY HARIS
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#e9d5ff]/80">
                {stageText}
              </p>

              <div className="mt-7 flex items-baseline justify-between gap-4">
                <p className="font-display text-5xl leading-none font-bold tracking-tight text-white tabular-nums sm:text-6xl">
                  {paddedPercent}%
                </p>
                <span className="font-display text-xs font-medium tracking-[0.12em] text-[#f5d0fe]/80 uppercase tabular-nums">
                  {loadedAssets}/{TOTAL_ASSETS}
                </span>
              </div>

              <div
                className="mt-4 h-[2px] w-full overflow-hidden rounded-full"
                style={{backgroundColor: 'rgba(255, 255, 255, 0.18)'}}
              >
                <div
                  ref={barRef}
                  className="h-full w-full origin-left bg-gradient-to-r from-[#f0abfc] via-[#ffffff] to-[#f5d0fe] will-change-transform"
                  style={{transform: 'scaleX(0)'}}
                />
              </div>
            </div>

            {/* Bottom Card Footer echoing "Learn More ->" */}
            <div className="flex items-center justify-between text-xs font-semibold tracking-[0.04em] text-white/95">
              <span className="font-display inline-flex items-center gap-1.5">
                <span>HARÉIS Portfolio</span>
                <span aria-hidden="true">→</span>
              </span>
            </div>
          </div>
        </div>

        {/* 3. Bottom Row */}
        <div
          className="flex items-center justify-between gap-4 border-t pt-4 text-[11px] font-medium tracking-[0.18em] text-[#e9d5ff]/70 uppercase"
          style={{borderColor: 'rgba(217, 70, 239, 0.22)'}}
        >
          <span className="font-display">INTERACTIVE EXPERIENCE</span>
        </div>
      </div>
    </div>
  );
}
