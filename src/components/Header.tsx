import React, { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BUSINESS, NAV_LINKS } from '../config/siteConfig';
import { MagneticWrapper } from './MagneticButton';

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

/**
 * Permanently fixed 3-zone top navigation bar.
 * Ensures crisp readability over bright sunlit photography at y=0 and frosted
 * surface continuity once scrolled.
 */
export const Header: React.FC<HeaderProps> = ({ isDark, onToggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      setScrolled(window.scrollY > 28);
      rafId = 0;
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[var(--border-soft)] bg-[var(--bg-header-frost)] backdrop-blur-md shadow-[var(--shadow-subtle)]'
            : 'pt-2.5'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:h-[72px] lg:px-10">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className={`font-editorial text-xl font-semibold tracking-wide uppercase whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-brass)] transition-colors ${
              scrolled
                ? 'text-[var(--text-primary)]'
                : 'rounded-full border border-white/15 bg-[#090D14]/45 px-4 py-1.5 text-[#FBFAF7] backdrop-blur-md'
            }`}
          >
            {BUSINESS.name}
          </a>

          {/* Zone 2: Single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className={`hidden md:flex items-center gap-6 rounded-full px-6 py-2 transition-all ${
              scrolled
                ? ''
                : 'border border-white/15 bg-[#090D14]/45 backdrop-blur-md'
            }`}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-0.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[var(--accent-brass)] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-brass)] ${
                  scrolled
                    ? 'text-[var(--text-body)] hover:text-[var(--text-primary)]'
                    : 'text-[#FBFAF7]/90 hover:text-[#FBFAF7]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary CTA (+ mobile menu trigger) */}
          <div className="flex items-center gap-3 shrink-0">
            <MagneticWrapper className="hidden sm:inline-block">
              <a
                href={BUSINESS.phoneHref}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-brass)] ${
                  scrolled
                    ? 'bg-[#0F1B2D] text-[#FBFAF7] hover:bg-[#1C2D46] dark:bg-[#B98A4B] dark:text-[#0F1B2D] dark:hover:bg-[#CCA065]'
                    : 'border border-white/20 bg-[#090D14]/50 text-[#FBFAF7] backdrop-blur-md hover:border-[#B98A4B] hover:bg-[#090D14]/80'
                }`}
              >
                <Phone className="h-3.5 w-3.5 text-[#D4A96A]" aria-hidden="true" />
                <span>Call now</span>
              </a>
            </MagneticWrapper>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label="Open navigation menu"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full md:hidden transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-brass)] ${
                scrolled
                  ? 'text-[var(--text-primary)] hover:bg-[var(--bg-surface)]'
                  : 'border border-white/20 bg-[#090D14]/50 text-[#FBFAF7] backdrop-blur-md'
              }`}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen animated overlay */}
      <div
        id="mobile-navigation-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile menu"
        className={`fixed inset-0 z-50 flex flex-col justify-between bg-[#090D14] px-6 py-6 text-[#FBFAF7] transition-all duration-300 md:hidden ${
          menuOpen
            ? 'pointer-events-auto opacity-100 translate-y-0'
            : 'pointer-events-none opacity-0 -translate-y-4'
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/15 pb-4">
          <span className="font-editorial text-xl font-semibold tracking-wide uppercase">
            {BUSINESS.name}
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-[#FBFAF7] hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B98A4B]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile navigation" className="my-auto flex flex-col gap-2">
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="group flex items-baseline justify-between border-b border-white/10 py-3 font-editorial text-4xl uppercase tracking-tight text-[#FBFAF7] transition-colors hover:text-[#D4A96A]"
            >
              <span>{link.label}</span>
              <span className="font-sans text-xs tracking-wider text-white/45 tabular-nums">
                0{idx + 1}
              </span>
            </a>
          ))}
        </nav>

        <div className="space-y-4 border-t border-white/15 pt-5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-[#D6D0C5]">{BUSINESS.location}</span>
            <button
              type="button"
              onClick={onToggleTheme}
              className="min-h-[40px] rounded-full border border-white/20 px-4 py-1.5 text-xs font-medium text-[#FBFAF7] hover:bg-white/10"
            >
              {isDark ? 'Light mode' : 'Dark mode'}
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <a
              href={BUSINESS.phoneHref}
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#B98A4B] px-4 py-2.5 text-sm font-semibold text-[#0F1B2D]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call now</span>
            </a>
            <a
              href={BUSINESS.whatsappPrefilledUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-white/25 px-4 py-2.5 text-sm font-medium text-[#FBFAF7]"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </>
  );
};
