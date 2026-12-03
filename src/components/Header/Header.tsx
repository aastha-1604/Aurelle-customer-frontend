export function Header() {
  return (
    <header className="w-full border-b border-[var(--color-tray-border)] bg-[var(--color-ivory)]/95 backdrop-blur-sm sticky top-0 z-40">
      <div className="mx-auto max-w-6xl px-4 sm:px-8 h-14 sm:h-16 flex items-center justify-between">

        {/* Brand */}
        <div className="flex items-center gap-3">
          <span
            className="font-serif text-lg sm:text-2xl tracking-[0.18em] text-[var(--color-charcoal)] select-none"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            AURELLE
          </span>
        </div>

        {/* Navigation */}
        <div className="flex items-center gap-3 sm:gap-6">

          <div className="hidden sm:block text-xs tracking-[0.22em] uppercase text-[var(--color-warm-grey)] font-medium">
            Private Viewing
          </div>

          <a
            href="https://aurelle-rfid-backend.onrender.com/rtls-dashboard"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 sm:px-4 py-2 border border-[#B49A65] rounded-md text-[10px] sm:text-xs tracking-wider uppercase font-medium text-[var(--color-charcoal)] hover:bg-[#B49A65] hover:text-white transition-all duration-200"
          >
            Zone Digital Twin ↗
          </a>

        </div>
      </div>
    </header>
  );
}