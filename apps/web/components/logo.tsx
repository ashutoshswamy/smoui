/** The smoui mark: a geometric S drawn from two circles, on a rounded tile. Colors come from the site's theme variables, so the tile and the S change with light and dark. */
export function Logo({ size = 28, wordmark = true, className = "" }: { size?: number; wordmark?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width={size} height={size} viewBox="0 0 32 32" role={wordmark ? undefined : "img"} aria-label={wordmark ? undefined : "smoui"} aria-hidden={wordmark || undefined} className="shrink-0">
        <rect width="32" height="32" rx="9" style={{ fill: "var(--accent)" }} />
        <path d="M21.5 11.5A5.5 5.5 0 1 0 16 17A5.5 5.5 0 1 1 10.5 22.5" fill="none" strokeWidth="3.4" strokeLinecap="round" style={{ stroke: "var(--on-accent)" }} />
      </svg>
      {wordmark && <span className="font-display font-semibold tracking-tight max-[339px]:hidden">smoui</span>}
    </span>
  );
}
