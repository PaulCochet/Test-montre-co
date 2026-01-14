
export enum WatchScreen {
  CLOCK = 'CLOCK',
  APPS = 'APPS',
  HEALTH = 'HEALTH',
  NOTIFICATIONS = 'NOTIFICATIONS',
  SETTINGS = 'SETTINGS',
  AI_ANALYZE = 'AI_ANALYZE'
}

export interface HapticPattern {
  name: string;
  pattern: number[];
}

export const HapticPatterns = {
  TAP: [20],
  SUCCESS: [10, 50, 10],
  ERROR: [50, 100, 50, 100],
  WARNING: [30, 30, 30],
  HEARTBEAT: [40, 60, 40]
};
