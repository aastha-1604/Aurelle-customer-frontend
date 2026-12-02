interface LiveStatusProps {
  trayLabel: string;
  pieceCount: number;
  lastUpdated?: string;
}

export function LiveStatus({ trayLabel, pieceCount, lastUpdated = 'Updated just now' }: LiveStatusProps) {
  return (
    <div className="flex flex-col items-center sm:items-start gap-1.5 py-4 sm:py-5">
      <div className="flex items-center gap-2.5">
        <span
          className="text-sm sm:text-base tracking-[0.2em] font-medium text-[var(--color-charcoal)]"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          {trayLabel}
        </span>
        <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs tracking-wide text-[var(--color-live)] uppercase font-medium">
          <span className="relative flex h-1.5 w-1.5">
            <span className="live-indicator absolute inline-flex h-full w-full rounded-full bg-[var(--color-live)] opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[var(--color-live)]" />
          </span>
          Live Viewing
        </span>
      </div>
      <div className="flex items-center gap-3 text-sm text-[var(--color-warm-grey)]">
        <span>
          Viewing <span className="text-[var(--color-charcoal)] font-medium">{pieceCount}</span>{' '}
          {pieceCount === 1 ? 'piece' : 'pieces'}
        </span>
        <span className="text-[var(--color-soft-grey)] text-xs hidden sm:inline">·</span>
        <span className="text-xs text-[var(--color-soft-grey)] hidden sm:inline">{lastUpdated}</span>
      </div>
    </div>
  );
}
