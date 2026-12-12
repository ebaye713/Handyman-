import React, { useEffect, useRef, useState } from 'react';
import { HOW_IT_WORKS } from '../config/siteConfig';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { PlaceholderImage } from './PlaceholderImage';

export const HowItWorks: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [displacementScale, setDisplacementScale] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const prevIndexRef = useRef(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia('(min-width: 1024px)').matches) {
      return;
    }
    const els = stepRefs.current.filter(Boolean) as HTMLDivElement[];
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-step-index'));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        });
      },
      {
        rootMargin: '-38% 0px -38% 0px',
        threshold: 0.1,
      }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (prevIndexRef.current === activeIndex) return;
    prevIndexRef.current = activeIndex;

    if (
      reducedMotion ||
      typeof window === 'undefined' ||
      !window.matchMedia('(min-width: 1024px)').matches
    ) {
      setDisplacementScale(0);
      return;
    }

    let rafId = 0;
    const duration = 560;
    const start = performance.now();

    const animate = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const bell = Math.sin(t * Math.PI);
      setDisplacementScale(Math.round(bell * 26));
      if (t < 1) {
        rafId = window.requestAnimationFrame(animate);
      } else {
        setDisplacementScale(0);
      }
    };

    rafId = window.requestAnimationFrame(animate);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [activeIndex, reducedMotion]);

  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 border-b border-white/10 bg-[#0B121E] py-20 text-[#FBFAF7] sm:py-28"
    >
      <svg className="sr-only" width="0" height="0" aria-hidden="true">
        <defs>
          <filter id="liquid-step-morph">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.015 0.02"
              numOctaves="2"
              seed="4"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale={displacementScale}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#D4A96A]">
            How it works
          </p>
          <h2 className="text-display-section mt-3 font-semibold uppercase text-[#FBFAF7]">
            Three straightforward steps from enquiry to finished job.
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-6 lg:col-span-5 lg:space-y-24 lg:py-8">
            {HOW_IT_WORKS.map((item, idx) => {
              const isActive = activeIndex === idx;
              return (
                <div
                  key={item.step}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  data-step-index={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`cursor-pointer rounded-[14px] border p-6 transition-all duration-300 sm:p-8 ${
                    isActive
                      ? 'border-[#B98A4B]/75 bg-[#121D2E] shadow-xl'
                      : 'border-white/12 bg-white/[0.03] opacity-75 hover:opacity-100'
                  }`}
                >
                  <span className="text-xs font-semibold tracking-widest uppercase text-[#D4A96A] tabular-nums">
                    Step {item.step}
                  </span>

                  <h3 className="font-editorial mt-3 text-3xl font-semibold tracking-tight uppercase text-[#FBFAF7]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-base font-medium text-[#F3EEE6]">
                    {item.summary}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#D6D0C5]/85">
                    {item.detail}
                  </p>

                  <div className="mt-5 lg:hidden">
                    <PlaceholderImage
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      aspectClass="aspect-[4/3]"
                      revealOnScroll={false}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="hidden lg:col-span-7 lg:block">
            <div className="sticky top-28">
              <div
                className="relative aspect-[4/3] overflow-hidden rounded-[16px] border border-white/15 bg-[#121D2E] shadow-2xl"
                style={{
                  filter:
                    !reducedMotion && displacementScale > 0
                      ? 'url(#liquid-step-morph)'
                      : undefined,
                }}
              >
                {HOW_IT_WORKS.map((item, idx) => {
                  const isActive = activeIndex === idx;
                  return (
                    <div
                      key={item.step}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 transition-all duration-700 ease-out ${
                        isActive
                          ? 'opacity-100 scale-100'
                          : 'pointer-events-none opacity-0 scale-[1.04]'
                      }`}
                    >
                      {/* PLACEHOLDER: swap HOW_IT_WORKS[idx].imageSrc in src/config/siteConfig.ts */}
                      <img
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0B121E]/85 via-[#0B121E]/35 to-transparent"
                      />
                      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-[#FBFAF7]">
                        <div>
                          <p className="text-xs font-medium tracking-wider text-[#D4A96A] tabular-nums">
                            Step {item.step} · {item.title}
                          </p>
                          <p className="font-editorial mt-1 text-2xl font-medium tracking-tight">
                            {item.imageCaption}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center justify-between px-1 text-xs font-medium text-[#A9A295]">
                <span>Scroll to step through the process</span>
                <div className="flex items-center gap-2">
                  {HOW_IT_WORKS.map((item, idx) => (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`View step ${item.step}: ${item.title}`}
                      className={`h-1.5 rounded-full transition-all ${
                        activeIndex === idx
                          ? 'w-8 bg-[#B98A4B]'
                          : 'w-2.5 bg-white/20 hover:bg-white/40'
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
