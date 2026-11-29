import type {LanguageVersion} from '../i18n/translations';

type ThemeMode = 'dark' | 'light';

interface ThemeSquircleSwitchProps {
  theme: ThemeMode;
  onToggle: () => void;
  ariaLabel: string;
  toDarkTitle: string;
  toLightTitle: string;
}

interface LanguageOption {
  id: LanguageVersion;
  short: string;
}

interface LanguageSquircleSwitchProps {
  language: LanguageVersion;
  options: readonly LanguageOption[];
  onChange: (lang: LanguageVersion) => void;
}

/**
 * Pixel/dot-matrix crescent moon + shaded lunar disc + 3 stars
 * matching the glowing squircle toggle aesthetic.
 */
function DotMatrixMoonIcon({className = ''}: {className?: string}) {
  // 11x11 crisp pixel grid
  const brightMoonDots: [number, number][] = [
    [4, 2], [5, 2],
    [3, 3], [4, 3],
    [2, 4], [3, 4], [4, 4],
    [2, 5], [3, 5],
    [2, 6], [3, 6],
    [2, 7], [3, 7], [4, 7],
    [3, 8], [4, 8], [5, 8],
    [4, 9], [5, 9], [6, 9], [7, 9],
    [6, 8], [7, 8], [8, 8],
  ];

  const shadedDiscDots: [number, number][] = [
    [6, 2],
    [5, 3], [6, 3], [7, 3],
    [5, 4], [6, 4], [7, 4], [8, 4],
    [4, 5], [5, 5], [6, 5], [7, 5], [8, 5],
    [4, 6], [5, 6], [6, 6], [7, 6], [8, 6],
    [5, 7], [6, 7], [7, 7],
  ];

  const starDots: [number, number, number][] = [
    [9, 1, 0.9],
    [10, 2, 0.7],
    [8, 2, 0.45],
    [10, 0, 0.55],
  ];

  return (
    <svg
      viewBox="0 0 12 12"
      aria-hidden="true"
      className={className}
      shapeRendering="crispEdges"
    >
      {shadedDiscDots.map(([x, y]) => (
        <rect
          key={`s-${x}-${y}`}
          x={x + 0.15}
          y={y + 0.15}
          width={0.68}
          height={0.68}
          rx={0.18}
          fill="currentColor"
          opacity={0.28}
        />
      ))}
      {brightMoonDots.map(([x, y]) => (
        <rect
          key={`m-${x}-${y}`}
          x={x + 0.1}
          y={y + 0.1}
          width={0.78}
          height={0.78}
          rx={0.2}
          fill="currentColor"
          opacity={0.96}
        />
      ))}
      {starDots.map(([x, y, opacity]) => (
        <rect
          key={`st-${x}-${y}`}
          x={x + 0.15}
          y={y + 0.15}
          width={0.68}
          height={0.68}
          rx={0.2}
          fill="currentColor"
          opacity={opacity}
        />
      ))}
    </svg>
  );
}

/**
 * Matching pixel/dot-matrix sun icon for White / Light mode.
 */
function DotMatrixSunIcon({className = ''}: {className?: string}) {
  const coreDots: [number, number][] = [
    [4, 3], [5, 3], [6, 3], [7, 3],
    [3, 4], [4, 4], [5, 4], [6, 4], [7, 4], [8, 4],
    [3, 5], [4, 5], [5, 5], [6, 5], [7, 5], [8, 5],
    [3, 6], [4, 6], [5, 6], [6, 6], [7, 6], [8, 6],
    [3, 7], [4, 7], [5, 7], [6, 7], [7, 7], [8, 7],
    [4, 8], [5, 8], [6, 8], [7, 8],
  ];

  const rayDots: [number, number, number][] = [
    [5, 1, 0.9], [6, 1, 0.9],
    [5, 10, 0.9], [6, 10, 0.9],
    [1, 5, 0.9], [1, 6, 0.9],
    [10, 5, 0.9], [10, 6, 0.9],
    [2, 2, 0.72], [9, 2, 0.72],
    [2, 9, 0.72], [9, 9, 0.72],
  ];

  return (
    <svg
      viewBox="0 0 12 12"
      aria-hidden="true"
      className={className}
      shapeRendering="crispEdges"
    >
      {coreDots.map(([x, y]) => (
        <rect
          key={`c-${x}-${y}`}
          x={x + 0.12}
          y={y + 0.12}
          width={0.75}
          height={0.75}
          rx={0.2}
          fill="currentColor"
          opacity={0.96}
        />
      ))}
      {rayDots.map(([x, y, opacity]) => (
        <rect
          key={`r-${x}-${y}`}
          x={x + 0.15}
          y={y + 0.15}
          width={0.7}
          height={0.7}
          rx={0.2}
          fill="currentColor"
          opacity={opacity}
        />
      ))}
    </svg>
  );
}

