import type { Tray } from '../types/Article';
import { mockArticles } from './mockArticles';

// Initial tray configurations – articleIds that start on each tray
export const initialTrayState: Record<string, string[]> = {
  TRAY_001: ['ART001', 'ART002', 'ART003', 'ART004', 'ART005', 'ART006', 'ART007'],
  TRAY_002: ['ART008', 'ART009', 'ART010', 'ART011', 'ART012', 'ART013', 'ART014', 'ART015'],
  TRAY_003: ['ART016', 'ART017', 'ART018', 'ART019', 'ART020', 'ART021', 'ART022', 'ART023', 'ART024', 'ART025'],
};

export const mockTrays: Tray[] = [
  {
    trayId: 'TRAY_001',
    label: 'TRAY 01',
    articleIds: initialTrayState.TRAY_001,
  },
  {
    trayId: 'TRAY_002',
    label: 'TRAY 02',
    articleIds: initialTrayState.TRAY_002,
  },
  {
    trayId: 'TRAY_003',
    label: 'TRAY 03',
    articleIds: initialTrayState.TRAY_003,
  },
];

export const getTrayMeta = (trayId: string): Tray | undefined =>
  mockTrays.find((t) => t.trayId === trayId);

export const getArticlesForTray = (trayId: string): typeof mockArticles => {
  const ids = initialTrayState[trayId] ?? [];
  return mockArticles.filter((a) => ids.includes(a.articleId));
};
