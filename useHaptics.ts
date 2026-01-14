
import { useCallback } from 'react';
import { HapticPatterns } from '../types';

export const useHaptics = () => {
  const trigger = useCallback((pattern: number[]) => {
    if ('vibrate' in navigator) {
      navigator.vibrate(pattern);
    } else {
      console.log('Haptic Triggered:', pattern);
    }
  }, []);

  const tap = () => trigger(HapticPatterns.TAP);
  const success = () => trigger(HapticPatterns.SUCCESS);
  const error = () => trigger(HapticPatterns.ERROR);
  const heartbeat = () => trigger(HapticPatterns.HEARTBEAT);

  return { tap, success, error, heartbeat };
};
