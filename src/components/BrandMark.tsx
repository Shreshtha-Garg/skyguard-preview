interface BrandMarkProps {
  compact?: boolean;
  onDark?: boolean;
}

export function BrandMark({ compact = false, onDark = false }: BrandMarkProps) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-sm bg-[#11182a] ${
          compact ? 'h-8 w-10 border border-white/15' : 'h-9 w-11 border border-[var(--border-strong)] '
        }`}
      >
        <img
          src="/images/logo-256.webp"
          alt="SkyGuard Gutters"
          width={256}
          height={210}
          className="h-full w-full object-contain p-0.5"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-[var(--font-display)] text-[0.95rem] font-bold tracking-[0.06em] ${
            onDark ? 'text-white' : 'text-[var(--ink)]'
          }`}
        >
          SKYGUARD
        </span>
        <span
          className={`mt-0.5 font-[var(--font-mono)] text-[0.625rem] font-medium tracking-[0.16em] ${
            onDark ? 'text-[#d9b44a]' : 'text-[var(--accent-brass)]'
          }`}
        >
          GUTTERS
        </span>
      </span>
    </span>
  );
}
