import React, { useEffect, useRef, useState } from 'react';
import { Hammer } from 'lucide-react';

interface PlaceholderImageProps {
  // PLACEHOLDER: Replace image `src` values in `src/config/siteConfig.ts` with real project photos.
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  revealOnScroll?: boolean;
}

/**
 * Reusable photographic container with:
 * - Clear aspect-ratio box to prevent layout shift
 * - Blurred warm-sand skeleton while loading
 * - Clip-path + scale settle reveal on viewport entry
 * - Graceful architectural fallback if an image ever fails to load
 */
export const PlaceholderImage: React.FC<PlaceholderImageProps> = ({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  className = '',
  imgClassName = '',
  priority = false,
  revealOnScroll = true,
}) => {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [revealed, setRevealed] = useState(!revealOnScroll);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!revealOnScroll) {
      setRevealed(true);
      return;
    }
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [revealOnScroll]);

  return (
    <div
      ref={wrapperRef}
      className={`relative overflow-hidden rounded-[14px] bg-[var(--bg-surface)] ${aspectClass} ${
        revealOnScroll
          ? revealed
            ? 'reveal-clip-visible'
            : 'reveal-clip-init'
          : ''
      } ${className}`}
    >
      {/* Warm-sand loading skeleton */}
      {!loaded && !failed && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-[var(--bg-surface)]"
        />
      )}

      {failed ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[var(--bg-surface)] p-6 text-center text-[var(--text-muted)]">
          <Hammer className="h-6 w-6 text-[var(--accent-brass)]" aria-hidden="true" />
          <span className="text-xs font-medium">{alt}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-opacity duration-500 ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}
    </div>
  );
};
