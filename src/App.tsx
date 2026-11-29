/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Mail,
  Printer,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import CrystalParticles from './components/CrystalParticles';
import Preloader from './components/Preloader';
import {
  LanguageSquircleSwitch,
  ThemeSquircleSwitch,
} from './components/SquircleSwitchers';
import {
  LOCALES,
  type ChannelId,
  type LanguageId,
  type LanguageVersion,
  type NavSection,
  type NavTarget,
  type ProjectTabId,
} from './i18n/translations';
import {removeWhiteBackgroundToBlobUrl} from './utils/removeWhiteBackground';

type ThemeMode = 'dark' | 'light';

interface ContactChannel {
  id: ChannelId;
  value: string;
  href: string;
  external?: boolean;
}

const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'email',
    value: 'officialharisdev@gmail.com',
    href: 'mailto:officialharisdev@gmail.com',
  },
  {
    id: 'linkedin',
    value: 'haris-s-514553430',
    href: 'https://www.linkedin.com/in/haris-s-514553430/',
    external: true,
  },
  {
    id: 'hackerrank',
    value: 'officialharisdev',
    href: 'https://www.hackerrank.com/profile/officialharisdev',
    external: true,
  },
  {
    id: 'github',
    value: 'HarisStack-dev',
    href: 'https://github.com/HarisStack-dev/HarisStack-dev',
    external: true,
  },
];

const PORTRAIT_PHOTO_SRC = `${import.meta.env.BASE_URL}assets/aistudio/port_folo_22b07a24.jpeg`;

const TAPE_SEGMENTS_PRIMARY = [
  {tag: 'HTML', label: 'HyperText Markup Language'},
  {tag: 'CSS', label: 'Cascading Style Sheets'},
  {tag: 'JS', label: 'JavaScript'},
];

const TAPE_SEGMENTS_SECONDARY = [
  'HyperText Markup Language (HTML)',
  'Cascading Style Sheets (CSS)',
  'JavaScript',
];

interface HackerRankBadge {
  id: LanguageId;
  name: string;
  stars: number;
  points: number;
  solved: number;
  url: string;
}

const HACKERRANK_PROFILE_URL =
  'https://www.hackerrank.com/profile/officialharisdev';

const HACKERRANK_BADGES: HackerRankBadge[] = [
  {
    id: 'java',
    name: 'Java',
    stars: 1,
    points: 28,
    solved: 4,
    url: HACKERRANK_PROFILE_URL,
  },
  {
    id: 'python',
    name: 'Python',
    stars: 1,
    points: 45,
    solved: 5,
    url: HACKERRANK_PROFILE_URL,
  },
  {
    id: 'c',
    name: 'C Language',
    stars: 1,
    points: 15,
    solved: 3,
    url: HACKERRANK_PROFILE_URL,
  },
];

const DEVELOPER_PROFILE = {
  fullName: 'Haris S',
  institution: 'Velammal College of Engineering & Technology',
  location: 'Madurai, Tamil Nadu, India',
  languagesAndTools:
    'HTML · CSS · JavaScript · Python · Java · C · Git · VS Code',
};

const SECONDARY_REPO_URL =
  'https://github.com/HarisStack-dev/perfume-brand-webpage';
const GITHUB_REPO_URL = 'https://github.com/HarisStack-dev/HarisStack-dev';

const LANGUAGE_SWITCHER_OPTIONS: {id: LanguageVersion; short: string}[] = [
  {id: 'en', short: 'EN'},
  {id: 'de', short: 'DE'},
  {id: 'ar', short: 'AR'},
];

