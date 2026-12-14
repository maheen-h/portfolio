import { useEffect, useRef, type ReactNode, type CSSProperties } from 'react';

/** Fades and glides its content in the first time it scrolls into view. */
export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) { el.classList.add('is-in'); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { el.classList.add('is-in'); io.disconnect(); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const style: CSSProperties = { transitionDelay: `${delay}ms` };
  return <div ref={ref} className={`reveal ${className}`} style={style}>{children}</div>;
}

/** Inline style for a staggered entrance on page load. */
export const stagger = (i: number): CSSProperties => ({ animationDelay: `${120 + i * 110}ms` });
