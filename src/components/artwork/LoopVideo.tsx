'use client';

import { useEffect, useRef } from 'react';

interface LoopVideoProps {
  src: string;
  type?: string;
  poster: string;
  width: number;
  height: number;
  className?: string;
}

/**
 * A muted looping preview that downloads nothing until it scrolls into view,
 * plays only while visible, and stays on its poster for reduced motion.
 * Formats the browser cannot play (MKV on Safari) also stay on the poster.
 */
export default function LoopVideo({ src, type, poster, width, height, className }: LoopVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;

    const sync = () => {
      if (visible && !reducedMotion.matches) {
        video.play().catch(() => {
          // Unsupported format or autoplay refused: the poster stays.
        });
      } else {
        video.pause();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    reducedMotion.addEventListener('change', sync);

    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener('change', sync);
    };
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      poster={poster}
      width={width}
      height={height}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
    >
      <source src={src} type={type} />
    </video>
  );
}
