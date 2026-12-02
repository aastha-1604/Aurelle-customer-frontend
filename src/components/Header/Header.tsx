export function Header() {
  return (
    <header className="w-full border-b border-[var(--color-tray-border)] bg-[var(--color-ivory)]/95 backdrop-blur-sm sticky top-0 z-40">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 h-14 sm:h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span
            className="font-serif text-xl sm:text-2xl tracking-[0.18em] text-[var(--color-charcoal)] select-none"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            AURELLE
          </span>
        </div>
        <div className="text-[11px] sm:text-xs tracking-[0.22em] uppercase text-[var(--color-warm-grey)] font-medium">
          Private Viewing
        </div>
      </div>
    </header>
  );
}
