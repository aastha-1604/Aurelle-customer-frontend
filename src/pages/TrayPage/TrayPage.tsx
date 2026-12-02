import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import type { Article } from '../../types/Article';

import { subscribeToTray } from '../../services/trayService';
import { getTrayMeta } from '../../data/mockTrays';

import { Header } from '../../components/Header/Header';
import { LiveStatus } from '../../components/LiveStatus/LiveStatus';
import { DigitalTray } from '../../components/DigitalTray/DigitalTray';
import { JewelleryCard } from '../../components/JewelleryCard/JewelleryCard';
import { JewelleryDetail } from '../../components/JewelleryDetail/JewelleryDetail';


/* ============================================================
   SETTINGS
   ============================================================ */

// After a jewellery piece is removed, keep it visible
// for 4 seconds so the customer can see the removal time.

const REMOVAL_DISPLAY_TIME = 4000;


/* ============================================================
   TRAY PAGE
   ============================================================ */

export function TrayPage() {

  const { trayId = '' } =
    useParams<{ trayId: string }>();


  const [articles, setArticles] =
    useState<Article[]>([]);


  const [selected, setSelected] =
    useState<Article | null>(null);


  const [loading, setLoading] =
    useState(true);


  const [notFound, setNotFound] =
    useState(false);


  const meta = getTrayMeta(trayId);
  const label = meta?.label ?? trayId.replace('_', ' ');

  useEffect(() => {
    setNotFound(!meta);
    setArticles([]);
    setSelected(null);
    setLoading(Boolean(meta));
    if (!meta) return;

    let previous: Article[] = [];
    const removed = new Map<string, Article>();
    const timers = new Map<string, number>();

    const unsubscribe = subscribeToTray(trayId, (current, events) => {
      const presentIds = new Set(current.map(article => article.articleId));
      for (const id of presentIds) {
        window.clearTimeout(timers.get(id));
        timers.delete(id);
        removed.delete(id);
      }
      for (const article of previous) {
        const id = article.articleId;
        if (presentIds.has(id)) continue;
        const event = events[article.epc?.trim().toUpperCase() ?? ''];
        removed.set(id, {
          ...article,
          status: 'absent',
          latestEvent: 'REMOVED_FROM_TRAY',
          eventTimestamp: event?.event_type === 'REMOVED_FROM_TRAY' ? event.timestamp : undefined,
        });
        timers.set(id, window.setTimeout(() => {
          timers.delete(id);
          removed.delete(id);
          setArticles(existing => existing.filter(item => item.articleId !== id));
        }, REMOVAL_DISPLAY_TIME));
      }
      previous = current;
      setArticles([...current, ...removed.values()]);
      setLoading(false);
    });
    return () => {
      unsubscribe();
      timers.forEach(timer => window.clearTimeout(timer));
    };
  }, [trayId, meta]);

  /* ==========================================================
     TRAY NOT FOUND
     ========================================================== */

  if (notFound) {

    return (

      <div className="min-h-screen bg-[var(--color-ivory)]">

        <Header />


        <main className="max-w-6xl mx-auto px-5 sm:px-8 py-20 text-center">

          <h1
            className="text-2xl text-[var(--color-charcoal)]"
            style={{
              fontFamily:
                'var(--font-serif)',
            }}
          >

            Tray not found

          </h1>


          <p className="mt-3 text-sm text-[var(--color-warm-grey)]">

            The viewing link appears to be invalid.
            Please scan the QR code again.

          </p>

        </main>

      </div>
    );
  }


  /* ==========================================================
     PAGE
     ========================================================== */

  return (

    <div className="min-h-screen bg-[var(--color-ivory)] flex flex-col">

      <Header />


      <main className="flex-1 w-full max-w-6xl mx-auto px-5 sm:px-8 pb-16">


        {/* ====================================================
            LIVE STATUS
           ==================================================== */}

        <LiveStatus
          trayLabel={label}

          pieceCount={
            articles.filter(
              (article) =>
                article.status !== 'absent'
            ).length
          }
        />


        <div className="mt-2 sm:mt-4 grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10">


          {/* =================================================
              DIGITAL TRAY
             ================================================= */}

          <div className="lg:col-span-3">

            {loading ? (

              <div className="w-full max-w-xl mx-auto aspect-[4/3] rounded-sm bg-[var(--color-tray-surface)] animate-pulse" />

            ) : (

              <DigitalTray
                articles={articles}

                onArticleClick={(article) =>
                  setSelected(article)
                }
              />

            )}

          </div>


          {/* =================================================
              DESKTOP JEWELLERY LIST
             ================================================= */}

          <div className="hidden lg:block lg:col-span-2">

            <div className="sticky top-24 space-y-6">


              <div>

                <h2
                  className="text-lg text-[var(--color-charcoal)] mb-1"
                  style={{
                    fontFamily:
                      'var(--font-serif)',
                  }}
                >

                  On this tray

                </h2>


                <p className="text-sm text-[var(--color-warm-grey)]">

                  {
                    articles.filter(
                      (article) =>
                        article.status !==
                        'absent'
                    ).length === 0

                      ? 'No pieces currently present.'

                      : `${
                          articles.filter(
                            (article) =>
                              article.status !==
                              'absent'
                          ).length
                        } piece${
                          articles.filter(
                            (article) =>
                              article.status !==
                              'absent'
                          ).length === 1
                            ? ''
                            : 's'
                        } available for viewing.`
                  }

                </p>

              </div>


              <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">

                {articles.map(
                  (article) => (

                    <JewelleryCard
                      key={article.articleId}

                      article={article}

                      onClick={() =>
                        setSelected(article)
                      }
                    />

                  )
                )}

              </div>

            </div>

          </div>

        </div>


        {/* ===================================================
            MOBILE JEWELLERY LIST
           =================================================== */}

        <section className="mt-10 lg:hidden">


          <h2
            className="text-lg sm:text-xl text-[var(--color-charcoal)] mb-4"
            style={{
              fontFamily:
                'var(--font-serif)',
            }}
          >

            On this tray

          </h2>


          {articles.length === 0 ? (

            <p className="text-sm text-[var(--color-soft-grey)] py-8 text-center">

              This tray is currently empty.

            </p>

          ) : (

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">

              {articles.map(
                (article) => (

                  <JewelleryCard
                    key={article.articleId}

                    article={article}

                    onClick={() =>
                      setSelected(article)
                    }
                  />

                )
              )}

            </div>

          )}

        </section>

      </main>


      {/* =====================================================
          JEWELLERY DETAIL MODAL
         ===================================================== */}

      <JewelleryDetail
        article={selected}

        onClose={() =>
          setSelected(null)
        }
      />

    </div>
  );
}