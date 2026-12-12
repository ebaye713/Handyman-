import React from 'react';
import {
  ArrowUpRight,
  DoorOpen,
  Droplets,
  Fence,
  Grid2x2,
  Hammer,
  Layers,
  Package,
  Paintbrush,
  Sparkles,
  Wrench,
} from 'lucide-react';
import type { ServiceItem } from '../config/siteConfig';

interface ServiceCardProps {
  service: ServiceItem;
  onSelectService: (serviceTitle: string) => void;
}

const ICON_MAP: Record<ServiceItem['iconName'], React.FC<{ className?: string }>> = {
  hammer: Hammer,
  package: Package,
  paintbrush: Paintbrush,
  layers: Layers,
  doorOpen: DoorOpen,
  grid: Grid2x2,
  droplets: Droplets,
  fence: Fence,
  sparkles: Sparkles,
  wrench: Wrench,
};

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  onSelectService,
}) => {
  const Icon = ICON_MAP[service.iconName];

  const handleRequestQuote = () => {
    onSelectService(service.title);
    const quoteEl = document.getElementById('quote');
    if (quoteEl) {
      quoteEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <article className="group flex h-full flex-col justify-between rounded-[14px] border border-[var(--border-soft)] bg-[var(--bg-elevated)] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-brass)]/70 hover:shadow-[var(--shadow-subtle)]">
      <div>
        <div className="mb-5 flex items-center justify-between">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--bg-surface)] text-[var(--accent-brass-text)] transition-colors group-hover:bg-[#0B121E] group-hover:text-[#D4A96A] dark:group-hover:bg-[#B98A4B] dark:group-hover:text-[#0F1B2D]">
            <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
          </span>
          <span className="text-xs font-semibold tracking-widest text-[var(--text-muted)] tabular-nums">
            {service.number}
          </span>
        </div>

        <h3 className="font-editorial text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
          {service.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-body)]">
          {service.description}
        </p>
      </div>

      <div className="mt-6 border-t border-[var(--border-soft)] pt-4">
        <button
          type="button"
          onClick={handleRequestQuote}
          className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[var(--accent-brass-text)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-brass)]"
        >
          <span>Request a quote</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </article>
  );
};
