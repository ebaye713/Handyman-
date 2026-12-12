import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PLACEHOLDER_TESTIMONIALS } from '../config/siteConfig';

/**
 * PLACEHOLDER SECTION:
 * These testimonials are clearly marked sample entries with generic, unnamed
 * attributions ("Customer, Didsbury", etc.) and NO star ratings or review counts.
 * Replace `PLACEHOLDER_TESTIMONIALS` in `src/config/siteConfig.ts` with genuine
 * customer reviews before publishing.
 */
export const Testimonials: React.FC = () => {
  const [active, setActive] = useState(0);
  const total = PLACEHOLDER_TESTIMONIALS.length;
  const current = PLACEHOLDER_TESTIMONIALS[active];

  const handlePrev = () => setActive((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActive((prev) => (prev + 1) % total);

  return (
    <section
      id="reviews"
      className="scroll-mt-20 border-b border-[var(--border-soft)] bg-[var(--bg-canvas)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-widest uppercase text-[var(--accent-brass-text)]">
              Client notes
            </p>
            <h2 className="text-display-section mt-3 font-semibold uppercase text-[var(--text-primary)]">
              What local homeowners value most.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
              Sample feedback formats illustrating the types of repair,
              decorating, and maintenance visits we carry out.
            </p>

            <div className="mt-8 flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous sample review"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-soft)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-brass)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-brass)]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next sample review"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-soft)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-brass)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-brass)]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="ml-2 text-xs font-medium text-[var(--text-muted)] tabular-nums">
                {String(active + 1).padStart(2, '0')} /{' '}
                {String(total).padStart(2, '0')}
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[16px] border border-[var(--border-soft)] bg-[var(--bg-elevated)] p-7 shadow-[var(--shadow-subtle)] sm:p-10">
              <blockquote className="font-editorial text-xl leading-relaxed font-normal text-[var(--text-primary)] sm:text-2xl">
                “{current.quote}”
              </blockquote>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-soft)] pt-5">
                <div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {current.attribution}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                    {current.jobType}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {PLACEHOLDER_TESTIMONIALS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActive(idx)}
                      aria-label={`Show sample review ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all ${
                        active === idx
                          ? 'w-7 bg-[var(--accent-brass)]'
                          : 'w-2.5 bg-[var(--border-soft)] hover:bg-[var(--text-muted)]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
