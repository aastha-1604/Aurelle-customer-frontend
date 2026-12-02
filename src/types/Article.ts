export type JewelleryType =
  | 'Ring'
  | 'Bangle'
  | 'Bracelet'
  | 'Chain'
  | 'Necklace'
  | 'Earrings'
  | 'Pendant';


export type Metal =
  | 'Gold'
  | 'Silver'
  | 'Platinum'
  | 'Rose Gold';


export type Stone =
  | 'Diamond'
  | 'Ruby'
  | 'Emerald'
  | 'Sapphire'
  | 'Pearl'
  | 'No Stone';


/* ============================================================
   POSITION
   ============================================================ */

export interface Position {
  x: number; // percentage 0-100
  y: number; // percentage 0-100
}


/* ============================================================
   RFID EVENT TYPES

   Only two movement events are used:
   1. PLACED_ON_TRAY
   2. REMOVED_FROM_TRAY
   ============================================================ */

export type RFIDEventType =
  | 'PLACED_ON_TRAY'
  | 'REMOVED_FROM_TRAY';


/* ============================================================
   ARTICLE
   ============================================================ */

export interface Article {

  articleId: string;

  name: string;

  type: JewelleryType;

  metal: Metal;

  stone: Stone;

  purity: string;

  weight: number; // grams

  trayId: string;

  position: Position;


  /* ----------------------------------------------------------
     RFID / REAL-TIME INFORMATION
     ---------------------------------------------------------- */

  // EPC received from the physical RFID tag
  epc?: string;


  // Current physical state of the jewellery
  status?: 'present' | 'absent';


  // Time when the current placement session started
  firstSeen?: string;


  // Most recent physical RFID read
  lastSeen?: string;


  /* ----------------------------------------------------------
     MOVEMENT EVENT INFORMATION
     ---------------------------------------------------------- */

  // Either:
  // PLACED_ON_TRAY
  // REMOVED_FROM_TRAY

  latestEvent?: RFIDEventType;


  // Timestamp belonging to latestEvent
  eventTimestamp?: string;
}


/* ============================================================
   TRAY
   ============================================================ */

export interface Tray {

  trayId: string;

  label: string;

  articleIds: string[];
}


/* ============================================================
   FASTAPI LATEST EVENT
   ============================================================ */

export interface RFIDLatestEvent {

  event_id: string;

  epc: string;

  article_id: string;

  tray_id: string;

  event_type: RFIDEventType;

  timestamp: string;
}


/* ============================================================
   FASTAPI /api/events/latest RESPONSE
   ============================================================ */

export interface RFIDLatestEventsResponse {

  count: number;

  events: Record<string, RFIDLatestEvent>;
}