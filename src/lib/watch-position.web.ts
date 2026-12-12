/**
 * The browser's own watch. expo-location's web `watchPositionAsync` (SDK 58) emits each update under the
 * browser's watch id instead of its own, so its callback never runs on web.
 */
export async function watchPosition(onPosition: (at: { lat: number; lng: number }) => void): Promise<() => void> {
  const id = navigator.geolocation.watchPosition(
    (p) => onPosition({ lat: p.coords.latitude, lng: p.coords.longitude }),
    () => undefined,
    { maximumAge: 15_000 },
  );
  return () => navigator.geolocation.clearWatch(id);
}
