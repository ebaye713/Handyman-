import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  MessageCircle,
  Moon,
  Phone,
  Sun,
} from 'lucide-react';
import {
  BUSINESS,
  HERO_CRAFT_TILES,
  HERO_MEDIA,
  PLACEHOLDER_PROJECTS,
} from '../config/siteConfig';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { MagneticWrapper } from './MagneticButton';

interface HeroProps {
  isDark?: boolean;
  onToggleTheme?: () => void;
}

const HERO_SHOWCASE = PLACEHOLDER_PROJECTS.slice(0, 4);

/**
 * Editorial Architectural Hero:
 * - Mobile (<md): Full-viewport (`min-h-[100svh]`) interactive landing page.
 *   Top widescreen workshop stage layers "HANDYMAN" cleanly behind the pendant
 *   lamp, oak doorframe, and cabinetry. Below it, the featured craft slides smoothly
 *   into the full background behind the main write-ups & CTAs while the foreground
 *   craft cards morph with a lightweight SVG liquid displacement ripple.
 * - Desktop (md+): Full-bleed aspect-locked stage with atmospheric fades, CTAs,
 *   appearance switcher, and unified lower contact & featured craft bar.
 */
export const Hero: React.FC<HeroProps> = ({ isDark = false, onToggleTheme }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [bgSrc, setBgSrc] = useState<string>(HERO_MEDIA.backgroundSrc);
  const [fgSrc, setFgSrc] = useState<string>(HERO_MEDIA.foregroundSrc);
  const [showcaseIdx, setShowcaseIdx] = useState(0);

  // Mobile interactive slideshow + liquid disorder states (focused middle card drives backdrop)
  const [mobileSlideIdx, setMobileSlideIdx] = useState(0);
  const [liquidScale, setLiquidScale] = useState(0);

  const reducedMotion = useReducedMotion();

  // Desktop parallax listener
  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    const desktopMq = window.matchMedia('(min-width: 1024px)');
    if (!desktopMq.matches) return;

    let rafId = 0;
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight);
      const progress = Math.max(0, Math.min(1, -rect.top / total));
      setScrollProgress(progress);
      rafId = 0;
    };

    const onScroll = () => {
      if (!desktopMq.matches) return;
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  // Mobile auto-cycling slide deck (middle focused card + matching background)
  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    const mobileMq = window.matchMedia('(max-width: 767px)');
    if (!mobileMq.matches) return;

    const timer = window.setInterval(() => {
      setMobileSlideIdx((current) => (current + 1) % HERO_CRAFT_TILES.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  // Lightweight 520ms liquid displacement pulse on mobile slide transitions
  const firstRenderRef = useRef(true);
  useEffect(() => {
    if (firstRenderRef.current) {
      firstRenderRef.current = false;
      return;
    }
    if (
      reducedMotion ||
      typeof window === 'undefined' ||
      !window.matchMedia('(max-width: 767px)').matches
    ) {
      setLiquidScale(0);
      return;
    }

    let rafId = 0;
    const duration = 520;
    const start = performance.now();

    const animate = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const bell = Math.sin(t * Math.PI);
      setLiquidScale(Math.round(bell * 22));
      if (t < 1) {
        rafId = window.requestAnimationFrame(animate);
      } else {
        setLiquidScale(0);
      }
    };

    rafId = window.requestAnimationFrame(animate);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [mobileSlideIdx, reducedMotion]);

  const handleSelectMobileSlide = (nextIdx: number) => {
    if (nextIdx === mobileSlideIdx) return;
    setMobileSlideIdx(nextIdx);
  };

  const prevMobileIdx =
    (mobileSlideIdx - 1 + HERO_CRAFT_TILES.length) % HERO_CRAFT_TILES.length;
  const nextMobileIdx = (mobileSlideIdx + 1) % HERO_CRAFT_TILES.length;
  const prevMobileTile = HERO_CRAFT_TILES[prevMobileIdx];
  const activeMobileTile = HERO_CRAFT_TILES[mobileSlideIdx];
  const nextMobileTile = HERO_CRAFT_TILES[nextMobileIdx];

  const activeShowcase = HERO_SHOWCASE[showcaseIdx];
  const secondaryShowcase =
    HERO_SHOWCASE[(showcaseIdx + 1) % HERO_SHOWCASE.length];

  const handlePrevShowcase = () =>
    setShowcaseIdx((i) => (i - 1 + HERO_SHOWCASE.length) % HERO_SHOWCASE.length);
  const handleNextShowcase = () =>
    setShowcaseIdx((i) => (i + 1) % HERO_SHOWCASE.length);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#090D14] text-[#FBFAF7]"
    >
      {/* Lightweight SVG liquid disorder filter for mobile card & write-up transitions */}
      <svg className="sr-only" width="0" height="0" aria-hidden="true">
        <defs>
          <filter id="mobile-hero-liquid">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.022 0.032"
              numOctaves="1"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale={liquidScale}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* MOBILE (<md): Pure full-screen Homepage landing experience (100svh) */}
      <div className="flex min-h-[100svh] flex-col justify-between bg-[#090D14] md:hidden">
        <div className="bg-[#090D14] pt-[72px]">
          <div
            className="relative w-full overflow-hidden aspect-[1376/768]"
            style={{ containerType: 'inline-size' }}
          >
            <img
              src={bgSrc}
              alt={HERO_MEDIA.backgroundAlt}
              onError={() => {
                if (bgSrc !== HERO_MEDIA.backgroundFallbackSrc) {
                  setBgSrc(HERO_MEDIA.backgroundFallbackSrc);
                }
              }}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              className="absolute inset-0 z-0 h-full w-full object-cover object-center"
            />

            {/* Top vignette blending into fixed header */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-10 bg-gradient-to-b from-[#090D14] to-transparent"
            />

            {/* Monumental display headline locked 1:1 with foreground pendant, door & cabinet */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-[14%] z-10 select-none px-[2%] text-center"
            >
              <span
                className="font-monument block font-bold uppercase text-[#FBFAF7]/96 drop-shadow-[0_6px_24px_rgba(9,13,20,0.45)]"
                style={{ fontSize: '24.2cqw', lineHeight: 0.84 }}
              >
                HANDYMAN
              </span>
            </div>

            <img
              src={fgSrc}
              alt=""
              aria-hidden="true"
              onError={() => {
                if (fgSrc !== HERO_MEDIA.foregroundFallbackSrc) {
                  setFgSrc(HERO_MEDIA.foregroundFallbackSrc);
                }
              }}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 z-20 h-full w-full object-cover object-center"
            />

            {/* Smooth bottom fade melting directly into sliding craft backdrop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-16 bg-gradient-to-t from-[#090D14] via-[#090D14]/45 to-transparent"
            />
          </div>
        </div>

        {/* Lower mobile landing zone: main write-ups & liquid cards layered OVER sliding photo backdrop */}
        <div className="relative flex flex-1 flex-col justify-between overflow-hidden px-4 pt-3.5 pb-4 sm:px-6">
          {/* Dynamic background photo matching whichever card is currently focused in the middle */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
            {HERO_CRAFT_TILES.map((tile, idx) => {
              const isBackdropActive = idx === mobileSlideIdx;
              return (
                <img
                  key={tile.title}
                  src={tile.src}
                  alt=""
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1100ms] ease-out ${
                    isBackdropActive
                      ? 'opacity-45 scale-100'
                      : 'opacity-0 scale-108'
                  }`}
                  style={{
                    filter:
                      !reducedMotion && isBackdropActive && liquidScale > 0
                        ? 'url(#mobile-hero-liquid)'
                        : undefined,
                  }}
                />
              );
            })}
            {/* Rich atmospheric vignette ensuring crisp write-up legibility over moving photography */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#090D14] via-[#090D14]/68 to-[#090D14]/94" />
            <div className="absolute inset-0 bg-[#090D14]/25 backdrop-blur-[1.5px]" />
          </div>

          {/* Foreground main write-ups placed over the dynamic sliding background */}
          <div className="relative z-10">
            <div className="flex items-center justify-between gap-3">
              <p className="flex items-center gap-1.5 text-xs font-semibold tracking-[0.15em] uppercase text-[#E4C99E]">
                <MapPin className="h-3.5 w-3.5 text-[#D4A96A]" aria-hidden="true" />
                <span>{BUSINESS.location}</span>
              </p>

              {onToggleTheme && (
                <button
                  type="button"
                  onClick={onToggleTheme}
                  aria-label={
                    isDark ? 'Switch to light theme' : 'Switch to dark theme'
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#0F1B2D]/85 p-1 text-xs backdrop-blur-sm"
                >
                  <span
                    className={`inline-flex h-6 w-6 items-center justify-center rounded-full ${
                      !isDark
                        ? 'bg-[#FBFAF7] text-[#0F1B2D]'
                        : 'text-[#FBFAF7]/65'
                    }`}
                  >
                    <Sun className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <span
                    className={`inline-flex h-6 w-6 items-center justify-center rounded-full ${
                      isDark
                        ? 'bg-[#B98A4B] text-[#090D14]'
                        : 'text-[#FBFAF7]/65'
                    }`}
                  >
                    <Moon className="h-3 w-3" aria-hidden="true" />
                  </span>
                </button>
              )}
            </div>

            {/* Write-ups gently liquid-morph & update in sync with active slide */}
            <div
              key={mobileSlideIdx}
              className="mt-2 transition-opacity duration-500"
              style={{
                filter:
                  !reducedMotion && liquidScale > 0
                    ? 'url(#mobile-hero-liquid)'
                    : undefined,
              }}
            >
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#D4A96A]">
                0{mobileSlideIdx + 1} · {activeMobileTile.title}
              </p>
              <h1 className="font-editorial mt-1 text-[1.92rem] font-semibold uppercase leading-[1.02] tracking-tight text-[#FBFAF7] drop-shadow-[0_2px_14px_rgba(9,13,20,0.8)]">
                {activeMobileTile.headline}
              </h1>
              <p className="mt-1.5 text-sm leading-relaxed text-[#E4DFD5] drop-shadow-[0_1px_10px_rgba(9,13,20,0.85)]">
                {activeMobileTile.description}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <a
                href="#quote"
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-[#B98A4B] px-4 py-2.5 text-sm font-semibold text-[#0F1B2D] transition-colors hover:bg-[#CCA063]"
              >
                <span>Request a quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={BUSINESS.phoneHref}
                className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-white/25 bg-[#0F1B2D]/85 px-4 py-2.5 text-sm font-medium text-[#FBFAF7] tabular-nums backdrop-blur-sm"
              >
                <Phone className="h-4 w-4 text-[#D4A96A]" aria-hidden="true" />
                <span>Call</span>
              </a>

              <a
                href={BUSINESS.whatsappPrefilledUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-white/20 bg-[#090D14]/65 px-3.5 py-2.5 text-sm font-medium text-[#F3EEE6] backdrop-blur-sm"
              >
                <MessageCircle
                  className="h-4 w-4 text-[#D4A96A]"
                  aria-hidden="true"
                />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Interactive Center-Focus Card Deck synced with the background */}
          <div className="relative z-10 mt-4">
            <div className="grid grid-cols-12 items-center gap-2">
              {/* Left Flanking Card (tap to bring into center focus) */}
              <button
                type="button"
                onClick={() => handleSelectMobileSlide(prevMobileIdx)}
                aria-label={`Focus on ${prevMobileTile.title}`}
                className="group relative col-span-3 aspect-[3/3.9] overflow-hidden rounded-[12px] border border-white/15 bg-[#121D2E] text-left opacity-75 transition-all active:scale-[0.97]"
                style={{
                  filter:
                    !reducedMotion && liquidScale > 0
                      ? 'url(#mobile-hero-liquid)'
                      : undefined,
                }}
              >
                <img
                  src={prevMobileTile.src}
                  alt={prevMobileTile.alt}
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#090D14]/92 to-transparent"
                />
                <span className="absolute inset-x-1.5 bottom-1.5 truncate text-[9px] font-medium text-[#FBFAF7]/85">
                  {prevMobileTile.title}
                </span>
              </button>

              {/* MIDDLE MAIN FOCUS CARD (drives background & write-ups) */}
              <a
                href="#work"
                className="group relative col-span-6 aspect-[4/3.6] overflow-hidden rounded-[14px] border border-[#B98A4B]/80 bg-[#121D2E] shadow-[0_14px_34px_-10px_rgba(0,0,0,0.85)]"
                style={{
                  filter:
                    !reducedMotion && liquidScale > 0
                      ? 'url(#mobile-hero-liquid)'
                      : undefined,
                }}
              >
                <img
                  src={activeMobileTile.src}
                  alt={activeMobileTile.alt}
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#090D14]/95 via-[#090D14]/55 to-transparent"
                />
                <div className="absolute inset-x-2.5 bottom-2 text-center">
                  <span className="block text-[9px] font-semibold tracking-[0.16em] uppercase text-[#D4A96A]">
                    In Focus
                  </span>
                  <span className="block text-xs font-medium leading-tight text-[#FBFAF7]">
                    {activeMobileTile.title}
                  </span>
                </div>
              </a>

              {/* Right Flanking Card (tap to bring into center focus) */}
              <button
                type="button"
                onClick={() => handleSelectMobileSlide(nextMobileIdx)}
                aria-label={`Focus on ${nextMobileTile.title}`}
                className="group relative col-span-3 aspect-[3/3.9] overflow-hidden rounded-[12px] border border-white/15 bg-[#121D2E] text-left opacity-75 transition-all active:scale-[0.97]"
                style={{
                  filter:
                    !reducedMotion && liquidScale > 0
                      ? 'url(#mobile-hero-liquid)'
                      : undefined,
                }}
              >
                <img
                  src={nextMobileTile.src}
                  alt={nextMobileTile.alt}
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#090D14]/92 to-transparent"
                />
                <span className="absolute inset-x-1.5 bottom-1.5 truncate text-[9px] font-medium text-[#FBFAF7]/85">
                  {nextMobileTile.title}
                </span>
              </button>
            </div>

            {/* Centered slide indicator dots + scroll cue */}
            <div className="mt-3 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                {HERO_CRAFT_TILES.map((tile, idx) => (
                  <button
                    key={tile.title}
                    type="button"
                    onClick={() => handleSelectMobileSlide(idx)}
                    aria-label={`View slide ${idx + 1}: ${tile.title}`}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === mobileSlideIdx
                        ? 'w-5 bg-[#B98A4B]'
                        : 'w-1.5 bg-white/30'
                    }`}
                  />
                ))}
              </div>

              <a
                href="#services"
                className="inline-flex items-center gap-1 text-[10px] font-medium tracking-[0.12em] uppercase text-[#D6D0C5] hover:text-[#FBFAF7]"
              >
                <span>Explore services</span>
                <ArrowDown className="h-3 w-3 text-[#D4A96A]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* DESKTOP (md+): Aspect-locked full-bleed hero stage */}
      <div className="relative hidden w-full flex-col justify-end overflow-hidden bg-[#090D14] md:flex md:h-[76vh] md:min-h-[580px] md:max-h-[780px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className="absolute left-1/2 top-1/2 min-h-full w-full -translate-x-1/2 -translate-y-1/2 aspect-[1376/768]"
            style={{ containerType: 'inline-size' }}
          >
            <img
              src={bgSrc}
              alt={HERO_MEDIA.backgroundAlt}
              onError={() => {
                if (bgSrc !== HERO_MEDIA.backgroundFallbackSrc) {
                  setBgSrc(HERO_MEDIA.backgroundFallbackSrc);
                }
              }}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              className="absolute inset-0 z-0 h-full w-full object-cover object-center"
            />

            {/* Top subtle fade under fixed nav */}
            <div className="absolute inset-x-0 top-0 z-[5] h-[30%] bg-gradient-to-b from-[#090D14]/65 via-[#090D14]/20 to-transparent" />

            {/* Monumental architectural typography sandwiched between wall & foreground items */}
            <div
              className="absolute inset-x-0 top-[15.5%] z-10 select-none px-[2%] text-center"
              style={{
                transform: reducedMotion
                  ? undefined
                  : `translate3d(0, ${scrollProgress * -18}px, 0)`,
              }}
            >
              <span
                className="font-monument block font-bold uppercase text-[#FBFAF7]/96 drop-shadow-[0_8px_36px_rgba(9,13,20,0.42)]"
                style={{ fontSize: '24.2cqw', lineHeight: 0.84 }}
              >
                HANDYMAN
              </span>
            </div>

            {/* Pixel-aligned foreground layer: brass pendant lamp, oak door top & walnut cabinetry */}
            <img
              src={fgSrc}
              alt=""
              onError={() => {
                if (fgSrc !== HERO_MEDIA.foregroundFallbackSrc) {
                  setFgSrc(HERO_MEDIA.foregroundFallbackSrc);
                }
              }}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              className="absolute inset-0 z-20 h-full w-full object-cover object-center"
            />
          </div>
        </div>

        {/* Bottom & bottom-left atmospheric fades for calm editorial readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[52%] bg-gradient-to-t from-[#090D14] via-[#090D14]/45 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-3/5 bg-gradient-to-r from-[#090D14]/78 via-[#090D14]/30 to-transparent"
        />

        {/* Desktop Foreground Copy, CTAs & Theme Pill */}
        <div className="relative z-30 mx-auto flex w-full max-w-7xl items-end justify-between gap-6 px-6 pt-36 pb-9 lg:px-10 lg:pb-10">
          <div className="max-w-lg">
            <p className="hero-line-reveal flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#E4C99E]">
              <MapPin className="h-3.5 w-3.5 text-[#D4A96A]" aria-hidden="true" />
              <span>{BUSINESS.location}</span>
            </p>

            <h1
              className="font-editorial hero-line-reveal mt-2 text-3xl font-semibold uppercase tracking-tight text-[#FBFAF7] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.02]"
              style={{ animationDelay: '70ms' }}
            >
              Reliable, tidy home repairs across Manchester.
            </h1>

            <p
              className="hero-line-reveal mt-2.5 max-w-md text-sm leading-relaxed text-[#D6D0C5] sm:text-base"
              style={{ animationDelay: '160ms' }}
            >
              From alcove shelving and easing doors to tiling, sealing, and
              decorating—calm, straightforward work carried out with care for
              your home.
            </p>

            <div
              className="hero-line-reveal mt-5 flex flex-wrap items-center gap-3 sm:mt-6"
              style={{ animationDelay: '240ms' }}
            >
              <MagneticWrapper>
                <a
                  href="#quote"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#B98A4B] px-5 py-2.5 text-sm font-semibold text-[#0F1B2D] transition-colors hover:bg-[#CCA063] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBFAF7]"
                >
                  <span>Request a quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </MagneticWrapper>

              <MagneticWrapper>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/25 bg-[#0F1B2D]/78 px-4 py-2.5 text-sm font-medium text-[#FBFAF7] backdrop-blur-md transition-colors hover:border-[#B98A4B] hover:bg-[#0F1B2D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B98A4B]"
                >
                  <Phone className="h-4 w-4 text-[#D4A96A]" aria-hidden="true" />
                  <span className="tabular-nums">{BUSINESS.phoneDisplay}</span>
                </a>
              </MagneticWrapper>

              <a
                href={BUSINESS.whatsappPrefilledUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-sm font-medium text-[#F3EEE6] backdrop-blur-md transition-colors hover:border-[#B98A4B]/60 hover:text-[#FBFAF7]"
              >
                <MessageCircle
                  className="h-4 w-4 text-[#D4A96A]"
                  aria-hidden="true"
                />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {onToggleTheme && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={
                  isDark ? 'Switch to light theme' : 'Switch to dark theme'
                }
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#090D14]/70 p-1.5 backdrop-blur-md transition-colors hover:border-[#B98A4B]"
              >
                <span
                  className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
                    !isDark
                      ? 'bg-[#FBFAF7] text-[#0F1B2D]'
                      : 'text-[#FBFAF7]/65'
                  }`}
                >
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span
                  className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
                    isDark
                      ? 'bg-[#B98A4B] text-[#090D14]'
                      : 'text-[#FBFAF7]/65'
                  }`}
                >
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* DESKTOP ONLY LOWER FACT & CRAFT SWITCHER BAR (hidden on mobile so only homepage shows as landing view) */}
      <div className="hidden border-t border-white/10 bg-[#090D14] md:block">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 py-5 lg:flex-row lg:items-center lg:px-10 lg:py-6">
          {/* 3 verified fact columns */}
          <div className="grid grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-1.5 text-xs text-[#A9A295]">
                <MapPin
                  className="h-3.5 w-3.5 text-[#D4A96A]"
                  aria-hidden="true"
                />
                <span>Service Area</span>
              </div>
              <p className="font-editorial mt-1 text-2xl font-semibold tracking-tight uppercase text-[#FBFAF7]">
                Manchester
              </p>
            </div>

            <div>
              <div className="flex items-center gap-1.5 text-xs text-[#A9A295]">
                <Phone
                  className="h-3.5 w-3.5 text-[#D4A96A]"
                  aria-hidden="true"
                />
                <span>Telephone</span>
              </div>
              <a
                href={BUSINESS.phoneHref}
                className="font-editorial mt-1 inline-block text-2xl font-semibold tracking-tight text-[#FBFAF7] tabular-nums transition-colors hover:text-[#D4A96A]"
              >
                0161 531 0865
              </a>
            </div>

            <div>
              <div className="flex items-center gap-1.5 text-xs text-[#A9A295]">
                <MessageCircle
                  className="h-3.5 w-3.5 text-[#D4A96A]"
                  aria-hidden="true"
                />
                <span>Mobile / WhatsApp</span>
              </div>
              <a
                href={BUSINESS.whatsappPrefilledUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-editorial mt-1 inline-block text-2xl font-semibold tracking-tight text-[#FBFAF7] tabular-nums transition-colors hover:text-[#D4A96A]"
              >
                07822 012 286
              </a>
            </div>
          </div>

          {/* Interactive Craft Preview Switcher */}
          <div className="flex items-center justify-end gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrevShowcase}
                aria-label="Previous featured craft"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-[#FBFAF7]/80 transition-colors hover:border-[#B98A4B] hover:text-[#FBFAF7]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNextShowcase}
                aria-label="Next featured craft"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-[#FBFAF7]/80 transition-colors hover:border-[#B98A4B] hover:text-[#FBFAF7]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <a
              href="#work"
              className="group flex items-center gap-3.5 text-right"
            >
              <div>
                <p className="text-[11px] uppercase tracking-[0.12em] text-[#D4A96A]">
                  {activeShowcase.category}
                </p>
                <p className="text-sm font-medium text-[#FBFAF7] transition-colors group-hover:text-[#D4A96A]">
                  {activeShowcase.title}
                </p>
              </div>
              <div className="flex shrink-0 -space-x-3">
                <img
                  src={activeShowcase.src}
                  alt={activeShowcase.alt}
                  loading="lazy"
                  className="h-11 w-11 rounded-full border-2 border-[#090D14] object-cover"
                />
                <img
                  src={secondaryShowcase.src}
                  alt={secondaryShowcase.alt}
                  loading="lazy"
                  className="h-11 w-11 rounded-full border-2 border-[#090D14] object-cover opacity-85"
                />
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
