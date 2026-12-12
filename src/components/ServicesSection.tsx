import React, { useState } from 'react';
import { SERVICES } from '../config/siteConfig';
import { ServiceCard } from './ServiceCard';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

type FilterKey = 'all' | 'joinery' | 'surfaces' | 'repairs';

const FILTER_TABS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All services' },
  { key: 'joinery', label: 'Joinery & doors' },
  { key: 'surfaces', label: 'Painting & tiling' },
  { key: 'repairs', label: 'Repairs & exterior' },
];

const SERVICE_GROUP: Record<string, Exclude<FilterKey, 'all'>> = {
  'general-repairs': 'repairs',
  'flat-pack-assembly': 'joinery',
  'painting-decorating': 'surfaces',
  'shelving-mounting': 'joinery',
  'door-lock-fitting': 'joinery',
  'tiling-grouting': 'surfaces',
  'plumbing-odd-jobs': 'repairs',
  'garden-fencing': 'repairs',
  'silicone-sealing': 'surfaces',
  'small-property-maintenance': 'repairs',
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
}) => {
  const [filter, setFilter] = useState<FilterKey>('all');

  const visibleServices =
    filter === 'all'
      ? SERVICES
      : SERVICES.filter((s) => SERVICE_GROUP[s.id] === filter);

  return (
    <section
      id="services"
      className="scroll-mt-20 border-b border-[var(--border-soft)] bg-[var(--bg-canvas)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-[var(--accent-brass-text)]">
              Services
            </p>
            <h2 className="text-display-section mt-3 font-semibold uppercase text-[var(--text-primary)]">
              Practical home repairs and improvements, done properly.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-body)] sm:text-base">
            From a single loose door handle to a full list of jobs around the
            house—select any service below to pre-fill your quote request.
          </p>
        </div>

        {/* Interactive filter bar */}
        <div
          role="tablist"
          aria-label="Filter services by trade"
          className="mt-9 inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-1.5"
        >
          {FILTER_TABS.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.key)}
                className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-brass)] ${
                  active
                    ? 'bg-[#0B121E] text-[#FBFAF7] dark:bg-[#B98A4B] dark:text-[#0F1B2D]'
                    : 'text-[var(--text-body)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {visibleServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onSelectService={onSelectService}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
