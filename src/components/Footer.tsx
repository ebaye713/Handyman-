import React from 'react';
import { ArrowUp, Moon, Sun } from 'lucide-react';
import { BUSINESS, NAV_LINKS } from '../config/siteConfig';

interface FooterProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export const Footer: React.FC<FooterProps> = ({ isDark, onToggleTheme }) => {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[var(--bg-canvas)] pt-16 pb-24 text-[var(--text-body)] md:pb-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 border-b border-[var(--border-soft)] pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-editorial text-2xl font-normal text-[var(--text-primary)]">
              {BUSINESS.name}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--text-body)]">
              Local home repairs, joinery, decorating, and practical property
              maintenance across {BUSINESS.location}.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-widest uppercase text-[var(--text-muted)]">
              Contact
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={BUSINESS.phoneHref}
                  className="font-medium text-[var(--text-primary)] hover:text-[var(--accent-brass-text)] tabular-nums"
                >
                  Phone: {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.mobileHref}
                  className="font-medium text-[var(--text-primary)] hover:text-[var(--accent-brass-text)] tabular-nums"
                >
                  Mobile: {BUSINESS.mobileDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.emailHref}
                  className="font-medium text-[var(--text-primary)] hover:text-[var(--accent-brass-text)]"
                >
                  {BUSINESS.email}
                </a>
              </li>
              <li className="text-[var(--text-muted)]">{BUSINESS.location}</li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-widest uppercase text-[var(--text-muted)]">
              Quick links
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[var(--text-primary)] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#faq"
                  className="hover:text-[var(--text-primary)] transition-colors"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-8 text-xs text-[var(--text-muted)]">
          <p>
            © {year} {BUSINESS.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-brass)]"
            >
              {isDark ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-[var(--accent-brass-text)]" aria-hidden="true" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-[var(--accent-brass-text)]" aria-hidden="true" />
                  <span>Dark</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-brass)]"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
