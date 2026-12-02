/**
 * Short branded intro. Pure CSS — it fades itself out (≈1.2s) even if JavaScript is
 * disabled, and is skipped for visitors who prefer reduced motion.
 */
export function Loader() {
  return (
    <div aria-hidden className="loader pointer-events-none fixed inset-0 z-[90] flex items-center justify-center bg-bg">
      <div className="flex flex-col items-center gap-5">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary via-secondary to-highlight font-mono text-lg font-bold text-white shadow-[var(--glow)]">
          ZA
        </span>
        <div className="h-px w-40 overflow-hidden bg-line">
          <div className="loader-bar h-full w-full bg-gradient-to-r from-primary via-secondary to-highlight" />
        </div>
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-subtle">Initializing platform</p>
      </div>
    </div>
  );
}
