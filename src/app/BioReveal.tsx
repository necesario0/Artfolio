'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/** Adds `visibleClassName` once the section is 20% on screen (the bio's fade-up). */
export default function BioReveal({
  className,
  visibleClassName,
  children,
}: {
  className: string;
  visibleClassName: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className={`${className} ${visible ? visibleClassName : ''}`}>
      {children}
    </section>
  );
}
