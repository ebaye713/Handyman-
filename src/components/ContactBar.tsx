import React, { useEffect, useState } from 'react';
import { MessageCircle, Phone, FileText } from 'lucide-react';
import { BUSINESS } from '../config/siteConfig';

/**
 * Persistent mobile bottom action bar (Call, WhatsApp, Get a quote).
 * Hidden while on the initial mobile homepage landing screen (`y < 360px`)
 * so the landing viewport stays uncluttered, then reveals cleanly on scroll.
 */
export const ContactBar: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      setVisible(window.scrollY > 360);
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

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border-soft)] bg-[var(--bg-header-frost)] px-3 py-2 backdrop-blur-md transition-all duration-300 md:hidden ${
        visible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : 'translate-y-full opacity-0 pointer-events-none'
      }`}
      role="region"
      aria-label="Quick contact actions"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={BUSINESS.phoneHref}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-elevated)] px-2 text-xs font-semibold text-[var(--text-primary)] active:scale-[0.98] transition-transform"
        >
          <Phone className="h-3.5 w-3.5 text-[var(--accent-brass-text)]" aria-hidden="true" />
          <span className="whitespace-nowrap">Call</span>
        </a>

        <a
          href={BUSINESS.whatsappPrefilledUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-elevated)] px-2 text-xs font-semibold text-[var(--text-primary)] active:scale-[0.98] transition-transform"
        >
          <MessageCircle
            className="h-3.5 w-3.5 text-[var(--accent-brass-text)]"
            aria-hidden="true"
          />
          <span className="whitespace-nowrap">WhatsApp</span>
        </a>

        <a
          href="#quote"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#0F1B2D] px-2 text-xs font-semibold text-[#FBFAF7] dark:bg-[#B98A4B] dark:text-[#0F1B2D] active:scale-[0.98] transition-transform"
        >
          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="whitespace-nowrap">Get a quote</span>
        </a>
      </div>
    </div>
  );
};
