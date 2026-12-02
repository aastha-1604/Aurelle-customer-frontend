import type { Article } from '../../types/Article';
import { JewellerySVG } from '../DigitalTray/JewellerySVG';

interface JewelleryDetailProps {
  article: Article | null;
  onClose: () => void;
}

export function JewelleryDetail({ article, onClose }: JewelleryDetailProps) {
  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[var(--color-charcoal)]/40 backdrop-blur-[2px]"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="relative w-full max-w-md mx-0 sm:mx-4 bg-[var(--color-ivory)] rounded-t-2xl sm:rounded-sm shadow-2xl overflow-hidden animate-in">
        {/* Close */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full text-[var(--color-warm-grey)] hover:text-[var(--color-charcoal)] hover:bg-black/5 transition-colors"
          aria-label="Close"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <div className="px-6 pt-10 pb-8 sm:px-8 sm:pt-12 sm:pb-10">
          {/* Large visual */}
          <div className="flex justify-center mb-8">
            <div className="w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center rounded-sm bg-[var(--color-tray-surface)] border border-[var(--color-tray-border)]">
              <JewellerySVG
                type={article.type}
                metal={article.metal}
                stone={article.stone}
                size={96}
              />
            </div>
          </div>

          <h2
            id="detail-title"
            className="text-2xl sm:text-3xl text-center text-[var(--color-charcoal)] leading-tight"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {article.name}
          </h2>
          <p className="text-center text-sm text-[var(--color-warm-grey)] mt-1.5 tracking-wide">
            {article.type}
          </p>

          <div className="mt-8 space-y-4">
            <DetailRow label="Article ID" value={article.articleId} />
            <DetailRow label="Metal" value={article.metal} />
            <DetailRow label="Stone" value={article.stone} />
            <DetailRow label="Purity" value={article.purity} />
            <DetailRow label="Weight" value={`${article.weight.toFixed(2)} g`} />
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-baseline border-b border-[var(--color-tray-border)] pb-2.5">
      <span className="text-xs tracking-wide text-[var(--color-soft-grey)] uppercase">{label}</span>
      <span className="text-sm text-[var(--color-charcoal)] font-medium">{value}</span>
    </div>
  );
}
