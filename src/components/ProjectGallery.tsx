import React, { useState } from 'react';
import { Expand } from 'lucide-react';
import { PLACEHOLDER_PROJECTS } from '../config/siteConfig';
import { Lightbox } from './Lightbox';
import { PlaceholderImage } from './PlaceholderImage';

// PLACEHOLDER: Update `PLACEHOLDER_PROJECTS` in `src/config/siteConfig.ts` with real Manchester jobs and photographs.
export const ProjectGallery: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <section
      id="work"
      className="scroll-mt-20 border-b border-[var(--border-soft)] bg-[var(--bg-surface)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-[var(--accent-brass-text)]">
              Selected work
            </p>
            <h2 className="text-display-section mt-3 font-semibold uppercase text-[var(--text-primary)]">
              Recent finishes and everyday details.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-body)] sm:text-base">
            Representative sample projects across Manchester. Hover or focus a
            panel to expand, or click any photo to view full screen.
          </p>
        </div>

        {/* Desktop interactive image accordion */}
        <div
          className="mt-12 hidden h-[500px] gap-3 md:flex lg:h-[550px]"
          role="list"
          aria-label="Project showcase accordion"
        >
          {PLACEHOLDER_PROJECTS.map((project, idx) => {
            const isExpanded = expandedIndex === idx;
            return (
              <div
                key={project.id}
                role="listitem"
                onMouseEnter={() => setExpandedIndex(idx)}
                className={`group relative overflow-hidden rounded-[14px] border border-[var(--border-soft)] bg-[#0B121E] transition-[flex] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isExpanded ? 'flex-[3.5]' : 'flex-[0.82]'
                }`}
              >
                <button
                  type="button"
                  onFocus={() => setExpandedIndex(idx)}
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open ${project.title} in lightbox`}
                  className="relative block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B98A4B]"
                >
                  {/* PLACEHOLDER: swap PLACEHOLDER_PROJECTS[idx].src in src/config/siteConfig.ts */}
                  <img
                    src={project.src}
                    alt={project.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover transition-transform duration-700 ${
                      isExpanded ? 'scale-100' : 'scale-105 brightness-75'
                    }`}
                  />

                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 transition-opacity duration-300 ${
                      isExpanded
                        ? 'bg-gradient-to-t from-[#0B121E]/90 via-[#0B121E]/25 to-transparent opacity-100'
                        : 'bg-[#0B121E]/45 opacity-80'
                    }`}
                  />

                  <span
                    className={`absolute top-5 left-5 text-xs font-semibold tracking-widest text-[#FBFAF7]/85 tabular-nums transition-opacity duration-300 ${
                      isExpanded ? 'opacity-100' : 'opacity-75'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#0B121E]/60 text-[#FBFAF7] backdrop-blur-sm transition-all duration-300 ${
                      isExpanded ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                    }`}
                  >
                    <Expand className="h-4 w-4" />
                  </span>

                  <div
                    className={`absolute inset-x-0 bottom-0 p-6 text-[#FBFAF7] transition-all duration-300 ${
                      isExpanded
                        ? 'translate-y-0 opacity-100'
                        : 'pointer-events-none translate-y-3 opacity-0'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs font-medium text-[#D4A96A]">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.area}</span>
                    </div>
                    <h3 className="font-editorial mt-1.5 text-3xl font-semibold tracking-tight">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-[#F3EEE6]/90">
                      {project.caption}
                    </p>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Mobile horizontal scroll-snap carousel */}
        <div className="mt-8 -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 no-scrollbar md:hidden">
          {PLACEHOLDER_PROJECTS.map((project, idx) => (
            <article
              key={project.id}
              className="w-[84vw] max-w-[340px] shrink-0 snap-center"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="block w-full overflow-hidden rounded-[14px] border border-[var(--border-soft)] bg-[var(--bg-elevated)] text-left"
              >
                <PlaceholderImage
                  src={project.src}
                  alt={project.alt}
                  aspectClass="aspect-[4/3]"
                  className="rounded-none"
                  revealOnScroll={false}
                />
                <div className="p-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-[var(--accent-brass-text)]">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.area}</span>
                  </div>
                  <h3 className="font-editorial mt-1.5 text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--text-body)]">
                    {project.caption}
                  </p>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      <Lightbox
        projects={PLACEHOLDER_PROJECTS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
};
