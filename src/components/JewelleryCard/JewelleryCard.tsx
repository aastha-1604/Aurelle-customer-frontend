import type { Article } from '../../types/Article';
import { JewellerySVG } from '../DigitalTray/JewellerySVG';


interface JewelleryCardProps {
  article: Article;
  onClick?: () => void;
}


/* ============================================================
   FORMAT RFID TIMESTAMP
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
   JEWELLERY CARD
   ============================================================ */

export function JewelleryCard({
  article,
  onClick,
}: JewelleryCardProps) {

  const eventTime =
    formatEventTime(article.eventTimestamp);


  /* ==========================================================
     RFID STATE

     Only two movement events are supported:

     1. PLACED_ON_TRAY
     2. REMOVED_FROM_TRAY
     ========================================================== */

  const isRemoved =
    article.status === 'absent' ||
    article.latestEvent === 'REMOVED_FROM_TRAY';


  const isPlaced =
    article.status === 'present' &&
    article.latestEvent === 'PLACED_ON_TRAY';


  return (

    <button
      type="button"
      onClick={onClick}
      className={`
        group
        w-full
        text-left
        bg-white/60
        hover:bg-white
        border
        rounded-sm
        p-4
        sm:p-5
        transition-all
        duration-300
        focus:outline-none
        focus-visible:ring-2
        focus-visible:ring-[var(--color-antique-gold)]

        ${
          isRemoved
            ? 'opacity-60 border-[var(--color-soft-grey)]'
            : 'border-[var(--color-tray-border)] hover:border-[var(--color-champagne)]'
        }
      `}
    >

      <div className="flex items-start gap-4">


        {/* ====================================================
            JEWELLERY IMAGE
           ==================================================== */}

        <div
          className={`
            flex-shrink-0
            w-14
            h-14
            sm:w-16
            sm:h-16
            flex
            items-center
            justify-center
            rounded-sm
            bg-[var(--color-tray-surface)]
            border
            border-[var(--color-tray-border)]
            transition-all
            duration-300

            ${
              isRemoved
                ? 'opacity-50 scale-95'
                : 'group-hover:scale-105'
            }
          `}
        >

          <JewellerySVG
            type={article.type}
            metal={article.metal}
            stone={article.stone}
            size={40}
          />

        </div>


        {/* ====================================================
            JEWELLERY INFORMATION
           ==================================================== */}

        <div className="flex-1 min-w-0">

          <h3
            className="text-base sm:text-lg text-[var(--color-charcoal)] leading-tight truncate"
            style={{
              fontFamily: 'var(--font-serif)',
            }}
          >
            {article.name}
          </h3>


          <p className="text-xs sm:text-sm text-[var(--color-warm-grey)] mt-0.5 tracking-wide">
            {article.type}
          </p>


          {/* ==================================================
              RFID STATUS + TIMESTAMP
             ================================================== */}

          {(article.latestEvent || article.status) && (

            <div
              className={`
                mt-2
                inline-flex
                items-center
                gap-2
                px-2.5
                py-1.5
                rounded-sm
                text-[11px]
                sm:text-xs
                font-medium

                ${
                  isRemoved
                    ? 'bg-gray-100 text-gray-500'
                    : 'bg-emerald-50 text-emerald-700'
                }
              `}
            >


              {/* STATUS INDICATOR */}

              <span
                className={`
                  inline-block
                  w-2
                  h-2
                  rounded-full

                  ${
                    isRemoved
                      ? 'bg-gray-400'
                      : 'bg-emerald-500'
                  }
                `}
              />


              {/* ==================================================
                  REMOVED FROM TRAY
                 ================================================== */}

              {isRemoved && (

                <span>

                  Removed from tray

                  {eventTime && (
                    <>
                      {' • '}
                      {eventTime}
                    </>
                  )}

                </span>

              )}


              {/* ==================================================
                  PLACED ON TRAY
                 ================================================== */}

              {!isRemoved && isPlaced && (

                <span>

                  Placed on tray

                  {eventTime && (
                    <>
                      {' • '}
                      {eventTime}
                    </>
                  )}

                </span>

              )}


              {/* ==================================================
                  FALLBACK

                  Used if jewellery is present but event information
                  has not yet loaded.
                 ================================================== */}

              {!isRemoved && !isPlaced && (

                <span>
                  On tray
                </span>

              )}

            </div>

          )}


          {/* ==================================================
              PRODUCT DETAILS
             ================================================== */}

          <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-[11px] sm:text-xs">


            <div>

              <span className="text-[var(--color-soft-grey)]">
                Metal
              </span>

              <p className="text-[var(--color-charcoal)] font-medium">
                {article.metal}
              </p>

            </div>


            <div>

              <span className="text-[var(--color-soft-grey)]">
                Stone
              </span>

              <p className="text-[var(--color-charcoal)] font-medium">
                {article.stone}
              </p>

            </div>


            <div>

              <span className="text-[var(--color-soft-grey)]">
                Purity
              </span>

              <p className="text-[var(--color-charcoal)] font-medium">
                {article.purity}
              </p>

            </div>


            <div>

              <span className="text-[var(--color-soft-grey)]">
                Weight
              </span>

              <p className="text-[var(--color-charcoal)] font-medium">
                {article.weight.toFixed(2)} g
              </p>

            </div>


          </div>

        </div>

      </div>

    </button>
  );
}