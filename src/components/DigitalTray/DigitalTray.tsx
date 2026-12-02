import type { Article } from '../../types/Article';
import { JewellerySVG } from './JewellerySVG';

interface DigitalTrayProps {
  articles: Article[];
  onArticleClick?: (article: Article) => void;
}

/* ============================================================
   FORMAT EVENT TIME
   ============================================================ */

function formatEventTime(timestamp?: string): string {

  if (!timestamp) {
    return '';
  }

  const date = new Date(timestamp);

  if (Number.isNaN(date.getTime())) {
    return '';
  }

  return date.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

/* ============================================================
   DIGITAL TRAY
   ============================================================ */

export function DigitalTray({
  articles,
  onArticleClick,
}: DigitalTrayProps) {

  return (

    <div className="w-full max-w-xl mx-auto">

      <div
        className="relative w-full aspect-[4/3] rounded-sm overflow-hidden shadow-[0_8px_30px_-12px_rgba(44,42,38,0.18)]"

        style={{
          background:
            'linear-gradient(145deg, #F5EFE6 0%, #EDE4D6 50%, #F3EDE4 100%)',

          border:
            '1px solid var(--color-tray-border)',
        }}
      >

        {/* TRAY BORDER / TEXTURE */}

        <div
          className="absolute inset-3 sm:inset-4 rounded-sm pointer-events-none"

          style={{
            border:
              '1px solid rgba(184, 160, 120, 0.25)',

            background:
              'radial-gradient(ellipse at center, transparent 40%, rgba(184,160,120,0.04) 100%)',
          }}
        />

        {/* INNER SHADOW */}

        <div
          className="absolute inset-0 pointer-events-none"

          style={{
            boxShadow:
              'inset 0 0 40px rgba(44,42,38,0.04)',
          }}
        />

        {/* EMPTY TRAY */}

        {articles.length === 0 ? (

          <div className="absolute inset-0 flex items-center justify-center">

            <p className="text-sm text-[var(--color-soft-grey)] tracking-wide">

              This tray is currently empty.

            </p>

          </div>

        ) : (

          /* ==================================================
             JEWELLERY ITEMS
             ================================================== */

          articles.map((article) => {

            // FIX: Use current RFID presence status only.
            // Old removal events must not hide present articles.

            const isRemoved =
              article.status === 'absent';

            const eventTime =
              formatEventTime(
                article.eventTimestamp
              );

            return (

              <button
                key={article.epc ?? article.articleId}

                type="button"

                onClick={() =>
                  onArticleClick?.(article)
                }

                className={`
                  absolute
                  transform
                  -translate-x-1/2
                  -translate-y-1/2
                  focus:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[var(--color-antique-gold)]
                  rounded-full
                  p-1
                  transition-all
                  duration-700

                  ${
                    isRemoved
                      ? 'opacity-30 scale-75'
                      : 'opacity-100 scale-100 jewellery-item-enter'
                  }
                `}

                style={{
                  left:
                    `${article.position.x}%`,

                  top:
                    `${article.position.y}%`,
                }}

                aria-label={
                  `${article.name}, ${article.type}`
                }
              >

                <div className="relative group">

                  {/* JEWELLERY SVG */}

                  <JewellerySVG
                    type={article.type}

                    metal={article.metal}

                    stone={article.stone}

                    size={44}

                    className={`
                      drop-shadow-sm
                      transition-all
                      duration-700

                      ${
                        isRemoved
                          ? 'grayscale opacity-50'
                          : 'group-hover:scale-110'
                      }
                    `}
                  />

                  {/* HOVER GLOW */}

                  {!isRemoved && (

                    <span
                      className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"

                      style={{
                        boxShadow:
                          '0 0 16px rgba(201, 168, 76, 0.35)',
                      }}
                    />

                  )}

                  {/* REMOVED STATUS + TIMESTAMP */}

                  {isRemoved && (

                    <div
                      className="
                        absolute
                        left-1/2
                        -translate-x-1/2
                        top-full
                        mt-2
                        whitespace-nowrap
                        bg-white/95
                        border
                        border-gray-200
                        shadow-sm
                        rounded-sm
                        px-2
                        py-1
                        text-[9px]
                        sm:text-[10px]
                        text-gray-500
                        pointer-events-none
                        z-20
                      "
                    >

                      Removed from tray

                      {eventTime &&
                        article.latestEvent ===
                          'REMOVED_FROM_TRAY' && (
                          <>
                            {' • '}
                            {eventTime}
                          </>
                        )}

                    </div>

                  )}

                </div>

              </button>

            );
          })
        )}

      </div>

    </div>
  );
}