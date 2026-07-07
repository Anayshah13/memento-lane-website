/** Recreates the MementoLane wordmark: film reel + two-tone name + trailing filmstrip. */
export function Logo({ className = "h-8" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 48 48" className="h-full w-auto" aria-hidden="true">
        <g fill="#ee5f77">
          <ellipse cx="24" cy="38" rx="17" ry="5" opacity="0.9" />
          <ellipse cx="24" cy="33" rx="18" ry="6" opacity="0.95" />
          <circle cx="24" cy="21" r="17" />
        </g>
        <g fill="#141414">
          <circle cx="24" cy="21" r="4" />
          <circle cx="24" cy="11" r="4.2" />
          <circle cx="24" cy="31" r="4.2" />
          <circle cx="14" cy="21" r="4.2" />
          <circle cx="34" cy="21" r="4.2" />
        </g>
      </svg>
      <span className="font-body text-xl font-bold tracking-tight leading-none">
        <span className="text-cream">Memento</span>
        <span className="text-[#ee5f77]">Lane</span>
      </span>
    </span>
  );
}
