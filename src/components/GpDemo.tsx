import { useEffect, useRef, useState } from 'react';

/* The Global Pathways AI prototype, loaded on demand into its own shadow root and design system. */
export function GpDemo() {
  const host = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    import('../gp/mount')
      .then(({ mountGlobalPathways }) => {
        if (!cancelled && host.current) cleanup = mountGlobalPathways(host.current);
      })
      .catch(() => setFailed(true));
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return (
    <div className="overflow-hidden rounded-[12px] border border-rule bg-white shadow-[0_30px_80px_-40px_rgba(0,0,0,.8)]">
      {failed ? (
        <p className="p-8 text-[15px] text-night">The demo didn’t load. Refresh the page to try again.</p>
      ) : (
        <div ref={host} className="min-h-[70vh]" />
      )}
    </div>
  );
}
