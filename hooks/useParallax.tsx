'use client';

import React, { useEffect, useRef } from 'react';

/**
 * Subtle scroll parallax. Writes the transform directly to the element
 * (no React re-render per frame) and is disabled for reduced-motion users.
 * The offset is clamped so the element never drifts far from its slot.
 */
export function useParallax(speed = 0.2) {
  const ref = useRef<HTMLDivElement | null>(null);
  const style: React.CSSProperties = { willChange: 'transform' };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    let visible = true;
    const MAX_SHIFT = 28;

    const update = () => {
      frame = 0;
      if (!visible) return;
      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight || document.documentElement.clientHeight;
      const offset = rect.top + rect.height / 2 - windowHeight / 2;
      const raw = -offset * speed;
      const translate = Math.max(-MAX_SHIFT, Math.min(MAX_SHIFT, raw));
      el.style.transform = `translate3d(0, ${translate.toFixed(1)}px, 0)`;
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
    });
    observer.observe(el);

    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [speed]);

  return { ref, style } as const;
}
