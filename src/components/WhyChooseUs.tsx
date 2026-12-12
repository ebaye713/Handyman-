import React, { useEffect, useRef, useState } from 'react';
import { WHY_CHOOSE_US, WHY_US_IMAGE } from '../config/siteConfig';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { PlaceholderImage } from './PlaceholderImage';

export const WhyChooseUs: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [parallaxY, setParallaxY] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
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
      const viewportH = window.innerHeight || 800;
      const centerDelta = (rect.top + rect.height / 2 - viewportH / 2) / viewportH;
      setParallaxY(Math.max(-24, Math.min(24, centerDelta * -26)));
      rafId = 0;
    };

    const onScroll = () => {
      if (!desktopMq.matches) return;
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    if (window.matchMedia && !window.matchMedia('(hover: hover)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: ny * -3.5, ry: nx * 3.5 });
  };

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="scroll-mt-20 overflow-hidden border-b border-[var(--border-soft)] bg-[var(--bg-surface)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Architectural craft photo with faded display text tucked behind frame edges */}
          <div className="relative lg:col-span-6">
            <div
              onPointerMove={handlePointerMove}
              onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
              className="sticky top-28"
              style={{ perspective: '1100px' }}
            >
              {/* Faded architectural typography layered behind the craft photo frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-8 -left-4 z-0 select-none font-monument uppercase leading-none text-[var(--text-primary)]/[0.06]"
                style={{
                  fontSize: 'clamp(4.5rem, 9vw, 8.2rem)',
                  transform: reducedMotion
                    ? undefined
                    : `translate3d(0, ${parallaxY * -0.45}px, 0)`,
                }}
              >
                BUILT TRUE
              </div>

              <div
                className="relative z-10"
                style={{
                  transform: reducedMotion
                    ? undefined
                    : `translate3d(0, ${parallaxY}px, 0) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <PlaceholderImage
                  src={WHY_US_IMAGE.src}
                  alt={WHY_US_IMAGE.alt}
                  aspectClass="aspect-[4/3] lg:aspect-[4/4.4]"
                  className="border border-[var(--border-soft)] shadow-[var(--shadow-subtle)]"
                  imgClassName="scale-[1.03]"
                />
                <div className="mt-3.5 flex items-center justify-between text-xs font-medium text-[var(--text-muted)]">
                  <span>{WHY_US_IMAGE.caption}</span>
                  <span className="tabular-nums">01 — 05</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Five grounded reasons */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold tracking-widest uppercase text-[var(--accent-brass-text)]">
              Why choose us
            </p>
            <h2 className="text-display-section mt-3 font-semibold uppercase text-[var(--text-primary)]">
              Quiet precision, respectful of your home.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-body)]/82">
              Good handyman work is as much about how a visit feels as the
              finished repair. We keep things straightforward from the first
              message to sweeping up at the end.
            </p>

            <ol className="mt-10 divide-y divide-[var(--border-soft)] border-t border-b border-[var(--border-soft)]">
              {WHY_CHOOSE_US.map((item, idx) => (
                <li key={item.title} className="py-5 sm:py-6">
                  <div className="flex items-start gap-5">
                    <span className="mt-1 text-xs font-semibold tracking-wider text-[var(--accent-brass-text)] tabular-nums">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="font-editorial text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-body)] sm:text-base">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};
