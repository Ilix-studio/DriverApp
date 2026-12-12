/**
 * App-level config.
 */

export const appConfig = {
  /** Set EXPO_PUBLIC_API_URL. Use the machine's LAN IP on a physical device. */
  apiUrl: __DEV__
    ? (process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:8000/api')
    : (process.env.EXPO_PUBLIC_PRODUCTION_API_URL ?? process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:8000/api'),
  /**
   * Sample data instead of localMart-BE (src/api/mock-server.ts): any sign-in works and the deliveries
   * come from src/data/mock-deliveries.ts. Off by default (the app talks to localMart-BE); set EXPO_PUBLIC_USE_MOCK_DATA=true for sample data.
   */
  useMockData: process.env.EXPO_PUBLIC_USE_MOCK_DATA === 'true',
  currencySymbol: '₹',
  locale: 'en-IN',
} as const;

/** Money is stored as integer minor units (paise). Format only at the edge. */
export function formatMoney(minor: number) {
  return `${appConfig.currencySymbol}${(minor / 100).toLocaleString(appConfig.locale, {
    minimumFractionDigits: minor % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}
