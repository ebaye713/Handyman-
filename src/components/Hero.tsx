import React, { useEffect, useRef, useState } from 'react';
import {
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
 * - Desktop (md+): Full-bleed working-workshop photograph with monumental "HANDYMAN"
 *   headline tucked cleanly behind the foreground brass pendant lamp, door architrave,
 *   and walnut cabinet cornice, framed by smooth atmospheric fades and lower-left CTAs.
 * - Mobile (<md): Uncropped widescreen working scene below the fixed header so the entire
 *   workshop, both craftsmen, and layered display text stay 100% visible with zero overlap,
 *   followed cleanly below the fade by the main headline, intro copy, and touch CTAs.
 * - Bottom bar: Clean unified ink-navy contact facts & interactive photographic craft
 *   switcher (zero wireframe sketches).
 */
export const Hero: React.FC<HeroProps> = ({ isDark = false, onToggleTheme }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [fgSrc, setFgSrc] = useState<string>(HERO_MEDIA.foregroundSrc);
  const [showcaseIdx, setShowcaseIdx] = useState(0);
  const reducedMotion = useReducedMotion();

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
      {/* MOBILE (<md): Clean header clearance + uncropped widescreen layered scene + copy cleanly below */}
      <div className="md:hidden">
        <div className="bg-[#090D14] pt-[72px]">
          <div
            className="relative w-full overflow-hidden aspect-[1376/768]"
            style={{ containerType: 'inline-size' }}
          >
            <img
              src={HERO_MEDIA.backgroundSrc}
              alt={HERO_MEDIA.backgroundAlt}
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              className="absolute inset-0 z-0 h-full w-full object-cover object-center"
            />

            {/* Top subtle fade blending into fixed header */}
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
              decoding="async"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 z-20 h-full w-full object-cover object-center"
            />

            {/* Smooth bottom fade melting directly into dark editorial hero base */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-16 bg-gradient-to-t from-[#090D14] via-[#090D14]/45 to-transparent"
            />
          </div>
        </div>

        {/* Mobile Hero Copy & CTAs cleanly separated below the working scene */}
        <div className="px-4 pt-3 pb-7 sm:px-6">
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
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#0F1B2D] p-1 text-xs"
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

          <h1 className="font-editorial mt-2.5 text-[2rem] font-semibold uppercase leading-[1.02] tracking-tight text-[#FBFAF7]">
            Reliable, tidy home repairs across Manchester.
          </h1>

          <p className="mt-2.5 text-sm leading-relaxed text-[#D6D0C5]">
            From alcove shelving and easing doors to tiling, sealing, and
            decorating—calm, straightforward work carried out with care for your
            home.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <a
              href="#quote"
              className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-[#B98A4B] px-5 py-2.5 text-sm font-semibold text-[#0F1B2D] transition-colors hover:bg-[#CCA063]"
            >
              <span>Request a quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={BUSINESS.phoneHref}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-white/25 bg-[#0F1B2D] px-4 py-2.5 text-sm font-medium text-[#FBFAF7] tabular-nums"
            >
              <Phone className="h-4 w-4 text-[#D4A96A]" aria-hidden="true" />
              <span>Call</span>
            </a>

            <a
              href={BUSINESS.whatsappPrefilledUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-4 py-2.5 text-sm font-medium text-[#F3EEE6]"
            >
              <MessageCircle
                className="h-4 w-4 text-[#D4A96A]"
                aria-hidden="true"
              />
              <span>WhatsApp</span>
            </a>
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
              src={HERO_MEDIA.backgroundSrc}
              alt={HERO_MEDIA.backgroundAlt}
              loading="eager"
              decoding="async"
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
              decoding="async"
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

      {/* UNIFIED VERIFIED FACTS & CRAFT SHOWCASE BAR (NO SKETCH) */}
      <div className="border-t border-white/10 bg-[#090D14]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:px-10 lg:py-6">
          {/* 3 verified fact columns */}
          <div className="grid grid-cols-2 gap-4 border-b border-white/10 pb-5 sm:grid-cols-3 sm:gap-8 lg:border-b-0 lg:pb-0">
            <div>
              <div className="flex items-center gap-1.5 text-xs text-[#A9A295]">
                <MapPin
                  className="h-3.5 w-3.5 text-[#D4A96A]"
                  aria-hidden="true"
                />
                <span>Service Area</span>
              </div>
              <p className="font-editorial mt-1 text-xl font-semibold tracking-tight uppercase text-[#FBFAF7] sm:text-2xl">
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
                className="font-editorial mt-1 inline-block text-xl font-semibold tracking-tight text-[#FBFAF7] tabular-nums transition-colors hover:text-[#D4A96A] sm:text-2xl"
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
                className="font-editorial mt-1 inline-block text-xl font-semibold tracking-tight text-[#FBFAF7] tabular-nums transition-colors hover:text-[#D4A96A] sm:text-2xl"
              >
                07822 012 286
              </a>
            </div>
          </div>

          {/* Interactive Craft Preview Switcher */}
          <div className="flex items-center justify-between gap-4 lg:justify-end">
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
                  className="h-11 w-11 rounded-full border-2 border-[#090D14] object-cover"
                />
                <img
                  src={secondaryShowcase.src}
                  alt={secondaryShowcase.alt}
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
