import * as Location from 'expo-location';
import { useEffect } from 'react';

import { watchPosition } from './watch-position';

/**
 * Where the driver is, sent with each deliveries poll so the backend can start trips from here and put
 * the nearest waiting delivery first. Followed only while the driver is online, at a light setting
 * (`watchPosition`), and never in the background.
 */

let latest: { lat: number; lng: number } | null = null;

/** The latest position, or null before the first fix or without permission. */
export const driverPosition = () => latest;

/** Follows the driver's position while `online`, asking for permission the first time. */
export function useDriverPosition(online: boolean) {
  useEffect(() => {
    if (!online) return;
    let stop: (() => void) | undefined;
    let stopped = false;
    void (async () => {
      try {
        const { granted } = await Location.requestForegroundPermissionsAsync();
        if (!granted || stopped) return;
        const s = await watchPosition((at) => {
          latest = at;
        });
        if (stopped) s();
        else stop = s;
      } catch {
        // Without a position, trips start at the shop; nothing else changes.
      }
    })();
    return () => {
      stopped = true;
      stop?.();
    };
  }, [online]);
}