export function ThemeSquircleSwitch({
  theme,
  onToggle,
  ariaLabel,
  toDarkTitle,
  toLightTitle,
}: ThemeSquircleSwitchProps) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={ariaLabel}
      title={isDark ? toLightTitle : toDarkTitle}
      dir="ltr"
      onClick={onToggle}
      className="glow-squircle-track group relative grid h-[36px] w-[70px] shrink-0 cursor-pointer grid-cols-2 items-center rounded-[14px] p-[3px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/70"
    >
      {/* Sliding glowing squircle glass keycap */}
      <span
        aria-hidden="true"
        className={`glow-squircle-thumb pointer-events-none absolute top-[3px] left-[3px] h-[30px] w-[32px] rounded-[10px] ${
          isDark ? 'translate-x-0' : 'translate-x-[32px]'
        }`}
      >
        <span className="glow-squircle-rim" />
      </span>

      {/* Left slot: Dark Mode (Moon + Stars) */}
      <span
        className={`relative z-10 flex h-full items-center justify-center transition-all duration-300 ${
          isDark
            ? 'text-white drop-shadow-[0_0_7px_rgba(199,210,254,0.85)]'
            : 'text-slate-400/75 group-hover:text-slate-600'
        }`}
      >
        <DotMatrixMoonIcon className="h-[18px] w-[18px]" />
      </span>

      {/* Right slot: White / Light Mode (Sun) */}
      <span
        className={`relative z-10 flex h-full items-center justify-center transition-all duration-300 ${
          !isDark
            ? 'text-amber-500 drop-shadow-[0_0_7px_rgba(245,158,11,0.45)]'
            : 'text-zinc-500/75 group-hover:text-zinc-300'
        }`}
      >
        <DotMatrixSunIcon className="h-[17px] w-[17px]" />
      </span>
    </button>
  );
}

export function LanguageSquircleSwitch({
  language,
  options,
  onChange,
}: LanguageSquircleSwitchProps) {
  const activeIndex = Math.max(
    0,
    options.findIndex((opt) => opt.id === language),
  );

  return (
    <div
      role="group"
      aria-label="Language version"
      dir="ltr"
      className="glow-squircle-track relative grid h-[36px] w-[108px] shrink-0 grid-cols-3 items-center rounded-[14px] p-[3px]"
    >
      {/* Sliding glowing squircle glass keycap */}
      <span
        aria-hidden="true"
        style={{
          transform: `translate3d(${activeIndex * 34}px, 0, 0)`,
        }}
        className="glow-squircle-thumb pointer-events-none absolute top-[3px] left-[3px] h-[30px] w-[34px] rounded-[10px]"
      >
        <span className="glow-squircle-rim" />
      </span>

      {options.map((opt) => {
        const isSelected = language === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.id)}
            aria-pressed={isSelected}
            className={`font-display relative z-10 flex h-[30px] cursor-pointer items-center justify-center rounded-[10px] text-[11px] font-bold tracking-[0.06em] whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/70 ${
              isSelected
                ? 'text-slate-950 dark:text-white dark:drop-shadow-[0_0_8px_rgba(199,210,254,0.85)]'
                : 'text-slate-500 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-200'
            }`}
          >
            {opt.short}
          </button>
        );
      })}
    </div>
  );
}
