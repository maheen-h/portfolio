import { useEffect, useRef, useState } from 'react';

/* The Global Pathways AI prototype, shown in a browser-style window with its own scroll.
   Loaded on demand into its own shadow root and design system. */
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
    <div className="mx-auto max-w-[1080px] overflow-hidden rounded-[14px] border border-rule bg-sheet shadow-[0_40px_100px_-40px_rgba(0,0,0,.9)]">
      <div className="flex h-10 items-center gap-2 border-b border-rule px-4" aria-hidden="true">
        <span className="h-3 w-3 rounded-full bg-[#4a463f]" />
        <span className="h-3 w-3 rounded-full bg-[#4a463f]" />
        <span className="h-3 w-3 rounded-full bg-[#4a463f]" />
        <span className="ml-3 truncate rounded-md bg-tile px-3 py-1 text-[12.5px] text-muted">Global Pathways AI · interactive demo · sample data</span>
      </div>
      <div data-gp-scroll className="h-[560px] overflow-y-auto overscroll-contain bg-white sm:h-[620px]">
        {failed ? (
          <p className="p-8 text-[15px] text-night">The demo didn’t load. Refresh the page to try again.</p>
        ) : (
          <div ref={host} />
        )}
      </div>
    </div>
  );
}
