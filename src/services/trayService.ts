import type {
  Article,
  RFIDLatestEvent,
  RFIDLatestEventsResponse,
} from '../types/Article';

/* ============================================================
   FASTAPI ENDPOINTS
   Supports Render cloud and local deployment
   ============================================================ */

const BASE_API_URL = (
  import.meta.env.VITE_API_URL?.trim() ||
  'https://aurelle-rfid-backend.onrender.com'
).replace(/\/+$/, '');

const INVENTORY_API_URL =
  `${BASE_API_URL}/api/inventory/present`;

const EVENTS_API_URL =
  `${BASE_API_URL}/api/events/latest`;

/* ============================================================
   FASTAPI RESPONSE TYPES
   ============================================================ */

interface ApiItem {
  epc: string;
  article_id: string | null;
  name: string;
  article_type?: string;
  metal?: string;
  purity?: string;
  stone?: string;
  weight?: number;
  status: string;
  first_seen?: string;
  last_seen?: string;
  slot_index?: number;
}

interface InventoryResponse {
  count: number;
  items: ApiItem[];
}

/* ============================================================
   DIGITAL TRAY POSITIONS
   25 fixed positions = 5 rows × 5 columns
   ============================================================ */

const positions = [

  // Row 1
  { x: 15, y: 18 },
  { x: 32, y: 18 },
  { x: 50, y: 18 },
  { x: 68, y: 18 },
  { x: 85, y: 18 },

  // Row 2
  { x: 15, y: 34 },
  { x: 32, y: 34 },
  { x: 50, y: 34 },
  { x: 68, y: 34 },
  { x: 85, y: 34 },

  // Row 3
  { x: 15, y: 50 },
  { x: 32, y: 50 },
  { x: 50, y: 50 },
  { x: 68, y: 50 },
  { x: 85, y: 50 },

  // Row 4
  { x: 15, y: 66 },
  { x: 32, y: 66 },
  { x: 50, y: 66 },
  { x: 68, y: 66 },
  { x: 85, y: 66 },

  // Row 5
  { x: 15, y: 82 },
  { x: 32, y: 82 },
  { x: 50, y: 82 },
  { x: 68, y: 82 },
  { x: 85, y: 82 },
];

/* ============================================================
   DETERMINE FIXED JEWELLERY POSITION
   ============================================================ */

function getFixedPosition(
  item: ApiItem,
  index: number
) {

  // Priority 1: Backend's permanent slot index.
  const slot = item.slot_index;

  if (
    typeof slot === 'number' &&
    Number.isInteger(slot) &&
    slot >= 0 &&
    slot < positions.length
  ) {
    return positions[slot];
  }

  // Priority 2: Derive position from article ID.
  const match = item.article_id?.match(/^JWL(\d+)$/i);

  if (match) {

    const articleSlot = Number(match[1]) - 1;

    if (
      articleSlot >= 0 &&
      articleSlot < positions.length
    ) {
      return positions[articleSlot];
    }
  }

  // Fallback for unexpected article IDs.
  return positions[index % positions.length];
}

/* ============================================================
   CONVERT FASTAPI ITEM INTO FRONTEND ARTICLE
   ============================================================ */

function convertToArticle(
  item: ApiItem,
  trayId: string,
  index: number,
  latestEvent?: RFIDLatestEvent
): Article {

  const articleType =
    (item.article_type ?? 'Ring') as Article['type'];

  const articleMetal =
    (item.metal ?? 'Gold') as Article['metal'];

  const articleStone =
    (
      item.stone === 'None'
        ? 'No Stone'
        : item.stone ?? 'No Stone'
    ) as Article['stone'];

  return {

    articleId: item.article_id ?? item.epc,

    name: item.name,

    type: articleType,

    metal: articleMetal,

    stone: articleStone,

    purity: item.purity ?? '',

    weight: item.weight ?? 0,

    trayId: trayId,

    // Fixed position prevents jewellery swapping.
    position: getFixedPosition(item, index),

    // RFID information
    epc: item.epc,

    status:
      item.status === 'present'
        ? 'present'
        : 'absent',

    firstSeen: item.first_seen,

    lastSeen: item.last_seen,

    // Latest meaningful RFID event
    latestEvent: latestEvent?.event_type,

    eventTimestamp: latestEvent?.timestamp,
  };
}

/* ============================================================
   GET CURRENTLY PRESENT JEWELLERY
   ============================================================ */

async function getTraySnapshot(trayId: string) {

  // Fetch inventory and RFID events simultaneously.

  const [
    inventoryResponse,
    eventsResponse,
  ] = await Promise.all([

    fetch(INVENTORY_API_URL, {
      cache: 'no-store',
    }),

    fetch(EVENTS_API_URL, {
      cache: 'no-store',
    }),

  ]);

  /* ----------------------------------------------------------
     CHECK INVENTORY RESPONSE
     ---------------------------------------------------------- */

  if (!inventoryResponse.ok) {

    throw new Error(
      `RFID inventory backend error: ${inventoryResponse.status}`
    );
  }

  /* ----------------------------------------------------------
     CHECK EVENT RESPONSE
     ---------------------------------------------------------- */

  if (!eventsResponse.ok) {

    throw new Error(
      `RFID event backend error: ${eventsResponse.status}`
    );
  }

  /* ----------------------------------------------------------
     READ FASTAPI JSON
     ---------------------------------------------------------- */

  const inventoryData: InventoryResponse =
    await inventoryResponse.json();

  const eventsData: RFIDLatestEventsResponse =
    await eventsResponse.json();

  /* ----------------------------------------------------------
     DISPLAY REGISTERED + PRESENT JEWELLERY
     ---------------------------------------------------------- */

  const articles = inventoryData.items

    .filter(
      (item) =>
        item.status === 'present' &&
        item.article_id !== null
    )

    .map(
      (item, index) => {

        const normalizedEpc =
          item.epc
            .trim()
            .toUpperCase();

        const latestEvent =
          eventsData.events?.[normalizedEpc];

        return convertToArticle(
          item,
          trayId,
          index,
          latestEvent
        );
      }
    );

  return {
    articles,
    events: eventsData.events,
  };
}

/* ============================================================
   GET ARTICLES ON TRAY
   ============================================================ */

export async function getArticlesOnTray(
  trayId: string
): Promise<Article[]> {

  return (await getTraySnapshot(trayId)).articles;
}

/* ============================================================
   GET TRAY ONCE
   ============================================================ */

export async function getTray(
  trayId: string
): Promise<Article[]> {

  return getArticlesOnTray(trayId);
}

/* ============================================================
   REAL-TIME TRAY SUBSCRIPTION
   ============================================================ */

export function subscribeToTray(
  trayId: string,
  callback: (
    articles: Article[],
    events: RFIDLatestEventsResponse['events']
  ) => void
): () => void {

  let active = true;

  let requestInProgress = false;

  const updateTray = async () => {

    // Prevent overlapping API requests.
    if (!active || requestInProgress) {
      return;
    }

    requestInProgress = true;

    try {

      const snapshot = await getTraySnapshot(trayId);

      if (active) {
        callback(snapshot.articles, snapshot.events);
      }

    } catch (error) {

      console.error(
        'RFID backend error:',
        error
      );

      // Preserve the existing tray during
      // temporary network failures.

    } finally {

      requestInProgress = false;
    }
  };

  // Load immediately when Aurelle opens.
  void updateTray();

  // Poll FastAPI every second.
  const interval =
    window.setInterval(
      updateTray,
      1000
    );

  // Cleanup when component closes.
  return () => {

    active = false;

    window.clearInterval(interval);
  };
}