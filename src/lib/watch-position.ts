import * as Location from 'expo-location';

/** Follows the phone's position lightly (every 15 s or 50 m) until the returned function is called. */
export async function watchPosition(onPosition: (at: { lat: number; lng: number }) => void): Promise<() => void> {
  const subscription = await Location.watchPositionAsync(
    { accuracy: Location.Accuracy.Balanced, timeInterval: 15_000, distanceInterval: 50 },
    (p) => onPosition({ lat: p.coords.latitude, lng: p.coords.longitude }),
  );
  return () => subscription.remove();
}