function ChannelSymbol({
  id,
  tone = 'auto',
  size = 'sm',
}: {
  id: ChannelId;
  tone?: 'auto' | 'light';
  size?: 'sm' | 'md';
}) {
  const dim = size === 'md' ? 'h-5 w-5' : 'h-4 w-4';

  switch (id) {
    case 'email':
      // Official multi-color Gmail M logo
      return (
        <svg
          viewBox="0 0 24 24"
          className={`${dim} shrink-0`}
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M2.25 6.8v10.45A1.75 1.75 0 0 0 4 19h2.75v-8.15L2.25 6.8z"
            fill="#4285F4"
          />
          <path
            d="M21.75 6.8v10.45A1.75 1.75 0 0 1 20 19h-2.75v-8.15l4.5-4.05z"
            fill="#34A853"
          />
          <path
            d="M17.25 10.85V5.75L12 9.7 6.75 5.75v5.1L12 14.8l5.25-3.95z"
            fill="#EA4335"
          />
          <path
            d="M17.25 5.75v5.1l4.5-4.05V6.1A2.1 2.1 0 0 0 18.4 4.4l-1.15.85v.5z"
            fill="#FBBC05"
          />
          <path
            d="M2.25 6.8l4.5 4.05v-5.1L5.6 4.4A2.1 2.1 0 0 0 2.25 6.1v.7z"
            fill="#C5221F"
          />
        </svg>
      );
    case 'linkedin':
      // Official LinkedIn brand square logo
      return (
        <svg
          viewBox="0 0 24 24"
          className={`${dim} shrink-0`}
          fill="none"
          aria-hidden="true"
        >
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#0A66C2" />
          <path
            d="M7.5 10.25H5v8.25h2.5v-8.25zm-1.25-4a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0-2.9zM19 13.7c0-2.4-1.28-3.68-3.25-3.68-1.42 0-2.18.78-2.55 1.38v-1.15h-2.45c.03.75 0 8.25 0 8.25h2.45v-4.6c0-.25.02-.5.1-.68.2-.5.66-1.02 1.44-1.02 1.02 0 1.46.77 1.46 1.9v4.4H19v-4.8z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'hackerrank':
      // Official HackerRank dark badge with white H + emerald green (#00EA64) block
      return (
        <svg
          viewBox="0 0 24 24"
          className={`${dim} shrink-0`}
          fill="none"
          aria-hidden="true"
        >
          <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#0E141E" />
          <path
            d="M6.2 6.8h2.25v4.1h3.1V6.8h2.25v10.4h-2.25v-4.25h-3.1v4.25H6.2V6.8z"
            fill="#FFFFFF"
          />
          <rect x="14.9" y="13.2" width="3.3" height="4" rx="0.4" fill="#00EA64" />
        </svg>
      );
    case 'github':
      // Official GitHub Octocat mark
      return (
        <svg
          viewBox="0 0 24 24"
          className={`${dim} shrink-0 ${
            tone === 'light'
              ? 'text-[#181717]'
              : 'text-[#181717] dark:text-white'
          }`}
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
      );
  }
}

function LanguageSymbol({
  id,
  size = 'sm',
}: {
  id: LanguageId;
  size?: 'sm' | 'md';
}) {
  const dim = size === 'md' ? 'h-5 w-5' : 'h-4 w-4';
  switch (id) {
    case 'java':
      return (
        <svg
          viewBox="0 0 24 24"
          className={`${dim} shrink-0`}
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M10.5 3.5c1.1 1.1-.9 2.2.4 3.4M13.8 2.5c1.2 1.2-.8 2.6.5 3.8"
            stroke="#EA580C"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M6.5 9.5h9.5v4.2a4.75 4.75 0 0 1-9.5 0V9.5z"
            fill="#3B82F6"
            fillOpacity="0.22"
            stroke="#2563EB"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M16 10.5h1.5a2 2 0 0 1 0 4H16"
            stroke="#2563EB"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M5 19.5c3.5 1 9.5 1 13 0"
            stroke="#EA580C"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'python':
      return (
        <svg
          viewBox="0 0 24 24"
          className={`${dim} shrink-0`}
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M11.9 3C8.5 3 8.8 4.5 8.8 4.5v2h3.3v.8H6.9S4.5 7 4.5 10.6c0 3.6 2.1 3.4 2.1 3.4h1.3v-1.7s-.1-2.1 2-2.1h3.5s2 .1 2-1.9V4.9S15.7 3 11.9 3zm-1.6 1.2a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5z"
            fill="#0284C7"
          />
          <path
            d="M12.1 21c3.4 0 3.1-1.5 3.1-1.5v-2h-3.3v-.8h5.2s2.4.3 2.4-3.3c0-3.6-2.1-3.4-2.1-3.4h-1.3v1.7s.1 2.1-2 2.1h-3.5s-2-.1-2 1.9v3.4S8.3 21 12.1 21zm1.6-1.2a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5z"
            fill="#EAB308"
          />
        </svg>
      );
    case 'c':
      return (
        <svg
          viewBox="0 0 24 24"
          className={`${dim} shrink-0`}
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 2.5l8.2 4.75v9.5L12 21.5l-8.2-4.75v-9.5L12 2.5z"
            fill="#2563EB"
            stroke="#60A5FA"
            strokeWidth="1.2"
          />
          <path
            d="M15.4 9.4a4.2 4.2 0 1 0 0 5.2"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const project1CardRef = useRef<HTMLDivElement>(null);
  const project2CardRef = useRef<HTMLDivElement>(null);

  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = window.localStorage.getItem('hareis-theme');
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
    } catch {
      // Ignore storage access errors
    }
    return 'dark';
  });

  const [language, setLanguage] = useState<LanguageVersion>(() => {
    try {
      const saved = window.localStorage.getItem('hareis-lang');
      if (saved === 'en' || saved === 'de' || saved === 'ar') {
        return saved;
      }
    } catch {
      // Ignore storage access errors
    }
    return 'en';
  });

  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [pendingScrollId, setPendingScrollId] = useState<string | null>(null);
  const [activeProjectTab, setActiveProjectTab] =
    useState<ProjectTabId>('overview');
  const [showAllProjectTabs, setShowAllProjectTabs] = useState(true);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [resumeDownloaded, setResumeDownloaded] = useState(false);
  const [processedPortraitUrl, setProcessedPortraitUrl] = useState<string | null>(
    null,
  );
  const [photoError, setPhotoError] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  const [copiedId, setCopiedId] = useState<ChannelId | null>(null);
  const [draftCopied, setDraftCopied] = useState(false);
  const [preloaderVisible, setPreloaderVisible] = useState(true);
  const [preloaderRunId, setPreloaderRunId] = useState(0);
  const [heroRevealed, setHeroRevealed] = useState(false);

  const t = LOCALES[language];

  const handleReplayPreloader = () => {
    window.scrollTo({top: 0, behavior: 'instant'});
    setActiveSection('home');
    setResumeOpen(false);
    setHeroRevealed(false);
    setPreloaderRunId((id) => id + 1);
    setPreloaderVisible(true);
  };

  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem('hareis-theme', theme);
    } catch {
      // Ignore storage write errors
    }
  }, [theme]);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = language;
    html.dir = t.dir;
    try {
      window.localStorage.setItem('hareis-lang', language);
    } catch {
      // Ignore storage write errors
    }
  }, [language, t.dir]);

  useEffect(() => {
    let cancelled = false;
    let objectUrl: string | null = null;

    removeWhiteBackgroundToBlobUrl(PORTRAIT_PHOTO_SRC)
      .then((url) => {
        if (cancelled) {
          URL.revokeObjectURL(url);
          return;
        }
        objectUrl = url;
        setProcessedPortraitUrl(url);
      })
      .catch(() => {
        if (!cancelled) {
          setPhotoError(true);
        }
      });

    return () => {
      cancelled = true;
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    if (activeSection !== 'home') {
      el.style.setProperty('--hero-progress', '0');
      el.style.setProperty('--tape-progress', '0');
      el.style.setProperty('--page2-progress', '1');
      project1CardRef.current?.style.setProperty('--project-progress', '1');
      project2CardRef.current?.style.setProperty('--project-progress', '1');
      return;
    }

    const reducedMotionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    );
    let p1Current = 0;
    let p2Current = 0;
    let p1Target = 0;
    let p2Target = 0;
    let lerpRafId = 0;
    let scrollRafId = 0;

    const computeCardTarget = (cardEl: HTMLDivElement | null, vh: number) => {
      if (!cardEl) return 1;
      const rect = cardEl.getBoundingClientRect();
      const startY = vh * 0.96;
      const endY = vh * 0.34;
      const raw = (startY - rect.top) / Math.max(startY - endY, 1);
      return Math.min(Math.max(raw, 0), 1);
    };

    const runLerp = () => {
      lerpRafId = 0;
      if (reducedMotionQuery.matches) {
        p1Current = 1;
        p2Current = 1;
      } else {
        p1Current += (p1Target - p1Current) * 0.14;
        p2Current += (p2Target - p2Current) * 0.14;
        if (Math.abs(p1Target - p1Current) < 0.002) p1Current = p1Target;
        if (Math.abs(p2Target - p2Current) < 0.002) p2Current = p2Target;
      }

      project1CardRef.current?.style.setProperty(
        '--project-progress',
        p1Current.toFixed(4),
      );
      project2CardRef.current?.style.setProperty(
        '--project-progress',
        p2Current.toFixed(4),
      );

      if (
        !reducedMotionQuery.matches &&
        (Math.abs(p1Target - p1Current) > 0.002 ||
          Math.abs(p2Target - p2Current) > 0.002)
      ) {
        lerpRafId = window.requestAnimationFrame(runLerp);
      }
    };

    const updateProgress = () => {
      scrollRafId = 0;
      const vh = Math.max(window.innerHeight, 1);
      const y = window.scrollY;
      const heroProgress = Math.min(Math.max(y / (vh * 0.72), 0), 1);
      const tapeProgress = Math.min(Math.max(y / (vh * 1.45), 0), 1.5);
      const page2Progress = Math.min(
        Math.max((y - vh * 0.35) / (vh * 0.55), 0),
        1,
      );

      el.style.setProperty('--hero-progress', heroProgress.toFixed(4));
      el.style.setProperty('--tape-progress', tapeProgress.toFixed(4));
      el.style.setProperty('--page2-progress', page2Progress.toFixed(4));

      p1Target = computeCardTarget(project1CardRef.current, vh);
      p2Target = computeCardTarget(project2CardRef.current, vh);

      if (!lerpRafId) {
        lerpRafId = window.requestAnimationFrame(runLerp);
      }
    };

    const handleScroll = () => {
      if (!scrollRafId) {
        scrollRafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', handleScroll, {passive: true});
    window.addEventListener('resize', handleScroll, {passive: true});

    return () => {
      if (scrollRafId) window.cancelAnimationFrame(scrollRafId);
      if (lerpRafId) window.cancelAnimationFrame(lerpRafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [activeSection]);

  useEffect(() => {
    if (activeSection !== 'home') return;

    const projectsEl = document.getElementById('home-projects');
    if (!projectsEl) return;

    const targets = Array.from(
      projectsEl.querySelectorAll<HTMLElement>('[data-scroll-reveal]'),
    );
    if (targets.length === 0) return;

    const reducedMotionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    );
    if (reducedMotionQuery.matches || typeof IntersectionObserver === 'undefined') {
      targets.forEach((node) => {
        node.dataset.revealed = 'true';
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const target = entry.target as HTMLElement;
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * 0.92) {
            target.dataset.revealed = 'true';
            observer.unobserve(target);
          }
        });
      },
      {
        rootMargin: '0px 0px -6% 0px',
        threshold: 0.06,
      },
    );

    const vh = window.innerHeight;
    targets.forEach((node) => {
      const rect = node.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0 && rect.top < vh * 0.94) {
        node.dataset.revealed = 'true';
      } else if (node.dataset.revealed !== 'true') {
        observer.observe(node);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [activeSection, language, showAllProjectTabs, activeProjectTab]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const reducedMotionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    );
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const tick = () => {
      rafId = 0;
      currentX += (targetX - currentX) * 0.1;
      currentY += (targetY - currentY) * 0.1;

      el.style.setProperty('--cursor-tilt-x', currentX.toFixed(4));
      el.style.setProperty('--cursor-tilt-y', currentY.toFixed(4));

      if (
        Math.abs(targetX - currentX) > 0.002 ||
        Math.abs(targetY - currentY) > 0.002
      ) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const scheduleTick = () => {
      if (!rafId && !reducedMotionQuery.matches) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || reducedMotionQuery.matches) return;
      const w = Math.max(window.innerWidth, 1);
      const h = Math.max(window.innerHeight, 1);
      targetX = (e.clientX / w - 0.5) * 2;
      targetY = (e.clientY / h - 0.5) * 2;
      scheduleTick();
    };

    const resetTilt = () => {
      targetX = 0;
      targetY = 0;
      scheduleTick();
    };

    window.addEventListener('pointermove', handlePointerMove, {passive: true});
    window.addEventListener('blur', resetTilt);
    document.addEventListener('mouseleave', resetTilt);

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('blur', resetTilt);
      document.removeEventListener('mouseleave', resetTilt);
    };
  }, []);

  useEffect(() => {
    if (!resumeOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setResumeOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [resumeOpen]);

  useEffect(() => {
    if (!pendingScrollId || activeSection !== 'home') return;
    const frameId = window.requestAnimationFrame(() => {
      const target = document.getElementById(pendingScrollId);
      if (target) {
        target.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
      setPendingScrollId(null);
    });
    return () => window.cancelAnimationFrame(frameId);
  }, [activeSection, pendingScrollId]);

  const scrollToHomeSection = (elementId: string) => {
    setResumeOpen(false);
    setFormError('');
    if (activeSection === 'home') {
      const target = document.getElementById(elementId);
      if (target) {
        target.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
    } else {
      setActiveSection('home');
      setPendingScrollId(elementId);
    }
  };

  const handleNavClick = (target: NavTarget) => {
    if (target === 'projects') {
      scrollToHomeSection('home-projects');
      return;
    }

    if (target === 'home' && activeSection === 'home') {
      window.scrollTo({top: 0, behavior: 'smooth'});
    } else {
      window.scrollTo({top: 0, behavior: 'instant'});
    }
    setActiveSection(target);
    setPendingScrollId(null);
    setResumeOpen(false);
    setFormError('');
  };

  const handleDownloadResume = () => {
    const html = `<!doctype html>
<html lang="${language}" dir="${t.dir}">
<head>
  <meta charset="utf-8" />
  <title>HARÉIS — ${DEVELOPER_PROFILE.fullName} · ${t.resumeModal.title}</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; color: #0f172a; max-width: 760px; margin: 40px auto; padding: 0 24px; line-height: 1.6; }
    h1 { margin: 0; font-size: 28px; letter-spacing: 0.14em; }
    .role { margin: 4px 0 4px; color: #0369a1; font-weight: 600; font-size: 15px; }
    .meta { margin: 0 0 14px; color: #475569; font-size: 13px; }
    .links { display: flex; flex-wrap: wrap; gap: 16px; font-size: 13px; color: #334155; border-bottom: 1px solid #cbd5e1; padding-bottom: 16px; margin-bottom: 24px; }
    .links a { color: #0f172a; text-decoration: none; }
    h2 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; color: #475569; margin: 24px 0 8px; }
    .project-block { margin-bottom: 14px; }
    .project-title { font-weight: 600; color: #0f172a; margin: 0; }
    .project-meta { font-size: 13px; color: #0369a1; margin: 2px 0 6px; }
    ul { margin: 8px 0 0; padding-inline-start: 18px; }
  </style>
</head>
<body>
  <h1>HARÉIS (${DEVELOPER_PROFILE.fullName})</h1>
  <p class="role">${t.resumeModal.title}</p>
  <p class="meta">${DEVELOPER_PROFILE.institution} · ${DEVELOPER_PROFILE.location}</p>
  <div class="links">
    <span>${t.contact.channelLabels.email}: officialharisdev@gmail.com</span>
    <a href="https://www.linkedin.com/in/haris-s-514553430/">LinkedIn: haris-s-514553430</a>
    <a href="https://www.hackerrank.com/profile/officialharisdev">HackerRank: officialharisdev</a>
    <a href="https://github.com/HarisStack-dev/HarisStack-dev">GitHub: HarisStack-dev</a>
  </div>
  <h2>${t.resumeModal.summaryHeading}</h2>
  <p>${t.about.bioPrefix} ${t.about.bioRole} ${t.resumeModal.summarySuffix}</p>
  <h2>${t.resumeModal.toolkitHeading}</h2>
  <ul>
    ${t.coreStack.pillars
      .map(
        (pillar) =>
          `<li><strong>${pillar.acronym} (${pillar.fullForm})</strong> — ${pillar.summary}</li>`,
      )
      .join('\n    ')}
    <li><strong>${t.about.languagesAndToolsLabel}</strong> — ${DEVELOPER_PROFILE.languagesAndTools}</li>
  </ul>
  <h2>${t.resumeModal.hackerRankHeading}</h2>
  <ul>
    ${HACKERRANK_BADGES.map(
      (b) =>
        `<li><strong>${b.name}</strong> — ${t.coreStack.languageCategory} · ${b.stars} ${t.about.starLabel} (${b.points} ${t.about.ptsLabel}, ${b.solved} ${t.about.solvedLabel})</li>`,
    ).join('\n    ')}
  </ul>
  <h2>${t.resumeModal.projectsHeading}</h2>
  <div class="project-block">
    <p class="project-title">${t.featuredProject.title}</p>
    <p class="project-meta">${t.featuredProject.stackSummary}</p>
    <p>${t.featuredProject.description}</p>
  </div>
  <div class="project-block">
    <p class="project-title">${t.secondaryProject.title}</p>
    <p class="project-meta">${t.secondaryProject.stackSummary} · ${SECONDARY_REPO_URL}</p>
    <p>${t.secondaryProject.description}</p>
  </div>
</body>
</html>`;

    const blob = new Blob([html], {type: 'text/html;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `HAREIS_Resume_${language.toUpperCase()}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 5000);
    setResumeDownloaded(true);
    window.setTimeout(() => {
      setResumeDownloaded(false);
    }, 2500);
  };

  const handlePrintResume = () => {
    window.print();
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormError(t.contact.missingFieldsError);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError(t.contact.invalidEmailError);
      return;
    }

    setFormError('');
    setSubmitted(true);
  };

  const handleResetForm = () => {
    setName('');
    setEmail('');
    setMessage('');
    setSubmitted(false);
    setDraftCopied(false);
    setFormError('');
  };

  const handleCopyDraft = async () => {
    const draftText = `From: ${name.trim()} <${email.trim()}>\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(draftText);
      setDraftCopied(true);
      window.setTimeout(() => setDraftCopied(false), 2000);
    } catch {
      setDraftCopied(false);
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || 'Visitor'}`,
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
    );
    return `mailto:officialharisdev@gmail.com?subject=${subject}&body=${body}`;
  };

  const handleCopyChannel = async (channel: ContactChannel) => {
    try {
      await navigator.clipboard.writeText(channel.value);
      setCopiedId(channel.id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === channel.id ? null : current));
      }, 2000);
    } catch {
      setCopiedId(null);
    }
  };

  const navItems: {id: NavTarget; label: string}[] = [
    {id: 'home', label: t.nav.home},
    {id: 'projects', label: t.nav.projects},
    {id: 'contact', label: t.nav.contact},
    {id: 'about', label: t.nav.about},
  ];

  const handleGlassPointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--card-mx', `${x.toFixed(1)}px`);
    e.currentTarget.style.setProperty('--card-my', `${y.toFixed(1)}px`);
  };

  const cardSurfaceClass =
    'glass-interactive relative w-full overflow-hidden rounded-2xl border border-slate-200/90 bg-white/88 p-8 shadow-[0_18px_45px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:p-10 dark:border-white/20 dark:bg-transparent dark:bg-gradient-to-b dark:from-white/[0.12] dark:via-white/[0.06] dark:to-white/[0.02] dark:shadow-[0_20px_50px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.22)]';

  const cardSpecularLine = (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/60 to-transparent dark:via-white/55"
    />
  );

  const channelAccentClasses: Record<ChannelId, string> = {
    email:
      'border-slate-200/90 bg-white dark:border-white/20 dark:bg-white/95',
    linkedin:
      'border-blue-200/90 bg-white dark:border-blue-400/30 dark:bg-white/[0.08]',
    hackerrank:
      'border-emerald-200/90 bg-white dark:border-emerald-400/25 dark:bg-white/[0.08]',
    github:
      'border-slate-200/90 bg-white dark:border-white/20 dark:bg-white/[0.08]',
  };

  const renderContactCard = (idPrefix: string, headingTag: 'h1' | 'h2') => {
    const Heading = headingTag;
    return (
      <div className={cardSurfaceClass} onPointerMove={handleGlassPointerMove}>
        {cardSpecularLine}
        <div>
          <p className="text-xs font-medium tracking-[0.02em] text-sky-700 dark:text-sky-200/80">
            {t.contact.eyebrow}
          </p>
          <Heading className="font-display mt-2 text-3xl font-semibold tracking-tight text-slate-950 [text-wrap:balance] dark:text-white">
            {t.contact.heading}
          </Heading>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {t.contact.subtitle}
          </p>
        </div>

        {/* Interactive Social & Contact Channel Grid */}
        <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {CONTACT_CHANNELS.map((channel) => {
            const isCopied = copiedId === channel.id;
            const channelLabel = t.contact.channelLabels[channel.id];
            const channelDesc = t.contact.channelDescriptions[channel.id];
            return (
              <div
                key={channel.id}
                onPointerMove={handleGlassPointerMove}
                className="glass-interactive relative flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200/90 bg-slate-50/75 p-4 transition-colors duration-150 hover:border-slate-300 hover:bg-white dark:border-white/15 dark:bg-white/[0.04] dark:hover:border-white/30 dark:hover:bg-white/[0.08]"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${channelAccentClasses[channel.id]}`}
                      >
                        <ChannelSymbol id={channel.id} size="md" />
                      </span>
                      <div>
                        <p className="font-display text-sm font-semibold text-slate-950 dark:text-white">
                          {channelLabel}
                        </p>
                        <p className="text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                          {channelDesc}
                        </p>
                      </div>
                    </div>
                  </div>

                  <a
                    href={channel.href}
                    target={channel.external ? '_blank' : undefined}
                    rel={channel.external ? 'noopener noreferrer' : undefined}
                    dir="ltr"
                    className="mt-3 block truncate text-xs font-medium text-sky-700 transition-colors hover:text-slate-950 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600/40 dark:text-sky-200 dark:hover:text-white dark:focus-visible:ring-sky-200/60"
                  >
                    {channel.value}
                  </a>
                </div>

                <div className="mt-3.5 flex items-center gap-2 border-t border-slate-200/80 pt-3 dark:border-white/10">
                  <a
                    href={channel.href}
                    target={channel.external ? '_blank' : undefined}
                    rel={channel.external ? 'noopener noreferrer' : undefined}
                    className="inline-flex h-7 flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-300/90 bg-white px-2.5 text-xs font-medium text-slate-800 whitespace-nowrap transition-colors duration-150 hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600/40 dark:border-white/15 dark:bg-white/[0.08] dark:text-slate-100 dark:hover:bg-white/[0.16] dark:hover:text-white dark:focus-visible:ring-sky-200/60"
                  >
                    <span>
                      {channel.external ? t.contact.open : t.contact.compose}
                    </span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopyChannel(channel)}
                    aria-label={`${t.contact.copy} ${channelLabel}`}
                    className="inline-flex h-7 shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-slate-300/90 bg-white px-2.5 text-xs font-medium text-slate-700 whitespace-nowrap transition-colors duration-150 hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600/40 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:bg-white/[0.14] dark:hover:text-white dark:focus-visible:ring-sky-200/60"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                        <span className="text-emerald-700 dark:text-emerald-300">
                          {t.contact.copied}
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>{t.contact.copy}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {submitted ? (
          <div className="mt-7 rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-white/12 dark:bg-white/[0.05]">
            <p className="font-display text-base font-semibold text-slate-950 dark:text-white">
              {t.contact.readyTitle}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {t.contact.readyBodyPrefix} {name.trim()}.{' '}
              {t.contact.readyBodySuffix}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={buildMailtoHref()}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-slate-950 px-4 text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600/40 dark:bg-white dark:text-slate-950 dark:hover:bg-sky-50 dark:focus-visible:ring-sky-200/60"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{t.contact.openEmailApp}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyDraft}
                className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 whitespace-nowrap transition-colors duration-150 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600/40 dark:border-white/20 dark:bg-white/[0.08] dark:text-slate-100 dark:hover:bg-white/[0.15] dark:focus-visible:ring-sky-200/60"
              >
                {draftCopied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span>{t.contact.draftCopied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>{t.contact.copyDraft}</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleResetForm}
                className="inline-flex h-10 cursor-pointer items-center px-2 text-sm font-medium text-sky-700 whitespace-nowrap transition-colors hover:text-slate-950 hover:underline dark:text-sky-200 dark:hover:text-white"
              >
                {t.contact.sendAnother}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 space-y-4" noValidate>
            <div>
              <label
                htmlFor={`${idPrefix}-name`}
                className="block text-xs font-medium tracking-[0.01em] text-slate-700 dark:text-slate-200"
              >
                {t.contact.nameLabel}
              </label>
              <input
                id={`${idPrefix}-name`}
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.contact.namePlaceholder}
                className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-4 text-sm text-slate-950 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none dark:border-white/15 dark:bg-black/35 dark:text-white dark:placeholder:text-slate-400 dark:focus:border-sky-200/70"
              />
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-email`}
                className="block text-xs font-medium tracking-[0.01em] text-slate-700 dark:text-slate-200"
              >
                {t.contact.emailLabel}
              </label>
              <input
                id={`${idPrefix}-email`}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.contact.emailPlaceholder}
                className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-4 text-sm text-slate-950 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none dark:border-white/15 dark:bg-black/35 dark:text-white dark:placeholder:text-slate-400 dark:focus:border-sky-200/70"
              />
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-message`}
                className="block text-xs font-medium tracking-[0.01em] text-slate-700 dark:text-slate-200"
              >
                {t.contact.messageLabel}
              </label>
              <textarea
                id={`${idPrefix}-message`}
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.contact.messagePlaceholder}
                className="mt-1.5 w-full resize-none rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-950 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none dark:border-white/15 dark:bg-black/35 dark:text-white dark:placeholder:text-slate-400 dark:focus:border-sky-200/70"
              />
            </div>

            {formError && (
              <p
                role="alert"
                className="text-xs font-medium text-rose-600 dark:text-rose-300"
              >
                {formError}
              </p>
            )}

            <div className="pt-2">
              <button
                type="submit"
                className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-slate-950 px-5 text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600/40 sm:w-auto dark:bg-white dark:text-slate-950 dark:hover:bg-sky-50 dark:focus-visible:ring-sky-200/60"
              >
                <Send className="h-4 w-4" />
                <span>{t.contact.sendButton}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    );
  };

  const renderAboutCard = (headingTag: 'h1' | 'h2') => {
    const Heading = headingTag;
    return (
      <div className={cardSurfaceClass} onPointerMove={handleGlassPointerMove}>
        {cardSpecularLine}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium tracking-[0.02em] text-sky-700 dark:text-sky-200/80">
          <span>{DEVELOPER_PROFILE.fullName}</span>
          <span aria-hidden="true">·</span>
          <span>{t.about.educationValue}</span>
          <span aria-hidden="true">·</span>
          <span>{DEVELOPER_PROFILE.location}</span>
        </div>
        <Heading className="font-display mt-2 text-3xl font-semibold tracking-tight text-slate-950 [text-wrap:balance] sm:text-4xl dark:text-white">
          {t.about.heading}
        </Heading>
        <p className="mt-4 text-base leading-relaxed tracking-[0.01em] text-slate-700 dark:text-slate-200">
          {t.about.bioPrefix}{' '}
          <strong className="font-semibold text-slate-950 dark:text-white">
            {t.about.bioRole}
          </strong>{' '}
          {t.about.bioSuffix}
        </p>
        <p className="mt-3 text-sm font-medium text-sky-700 dark:text-sky-200">
          {t.about.creationNote}
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 border-t border-slate-200 pt-6 sm:grid-cols-3 dark:border-white/12">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t.about.roleTargetLabel}
            </p>
            <p className="mt-1 text-sm font-medium text-slate-950 dark:text-white">
              {t.about.roleTargetValue}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t.about.educationLabel}
            </p>
            <p className="mt-1 text-sm font-medium text-slate-950 dark:text-white">
              {t.about.educationValue}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t.about.availabilityLabel}
            </p>
            <p className="mt-1 text-sm font-medium text-slate-950 dark:text-white">
              {t.about.availabilityValue}
            </p>
          </div>
        </div>

        <div className="mt-6 border-t border-slate-200 pt-5 dark:border-white/10">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t.about.languagesAndToolsLabel}
          </p>
          <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium text-slate-900 dark:text-sky-100">
            <span className="inline-flex items-center gap-1.5">
              <LanguageSymbol id="java" />
              <span>Java</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <LanguageSymbol id="python" />
              <span>Python</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <LanguageSymbol id="c" />
              <span>C</span>
            </span>
            <span className="text-slate-400" aria-hidden="true">
              ·
            </span>
            <span className="text-slate-700 dark:text-slate-200">
              HTML · CSS · JavaScript · Git · VS Code
            </span>
          </div>
        </div>

        <div className="mt-6 border-t border-slate-200 pt-5 dark:border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {t.about.hackerRankLabel}
            </p>
            <a
              href={HACKERRANK_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="inline-flex items-center gap-1 text-xs font-medium text-sky-700 transition-colors hover:text-slate-950 hover:underline dark:text-sky-200 dark:hover:text-white"
            >
              <span>@officialharisdev</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-3 divide-y divide-slate-200 border-y border-slate-200 dark:divide-white/10 dark:border-white/10">
            {HACKERRANK_BADGES.map((badge) => (
              <div
                key={badge.name}
                className="flex flex-wrap items-center justify-between gap-3 py-2.5 text-sm"
              >
                <div className="flex items-center gap-2.5">
                  <LanguageSymbol id={badge.id} />
                  <span className="font-display font-semibold text-slate-950 dark:text-white">
                    {badge.name}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {t.coreStack.languageCategory}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs font-medium text-sky-700 tabular-nums dark:text-sky-200/90">
                  <span>
                    {badge.stars} {t.about.starLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {badge.points} {t.about.ptsLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {badge.solved} {t.about.solvedLabel}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-6 dark:border-white/10">
          <button
            type="button"
            onClick={() => scrollToHomeSection('home-projects')}
            className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-lg bg-slate-950 px-4 text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600/40 dark:bg-white dark:text-slate-950 dark:hover:bg-sky-50 dark:focus-visible:ring-sky-200/60"
          >
            <span>{t.about.viewFeaturedProject}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setResumeOpen(true)}
            className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-900 whitespace-nowrap transition-colors duration-150 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600/40 dark:border-white/20 dark:bg-white/[0.08] dark:text-slate-100 dark:hover:bg-white/[0.15] dark:hover:text-white dark:focus-visible:ring-sky-200/60"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>{t.about.openResume}</span>
          </button>
        </div>
      </div>
    );
  };

  return (
    <div
      ref={rootRef}
      dir={t.dir}
      className="relative min-h-screen w-full overflow-x-hidden bg-gradient-to-b from-[#ffffff] via-[#f8fafc] to-[#eef4ff] text-slate-900 selection:bg-sky-600 selection:text-white dark:from-[#09254a] dark:via-[#041020] dark:to-[#010306] dark:text-slate-50 dark:selection:bg-sky-300 dark:selection:text-slate-950"
    >
      <CrystalParticles theme={theme} />

      {/* Dark Editorial Split-Curtain Preloader */}
      {preloaderVisible && (
        <Preloader
          key={preloaderRunId}
          portraitReady={Boolean(processedPortraitUrl) || photoError}
          onRevealStart={() => setHeroRevealed(true)}
          onComplete={() => setPreloaderVisible(false)}
        />
      )}

      {/* Portrait photo with white background keyed cleanly onto the UI background */}
      {!photoError && processedPortraitUrl && (
        <div
          aria-hidden={activeSection !== 'home'}
          className={`portrait-blend-bottom pointer-events-none fixed right-0 bottom-3 z-[1] flex items-end justify-end transition-opacity duration-200 sm:bottom-5 lg:bottom-7 ${
            activeSection === 'home'
              ? 'portrait-scroll-fade'
              : 'opacity-20 sm:opacity-35'
          }`}
        >
          <img
            src={processedPortraitUrl}
            alt="Portrait"
            onError={() => setPhotoError(true)}
            className="h-[78vh] w-auto max-w-none object-contain object-right-bottom select-none sm:h-[96vh] lg:h-[106vh] lg:max-h-[980px]"
          />
        </div>
      )}

      {/* Top Header: HARÉIS start + Center Liquid Glass Nav + End Theme & Language Switch */}
      <header className="fixed inset-x-0 top-[22px] z-50 px-3 sm:top-[28px] sm:px-8">
        <div className="mx-auto flex w-full max-w-[1380px] flex-wrap items-center justify-between gap-2.5 md:flex-nowrap xl:relative xl:justify-center">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="font-display shrink-0 cursor-pointer text-sm font-semibold tracking-[0.2em] text-slate-900 transition-colors duration-150 hover:text-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600/50 sm:text-base dark:text-sky-100 dark:hover:text-white dark:focus-visible:ring-sky-200/70 xl:absolute xl:start-0"
          >
            HARÉIS
          </button>

          {/* Language (EN / DE / AR) + White/Dark Mode Glowing Squircle Switchers */}
          <div className="flex shrink-0 items-center gap-2 md:order-3 xl:absolute xl:end-0">
            <LanguageSquircleSwitch
              language={language}
              options={LANGUAGE_SWITCHER_OPTIONS}
              onChange={setLanguage}
            />

            <ThemeSquircleSwitch
              theme={theme}
              onToggle={() =>
                setTheme((curr) => (curr === 'dark' ? 'light' : 'dark'))
              }
              ariaLabel={
                theme === 'dark' ? t.themeLabels.toLight : t.themeLabels.toDark
              }
              toDarkTitle={t.themeLabels.toDark}
              toLightTitle={t.themeLabels.toLight}
            />
          </div>

          <div className="relative order-3 flex w-full justify-center md:order-2 md:w-auto">
            {/* Subtle refractive light directly behind the bar */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-6 -inset-y-2 rounded-full bg-gradient-to-r from-sky-400/15 via-blue-300/20 to-indigo-400/15 blur-xl dark:from-sky-400/20 dark:via-blue-300/25 dark:to-indigo-400/20"
            />

            <nav
              aria-label="Primary navigation"
              className="relative flex items-center gap-0.5 overflow-hidden rounded-xl border border-slate-200/90 bg-white/85 px-1 py-[3px] shadow-[0_10px_30px_rgba(15,23,42,0.08),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl backdrop-saturate-150 sm:gap-1.5 sm:px-1.5 dark:border-white/25 dark:bg-transparent dark:bg-gradient-to-b dark:from-white/[0.18] dark:via-white/[0.08] dark:to-white/[0.04] dark:shadow-[0_14px_38px_rgba(0,0,0,0.55),0_2px_10px_rgba(14,116,214,0.22),inset_0_1px_0_rgba(255,255,255,0.48),inset_0_-1px_0_rgba(255,255,255,0.1)]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/50 to-transparent dark:via-white/65"
              />

              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`font-display relative flex h-[24px] shrink-0 cursor-pointer items-center justify-center rounded-lg px-2.5 text-[11px] font-medium leading-none tracking-[0.01em] whitespace-nowrap transition-all duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600/50 sm:px-3.5 sm:text-[13px] dark:focus-visible:ring-sky-200/70 ${
                      isActive
                        ? 'border border-slate-900 bg-slate-950 text-white shadow-sm dark:border-white/25 dark:bg-transparent dark:bg-gradient-to-b dark:from-white/[0.26] dark:to-white/[0.11] dark:shadow-[0_2px_10px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.55)]'
                        : 'border border-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-200/90 dark:hover:border-white/15 dark:hover:bg-white/[0.1] dark:hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3 bottom-[2px] h-[1.5px] rounded-full bg-sky-400 dark:bg-sky-200 dark:shadow-[0_0_6px_rgba(186,230,253,0.75)]"
                      />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      {activeSection === 'home' ? (
        <main className="relative z-10 w-full">
          {/* Page 1 */}
          <section
            aria-label={t.nav.home}
            className="mx-auto flex min-h-screen w-full max-w-[1380px] flex-col justify-between px-5 pt-32 pb-10 sm:px-8 sm:pt-28 sm:pb-12"
          >
            <div className="hero-scroll-fade flex flex-1 flex-col items-start justify-start pt-6 sm:justify-center sm:pt-0 sm:-translate-y-12 lg:-translate-y-16">
              <div className="hero-cursor-shift max-w-xl text-start">
                <p
                  style={{transitionDelay: heroRevealed ? '80ms' : '0ms'}}
                  className={`hero-stagger-item font-display text-base font-medium tracking-[0.04em] text-sky-700 sm:text-lg lg:text-xl dark:text-sky-100 ${
                    heroRevealed
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-6 opacity-0'
                  }`}
                >
                  {t.hero.eyebrow}
                </p>
                <h1
                  style={{transitionDelay: heroRevealed ? '170ms' : '0ms'}}
                  className={`hero-stagger-item font-display mt-1.5 text-3xl font-semibold tracking-tight text-slate-950 [text-wrap:balance] sm:text-4xl lg:text-5xl dark:text-sky-100 ${
                    heroRevealed
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-6 opacity-0'
                  }`}
                >
                  {t.hero.title}
                </h1>
                <p
                  style={{transitionDelay: heroRevealed ? '260ms' : '0ms'}}
                  className={`hero-stagger-item mt-4 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300/95 ${
                    heroRevealed
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-6 opacity-0'
                  }`}
                >
                  {t.hero.lead}
                </p>
              </div>
            </div>

            <div
              style={{transitionDelay: heroRevealed ? '340ms' : '0ms'}}
              className={`hero-scroll-fade hero-stagger-item flex flex-wrap items-center justify-between gap-3 ${
                heroRevealed
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-6 opacity-0'
              }`}
            >
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="font-display inline-flex h-10 shrink-0 cursor-pointer items-center gap-2.5 rounded-xl bg-slate-950 px-4 text-xs font-semibold tracking-[0.08em] uppercase text-white whitespace-nowrap shadow-[0_12px_30px_rgba(15,23,42,0.18)] transition-colors duration-150 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600/50 dark:bg-white dark:text-slate-950 dark:shadow-[0_12px_32px_rgba(0,0,0,0.45)] dark:hover:bg-sky-50 dark:focus-visible:ring-sky-200/80"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.hero.resume}</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadResume}
                  className="font-display inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white/85 px-4 text-xs font-semibold tracking-[0.08em] uppercase text-slate-900 whitespace-nowrap backdrop-blur-xl transition-colors duration-150 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600/50 dark:border-white/25 dark:bg-white/[0.1] dark:text-white dark:hover:bg-white/[0.18] dark:focus-visible:ring-sky-200/80"
                >
                  {resumeDownloaded ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-300"
                        aria-hidden="true"
                      />
                      <span>{t.hero.downloaded}</span>
                    </>
                  ) : (
                    <>
                      <Download
                        className="h-3.5 w-3.5 text-sky-700 dark:text-sky-100"
                        aria-hidden="true"
                      />
                      <span>{t.hero.downloadResume}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => scrollToHomeSection('home-projects')}
                  className="font-display inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 px-2 text-xs font-medium tracking-[0.06em] uppercase text-sky-700 whitespace-nowrap transition-colors duration-150 hover:text-slate-950 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600/50 dark:text-sky-100/85 dark:hover:text-white dark:focus-visible:ring-sky-200/80"
                >
                  <span>{t.hero.featuredProject}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleReplayPreloader}
                className="font-display inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300/90 bg-white/85 px-3 text-[11px] font-semibold tracking-[0.06em] uppercase text-slate-800 whitespace-nowrap shadow-sm backdrop-blur-xl transition-colors duration-150 hover:bg-white hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600/50 dark:border-white/20 dark:bg-[#09090b]/75 dark:text-sky-100 dark:hover:border-white/35 dark:hover:bg-[#09090b]/90 dark:focus-visible:ring-sky-200/80"
              >
                <RotateCcw className="h-3.5 w-3.5 text-sky-600 dark:text-[#38bdf8]" aria-hidden="true" />
                <span>Replay Preloader</span>
              </button>
            </div>
          </section>

          {/* Scroll-driven Kinetic Tape Transition */}
          <div
            aria-hidden="true"
            dir="ltr"
            className="relative z-20 -mt-6 w-full overflow-hidden py-8 select-none sm:-mt-10 sm:py-12"
          >
            {/* Upper crossing glass tape band */}
            <div className="relative -mx-[8vw] -rotate-2 border-y border-slate-200/90 bg-white/88 py-3 shadow-[0_12px_32px_rgba(15,23,42,0.08)] backdrop-blur-2xl dark:border-white/25 dark:bg-transparent dark:bg-gradient-to-b dark:from-white/[0.17] dark:via-[#0b2a54]/85 dark:to-[#041020]/95 dark:shadow-[0_14px_38px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.42)]">
              <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/60 to-transparent dark:via-white/60" />
              <div className="tape-scroll-left w-max">
                <div className="tape-marquee-left flex w-max items-center">
                  {[0, 1, 2, 3].map((repeatIndex) => (
                    <div
                      key={repeatIndex}
                      className="flex shrink-0 items-center"
                    >
                      {TAPE_SEGMENTS_PRIMARY.map((item) => (
                        <span
                          key={`${repeatIndex}-${item.tag}`}
                          className="font-display inline-flex items-center gap-3 px-6 text-sm font-medium tracking-[0.03em] whitespace-nowrap text-slate-900 sm:px-8 sm:text-base dark:text-sky-100"
                        >
                          <span className="font-semibold tracking-[0.08em] text-sky-700 dark:text-sky-200">
                            {item.tag}
                          </span>
                          <span className="text-slate-400 dark:text-white/35">
                            —
                          </span>
                          <span>{item.label}</span>
                          <span className="pl-3 text-sky-600/45 dark:text-sky-200/45">
                            /
                          </span>
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Lower crossing tape band */}
            <div className="relative -mx-[8vw] -mt-2 rotate-2 border-y border-slate-200/80 bg-slate-100/90 py-3 shadow-[0_10px_28px_rgba(15,23,42,0.06)] backdrop-blur-2xl dark:border-white/20 dark:bg-transparent dark:bg-gradient-to-b dark:from-white/[0.11] dark:via-[#061830]/90 dark:to-[#010306]/95 dark:shadow-[0_14px_38px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.28)]">
              <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-200/50 to-transparent dark:via-white/45" />
              <div className="tape-scroll-right w-max">
                <div className="tape-marquee-right flex w-max items-center">
                  {[0, 1, 2, 3].map((repeatIndex) => (
                    <div
                      key={repeatIndex}
                      className="flex shrink-0 items-center"
                    >
                      {TAPE_SEGMENTS_SECONDARY.map((label) => (
                        <span
                          key={`${repeatIndex}-${label}`}
                          className="font-display inline-flex items-center gap-4 px-6 text-sm font-medium tracking-[0.03em] whitespace-nowrap text-slate-700 sm:px-8 sm:text-base dark:text-slate-200/90"
                        >
                          <span>{label}</span>
                          <span className="pl-2 text-sky-600/40 dark:text-sky-200/40">
                            /
                          </span>
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Page 2: Core Stack + Java, Python & C with symbols */}
          <section
            id="page-2"
            aria-label={t.coreStack.eyebrow}
            className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1380px] flex-col justify-center px-5 py-24 sm:px-8 lg:py-28"
          >
            <div className="stack-card-reveal w-full max-w-5xl">
              <p className="font-display text-sm font-medium tracking-[0.06em] uppercase text-sky-700 sm:text-base dark:text-sky-200/80">
                {t.coreStack.eyebrow}
              </p>
              <h2 className="font-display mt-1.5 text-3xl font-semibold tracking-tight text-slate-950 [text-wrap:balance] sm:text-4xl lg:text-5xl dark:text-sky-100">
                {t.coreStack.heading}
              </h2>

              <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
                {t.coreStack.pillars.map((pillar) => (
                  <article
                    key={pillar.acronym}
                    onPointerMove={handleGlassPointerMove}
                    className="glass-interactive relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/88 p-7 shadow-[0_16px_40px_rgba(15,23,42,0.07)] backdrop-blur-xl transition-all duration-200 hover:border-slate-300 hover:bg-white dark:border-white/20 dark:bg-transparent dark:bg-gradient-to-b dark:from-white/[0.12] dark:via-white/[0.06] dark:to-white/[0.02] dark:shadow-[0_20px_50px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.26)] dark:hover:border-white/35 dark:hover:bg-white/[0.1]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/60 to-transparent dark:via-white/55"
                    />
                    <p className="font-display text-xs font-semibold tracking-[0.08em] uppercase text-sky-700 dark:text-sky-200/85">
                      {pillar.acronym}
                    </p>
                    <h3 className="font-display mt-3 text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl dark:text-sky-100">
                      {pillar.fullForm}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {pillar.summary}
                    </p>
                  </article>
                ))}
              </div>

              {/* Programming Languages with Symbols: Java, Python, C */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {HACKERRANK_BADGES.map((badge) => (
                  <div
                    key={badge.id}
                    onPointerMove={handleGlassPointerMove}
                    className="glass-interactive relative flex items-center justify-between gap-3 overflow-hidden rounded-2xl border border-slate-200/90 bg-white/88 px-5 py-4 shadow-[0_12px_30px_rgba(15,23,42,0.06)] backdrop-blur-xl dark:border-white/20 dark:bg-transparent dark:bg-gradient-to-b dark:from-white/[0.1] dark:via-white/[0.05] dark:to-white/[0.02] dark:shadow-[0_14px_36px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.2)]"
                  >
                    <div className="flex items-center gap-3">
                      <LanguageSymbol id={badge.id} size="md" />
                      <div>
                        <p className="font-display text-sm font-semibold text-slate-950 dark:text-white">
                          {badge.name}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {t.coreStack.languageCategory}
                        </p>
                      </div>
                    </div>
                    <p className="text-xs font-medium text-sky-700 tabular-nums dark:text-sky-200/90">
                      {badge.stars}
                      {t.coreStack.starUnit} · {badge.solved}{' '}
                      {t.coreStack.solvedLabel}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Featured Projects Showcase */}
          <section
            id="home-projects"
            aria-label={t.nav.projects}
            className="relative z-10 mx-auto flex w-full max-w-[1380px] scroll-mt-28 flex-col items-center justify-center px-5 pt-4 pb-14 sm:px-8 lg:pb-16"
          >
            <div className="w-full max-w-3xl">
              <div
                ref={project1CardRef}
                className={`${cardSurfaceClass} project-scroll-card`}
                onPointerMove={handleGlassPointerMove}
              >
                {cardSpecularLine}

                <div
                  data-scroll-reveal
                  className="scroll-expand-item flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium tracking-[0.02em] text-sky-700 dark:text-sky-200/80"
                >
                  <span>{t.featuredProject.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t.featuredProject.discipline}</span>
                </div>

                <h2
                  data-scroll-reveal
                  style={{transitionDelay: '60ms'}}
                  className="scroll-expand-item font-display mt-2 text-3xl font-semibold tracking-tight text-slate-950 [text-wrap:balance] sm:text-4xl dark:text-white"
                >
                  {t.featuredProject.title}
                </h2>

                <p
                  data-scroll-reveal
                  style={{transitionDelay: '110ms'}}
                  className="scroll-expand-item mt-2 text-xs font-medium tracking-[0.02em] text-slate-500 dark:text-slate-300/90"
                >
                  {t.featuredProject.stackSummary}
                </p>

                <p
                  data-scroll-reveal
                  style={{transitionDelay: '150ms'}}
                  className="scroll-expand-item mt-4 text-base leading-relaxed tracking-[0.01em] text-slate-700 dark:text-slate-200"
                >
                  {t.featuredProject.description}
                </p>

                <div
                  data-scroll-reveal
                  className="scroll-expand-line mt-6 h-px w-full bg-slate-200 dark:bg-white/10"
                />
                <div className="grid grid-cols-1 gap-x-6 gap-y-4 py-5 sm:grid-cols-3">
                  {[
                    {
                      label: t.featuredProject.specs.uiLabel,
                      value: t.featuredProject.specs.uiValue,
                    },
                    {
                      label: t.featuredProject.specs.pipelineLabel,
                      value: t.featuredProject.specs.pipelineValue,
                    },
                    {
                      label: t.featuredProject.specs.interactionLabel,
                      value: t.featuredProject.specs.interactionValue,
                    },
                    {
                      label: t.featuredProject.specs.loaderLabel,
                      value: t.featuredProject.specs.loaderValue,
                    },
                    {
                      label: t.featuredProject.specs.cursorLabel,
                      value: t.featuredProject.specs.cursorValue,
                    },
                    {
                      label: t.featuredProject.specs.exportLabel,
                      value: t.featuredProject.specs.exportValue,
                    },
                  ].map((spec, idx) => (
                    <div
                      key={spec.label}
                      data-scroll-reveal
                      style={{transitionDelay: `${idx * 45}ms`}}
                      className="scroll-expand-item"
                    >
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {spec.label}
                      </p>
                      <p className="mt-1 text-sm font-medium text-slate-950 dark:text-white">
                        {spec.value}
                      </p>
                    </div>
                  ))}
                </div>
                <div
                  data-scroll-reveal
                  className="scroll-expand-line h-px w-full bg-slate-200 dark:bg-white/10"
                />

                {/* Interactive architecture inspection tabs + Expand All toggle */}
                <div
                  data-scroll-reveal
                  style={{transitionDelay: '80ms'}}
                  className="scroll-expand-item mt-6 flex flex-wrap items-center justify-between gap-2"
                >
                  <div
                    role="tablist"
                    aria-label={t.featuredProject.title}
                    className="flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-100 p-1.5 dark:bg-black/30"
                  >
                    {t.featuredProject.tabs.map((tab) => {
                      const isSelected =
                        !showAllProjectTabs && activeProjectTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          onClick={() => {
                            setShowAllProjectTabs(false);
                            setActiveProjectTab(tab.id);
                          }}
                          className={`font-display shrink-0 cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600/40 dark:focus-visible:ring-sky-200/70 ${
                            isSelected
                              ? 'bg-slate-950 text-white shadow-sm dark:bg-white dark:text-slate-950'
                              : 'text-slate-600 hover:bg-slate-200/70 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/[0.08] dark:hover:text-white'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowAllProjectTabs((curr) => !curr)}
                    aria-pressed={showAllProjectTabs}
                    className={`font-display shrink-0 cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600/40 dark:focus-visible:ring-sky-200/70 ${
                      showAllProjectTabs
                        ? 'border-slate-900 bg-slate-950 text-white dark:border-white/30 dark:bg-white dark:text-slate-950'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 hover:text-slate-950 dark:border-white/20 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:bg-white/[0.14]'
                    }`}
                  >
                    {showAllProjectTabs
                      ? t.featuredProject.tabbedViewLabel
                      : t.featuredProject.expandAllLabel}
                  </button>
                </div>

                <div>
                  {t.featuredProject.tabs.map((sectionTab) => {
                    const isOpen =
                      showAllProjectTabs || activeProjectTab === sectionTab.id;
                    return (
                      <div
                        key={sectionTab.id}
                        role="tabpanel"
                        aria-hidden={!isOpen}
                        data-open={isOpen ? 'true' : 'false'}
                        className="project-accordion"
                      >
                        <div className="project-accordion-inner">
                          <div
                            data-scroll-reveal
                            className="scroll-expand-item flex flex-wrap items-baseline justify-between gap-2"
                          >
                            <p className="font-display text-sm font-semibold tracking-tight text-sky-800 dark:text-sky-100">
                              {showAllProjectTabs
                                ? `${sectionTab.label} — ${sectionTab.headline}`
                                : sectionTab.headline}
                            </p>
                          </div>
                          <div className="mt-2.5 divide-y divide-slate-200 border-y border-slate-200 dark:divide-white/10 dark:border-white/10">
                            {sectionTab.highlights.map((item, idx) => (
                              <div
                                key={item.label}
                                data-scroll-reveal
                                style={{transitionDelay: `${idx * 55}ms`}}
                                className="scroll-expand-item py-3.5"
                              >
                                <p className="text-xs font-semibold tracking-[0.02em] text-sky-700 dark:text-sky-200">
                                  {item.label}
                                </p>
                                <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                                  {item.detail}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div
                  data-scroll-reveal
                  style={{transitionDelay: '90ms'}}
                  className="scroll-expand-item mt-7 flex flex-wrap items-center gap-3"
                >
                  <button
                    type="button"
                    onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
                    className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-lg bg-slate-950 px-4 text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600/40 dark:bg-white dark:text-slate-950 dark:hover:bg-sky-50 dark:focus-visible:ring-sky-200/60"
                  >
                    <span>{t.featuredProject.backToTop}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-900 whitespace-nowrap transition-colors duration-150 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600/40 dark:border-white/20 dark:bg-white/[0.08] dark:text-slate-100 dark:hover:bg-white/[0.15] dark:hover:text-white dark:focus-visible:ring-sky-200/60"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>{t.featuredProject.openResume}</span>
                  </button>

                  <a
                    href={GITHUB_REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-900 whitespace-nowrap transition-colors duration-150 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600/40 dark:border-white/20 dark:bg-white/[0.08] dark:text-slate-100 dark:hover:bg-white/[0.15] dark:hover:text-white dark:focus-visible:ring-sky-200/60"
                  >
                    <span>{t.featuredProject.githubProfile}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Project 02 from GitHub: Perfume Brand Webpage */}
              <div
                ref={project2CardRef}
                className={`${cardSurfaceClass} project-scroll-card mt-6`}
                onPointerMove={handleGlassPointerMove}
              >
                {cardSpecularLine}

                <div
                  data-scroll-reveal
                  className="scroll-expand-item flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium tracking-[0.02em] text-sky-700 dark:text-sky-200/80"
                >
                  <span>{t.secondaryProject.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t.secondaryProject.discipline}</span>
                </div>

                <h3
                  data-scroll-reveal
                  style={{transitionDelay: '60ms'}}
                  className="scroll-expand-item font-display mt-2 text-2xl font-semibold tracking-tight text-slate-950 [text-wrap:balance] sm:text-3xl dark:text-white"
                >
                  {t.secondaryProject.title}
                </h3>

                <p
                  data-scroll-reveal
                  style={{transitionDelay: '105ms'}}
                  className="scroll-expand-item mt-2 text-xs font-medium tracking-[0.02em] text-slate-500 dark:text-slate-300/90"
                >
                  {t.secondaryProject.stackSummary}
                </p>

                <p
                  data-scroll-reveal
                  style={{transitionDelay: '145ms'}}
                  className="scroll-expand-item mt-4 text-base leading-relaxed tracking-[0.01em] text-slate-700 dark:text-slate-200"
                >
                  {t.secondaryProject.description}
                </p>

                <div
                  data-scroll-reveal
                  className="scroll-expand-line mt-6 h-px w-full bg-slate-200 dark:bg-white/10"
                />
                <div className="grid grid-cols-1 gap-4 py-4 sm:grid-cols-3">
                  {[
                    {
                      label: t.secondaryProject.specs.filesLabel,
                      value: t.secondaryProject.specs.filesValue,
                    },
                    {
                      label: t.secondaryProject.specs.layoutLabel,
                      value: t.secondaryProject.specs.layoutValue,
                    },
                    {
                      label: t.secondaryProject.specs.focusLabel,
                      value: t.secondaryProject.specs.focusValue,
                    },
                  ].map((spec, idx) => (
                    <div
                      key={spec.label}
                      data-scroll-reveal
                      style={{transitionDelay: `${idx * 50}ms`}}
                      className="scroll-expand-item"
                    >
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {spec.label}
                      </p>
                      <p className="mt-1 text-sm font-medium text-slate-950 dark:text-white">
                        {spec.value}
                      </p>
                    </div>
                  ))}
                </div>
                <div
                  data-scroll-reveal
                  className="scroll-expand-line h-px w-full bg-slate-200 dark:bg-white/10"
                />

                <div className="mt-6">
                  <p
                    data-scroll-reveal
                    className="scroll-expand-item font-display text-sm font-semibold tracking-tight text-sky-800 dark:text-sky-100"
                  >
                    {t.secondaryProject.highlightsHeading}
                  </p>
                  <div className="mt-2.5 divide-y divide-slate-200 border-y border-slate-200 dark:divide-white/10 dark:border-white/10">
                    {t.secondaryProject.highlights.map((item, idx) => (
                      <div
                        key={item.label}
                        data-scroll-reveal
                        style={{transitionDelay: `${idx * 55}ms`}}
                        className="scroll-expand-item py-3"
                      >
                        <p className="text-xs font-semibold tracking-[0.02em] text-sky-700 dark:text-sky-200">
                          {item.label}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  data-scroll-reveal
                  style={{transitionDelay: '90ms'}}
                  className="scroll-expand-item mt-6 flex flex-wrap items-center gap-3"
                >
                  <a
                    href={SECONDARY_REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg bg-slate-950 px-4 text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600/40 dark:bg-white dark:text-slate-950 dark:hover:bg-sky-50 dark:focus-visible:ring-sky-200/60"
                  >
                    <span>{t.secondaryProject.viewRepository}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <a
                    href={HACKERRANK_PROFILE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-900 whitespace-nowrap transition-colors duration-150 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600/40 dark:border-white/20 dark:bg-white/[0.08] dark:text-slate-100 dark:hover:bg-white/[0.15] dark:hover:text-white dark:focus-visible:ring-sky-200/60"
                  >
                    <span>{t.secondaryProject.hackerRankProfile}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Me section on Home */}
          <section
            id="home-contact"
            aria-label={t.contact.heading}
            className="relative z-10 mx-auto flex w-full max-w-[1380px] scroll-mt-28 flex-col items-center justify-center px-5 pt-4 pb-14 sm:px-8 lg:pb-16"
          >
            <div className="w-full max-w-2xl">
              {renderContactCard('home-contact', 'h2')}
            </div>
          </section>

          {/* Last section of Home: About Me (after Contact Me) */}
          <section
            id="home-about"
            aria-label={t.about.heading}
            className="relative z-10 mx-auto flex w-full max-w-[1380px] scroll-mt-28 flex-col items-center justify-center px-5 pt-2 pb-16 sm:px-8 lg:pb-20"
          >
            <div className="w-full max-w-2xl">
              {renderAboutCard('h2')}
            </div>
          </section>

          {/* Quiet Editorial Footer */}
          <footer className="relative z-10 mx-auto w-full max-w-[1380px] px-5 pb-12 sm:px-8">
            <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="font-display tracking-[0.06em] text-slate-700 dark:text-slate-300">
                  {t.footer.role}
                </p>
                <div className="flex items-center gap-2">
                  {CONTACT_CHANNELS.map((channel) => (
                    <a
                      key={channel.id}
                      href={channel.href}
                      target={channel.external ? '_blank' : undefined}
                      rel={channel.external ? 'noopener noreferrer' : undefined}
                      aria-label={t.contact.channelLabels[channel.id]}
                      title={t.contact.channelLabels[channel.id]}
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors duration-150 ${
                        channel.id === 'email'
                          ? 'border-slate-200/90 bg-white hover:border-slate-300 dark:border-white/20 dark:bg-white/95 dark:hover:bg-white'
                          : 'border-slate-200/90 bg-white/85 hover:border-slate-300 hover:bg-white dark:border-white/15 dark:bg-white/[0.08] dark:hover:border-white/30 dark:hover:bg-white/[0.16]'
                      }`}
                    >
                      <ChannelSymbol id={channel.id} />
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => handleNavClick('home')}
                  className="cursor-pointer transition-colors hover:text-slate-950 dark:hover:text-white"
                >
                  {t.footer.top}
                </button>
                <button
                  type="button"
                  onClick={() => scrollToHomeSection('home-projects')}
                  className="cursor-pointer transition-colors hover:text-slate-950 dark:hover:text-white"
                >
                  {t.footer.projects}
                </button>
                <button
                  type="button"
                  onClick={() => scrollToHomeSection('home-contact')}
                  className="cursor-pointer transition-colors hover:text-slate-950 dark:hover:text-white"
                >
                  {t.footer.contact}
                </button>
                <button
                  type="button"
                  onClick={() => scrollToHomeSection('home-about')}
                  className="cursor-pointer transition-colors hover:text-slate-950 dark:hover:text-white"
                >
                  {t.footer.about}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadResume}
                  className="cursor-pointer font-medium text-sky-700 transition-colors hover:text-slate-950 dark:text-sky-200 dark:hover:text-white"
                >
                  {t.footer.resume}
                </button>
              </div>
            </div>
          </footer>
        </main>
      ) : (
        <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1380px] flex-col px-5 pt-32 pb-12 sm:px-8 sm:pt-28 sm:pb-14">
          {activeSection === 'about' && (
            <section
              aria-label={t.about.heading}
              className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center py-8"
            >
              {renderAboutCard('h1')}
            </section>
          )}

          {activeSection === 'contact' && (
            <section
              aria-label={t.contact.heading}
              className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center py-8"
            >
              {renderContactCard('contact', 'h1')}
            </section>
          )}
        </main>
      )}

      {/* Resume Modal (crisp white document sheet) */}
      {resumeOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-8 backdrop-blur-md"
          onClick={() => setResumeOpen(false)}
        >
          <div
            data-resume-printable
            dir={t.dir}
            className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-7 text-slate-900 shadow-[0_28px_72px_rgba(0,0,0,0.55)] sm:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5">
              <div>
                <p className="font-display text-xs font-semibold tracking-[0.2em] uppercase text-sky-700">
                  HARÉIS · {DEVELOPER_PROFILE.fullName}
                </p>
                <h2
                  id="resume-modal-title"
                  className="font-display mt-1 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl"
                >
                  {t.resumeModal.title}
                </h2>
                <p className="mt-1 text-xs font-medium text-slate-600">
                  {t.about.educationValue} · {DEVELOPER_PROFILE.location}
                </p>
              </div>

              <button
                type="button"
                data-resume-no-print
                onClick={() => setResumeOpen(false)}
                aria-label={t.resumeModal.closeAria}
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 transition-colors duration-150 hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600/50"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <h3 className="font-display text-xs font-semibold tracking-[0.08em] uppercase text-slate-500">
                  {t.resumeModal.summaryHeading}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {t.about.bioPrefix}{' '}
                  <strong className="font-semibold text-slate-950">
                    {t.about.bioRole}
                  </strong>{' '}
                  {t.resumeModal.summarySuffix}
                </p>
              </div>

              <div>
                <h3 className="font-display text-xs font-semibold tracking-[0.08em] uppercase text-slate-500">
                  {t.resumeModal.toolkitHeading}
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {t.coreStack.pillars.map((pillar) => (
                    <div
                      key={pillar.acronym}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                    >
                      <p className="font-display text-xs font-semibold tracking-[0.08em] uppercase text-sky-700">
                        {pillar.acronym}
                      </p>
                      <p className="font-display mt-1 text-sm font-medium text-slate-900">
                        {pillar.fullForm}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-xs font-medium text-slate-600">
                  {t.resumeModal.additionalToolsPrefix}{' '}
                  <span className="text-slate-900">
                    {DEVELOPER_PROFILE.languagesAndTools}
                  </span>
                </p>
              </div>

              <div>
                <h3 className="font-display text-xs font-semibold tracking-[0.08em] uppercase text-slate-500">
                  {t.resumeModal.hackerRankHeading}
                </h3>
                <div className="mt-2.5 divide-y divide-slate-200 border-y border-slate-200">
                  {HACKERRANK_BADGES.map((badge) => (
                    <div
                      key={badge.name}
                      className="flex flex-wrap items-center justify-between gap-3 py-2 text-sm"
                    >
                      <span className="inline-flex items-center gap-2 font-medium text-slate-900">
                        <LanguageSymbol id={badge.id} />
                        <span>{badge.name}</span>
                        <span className="text-xs font-normal text-slate-500">
                          · {t.coreStack.languageCategory}
                        </span>
                      </span>
                      <span className="text-xs font-medium text-sky-700 tabular-nums">
                        {badge.stars} {t.about.starLabel} · {badge.points}{' '}
                        {t.about.ptsLabel} · {badge.solved}{' '}
                        {t.about.solvedLabel}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display text-xs font-semibold tracking-[0.08em] uppercase text-slate-500">
                  {t.resumeModal.projectsHeading}
                </h3>
                <div className="mt-2.5 divide-y divide-slate-200 border-y border-slate-200">
                  <div className="py-3.5">
                    <p className="font-display text-sm font-semibold text-slate-950">
                      {t.featuredProject.title}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-sky-700">
                      {t.featuredProject.stackSummary}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">
                      {t.featuredProject.description}
                    </p>
                  </div>
                  <div className="py-3.5">
                    <p className="font-display text-sm font-semibold text-slate-950">
                      {t.secondaryProject.title}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-sky-700">
                      {t.secondaryProject.stackSummary}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">
                      {t.secondaryProject.description}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-display text-xs font-semibold tracking-[0.08em] uppercase text-slate-500">
                  {t.resumeModal.linksHeading}
                </h3>
                <div className="mt-2.5 divide-y divide-slate-200 border-y border-slate-200">
                  {CONTACT_CHANNELS.map((channel) => (
                    <div
                      key={channel.id}
                      className="flex items-center justify-between gap-4 py-2.5 text-sm"
                    >
                      <span className="flex items-center gap-2 text-slate-600">
                        <ChannelSymbol id={channel.id} tone="light" />
                        <span>{t.contact.channelLabels[channel.id]}</span>
                      </span>
                      <a
                        href={channel.href}
                        target={channel.external ? '_blank' : undefined}
                        rel={channel.external ? 'noopener noreferrer' : undefined}
                        dir="ltr"
                        className="truncate font-medium text-slate-900 hover:text-sky-700 hover:underline"
                      >
                        {channel.value}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div
              data-resume-no-print
              className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-5"
            >
              <button
                type="button"
                onClick={handlePrintResume}
                className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-900 whitespace-nowrap transition-colors duration-150 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600/50"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>{t.resumeModal.savePdf}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadResume}
                className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-lg bg-slate-950 px-5 text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600/50"
              >
                {resumeDownloaded ? (
                  <>
                    <Check
                      className="h-4 w-4 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{t.resumeModal.downloaded}</span>
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>{t.resumeModal.downloadButton}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
