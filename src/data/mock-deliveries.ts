import type { DeliveryDto } from './mappers';
import type { Trip } from './types';

/**
 * Sample deliveries for mock mode (`appConfig.useMockData`), in the backend's wire shape. They carry the
 * commodities Local Mart sells for now, by the kilo. Times are relative to when the app starts.
 */

const minutesAgo = (m: number) => new Date(Date.now() - m * 60_000).toISOString();

type Point = { lat: number; lng: number };

const directions = ({ lat, lng }: Point) =>
  `https://www.google.com/maps/dir/?api=1&destination=${lat}%2C${lng}&travelmode=two-wheeler&dir_action=navigate`;

/** Sample positions around Golaghat and Dergaon, with trips the backend might estimate, so mock mode shows them. */
const borahFreshMart = { lat: 26.5155, lng: 93.9605 };
const gogoiSabjiBhandar = { lat: 26.7036, lng: 93.9667 };

const geo = (shop: Point, door: Point, trip: Trip): Pick<DeliveryDto, 'pickup' | 'dropoff' | 'trip' | 'navigation'> => ({
  pickup: shop,
  dropoff: door,
  trip,
  navigation: { toShop: directions(shop), toCustomer: directions(door) },
});

export const mockDeliveries: DeliveryDto[] = [
  {
    id: 'mock-1048',
    number: 1048,
    stage: 'available',
    shopName: 'Borah Fresh Mart',
    shopArea: 'Golaghat Bazar',
    customerName: 'Ananya Saikia',
    address: 'House 12, Kachari Gaon, Golaghat',
    ...geo(borahFreshMart, { lat: 26.5248, lng: 93.9702 }, { toShop: { km: 1.6, minutes: 5 }, toCustomer: { km: 2.1, minutes: 7 }, etaMinutes: 19 }),
    items: ['2 × Peeled garlic, 1 kg', '3 × Tomato, 1 kg'],
    payout: 45,
    readyAt: minutesAgo(4),
  },
  {
    id: 'mock-1049',
    number: 1049,
    stage: 'available',
    shopName: 'Gogoi Sabji Bhandar',
    shopArea: 'Dergaon',
    customerName: 'Rituraj Bora',
    address: 'Ward 3, Dergaon',
    ...geo(gogoiSabjiBhandar, { lat: 26.7101, lng: 93.9712 }, { toShop: { km: 26.3, minutes: 79 }, toCustomer: { km: 1.2, minutes: 4 }, etaMinutes: 90 }),
    items: ['5 × Potato, 1 kg', '2 × Onion, 1 kg'],
    payout: 55,
    readyAt: minutesAgo(9),
  },
  {
    id: 'mock-1050',
    number: 1050,
    stage: 'available',
    shopName: 'Borah Fresh Mart',
    shopArea: 'Golaghat Bazar',
    customerName: 'Annapurna Hotel',
    address: 'AT Road, Golaghat',
    ...geo(borahFreshMart, { lat: 26.5203, lng: 93.9661 }, { toShop: { km: 0.4, minutes: 2 }, toCustomer: { km: 1.8, minutes: 6 }, etaMinutes: 15 }),
    items: ['10 × Onion, 1 kg', '5 × Peeled garlic, 1 kg', '10 × Potato, 1 kg'],
    payout: 90,
    readyAt: minutesAgo(1),
  },
  {
    id: 'mock-1043',
    number: 1043,
    stage: 'delivered',
    shopName: 'Gogoi Sabji Bhandar',
    shopArea: 'Dergaon',
    customerName: 'Pallavi Dutta',
    address: 'Near the tea garden gate, Dergaon',
    items: ['1 × Garlic, 1 kg', '2 × Tomato, 1 kg'],
    payout: 40,
    readyAt: minutesAgo(95),
    deliveredAt: minutesAgo(70),
  },
  {
    id: 'mock-1041',
    number: 1041,
    stage: 'delivered',
    shopName: 'Borah Fresh Mart',
    shopArea: 'Golaghat Bazar',
    customerName: 'Manoj Hazarika',
    address: 'Lane 4, Hospital Road, Golaghat',
    items: ['3 × Peeled garlic, 1 kg'],
    payout: 50,
    readyAt: minutesAgo(150),
    deliveredAt: minutesAgo(120),
  },
  {
    id: 'mock-1037',
    number: 1037,
    stage: 'delivered',
    shopName: 'Gogoi Sabji Bhandar',
    shopArea: 'Dergaon',
    customerName: 'Bikash Kalita',
    address: 'Kamargaon Road, Dergaon',
    items: ['4 × Potato, 1 kg', '2 × Onion, 1 kg', '1 × Garlic, 1 kg'],
    payout: 60,
    readyAt: minutesAgo(26 * 60),
    deliveredAt: minutesAgo(25 * 60),
  },
];

/** Shops "mark ready" one of these whenever fewer than two deliveries are waiting, so the list never runs dry at once. */
export const mockIncoming: Omit<DeliveryDto, 'stage' | 'readyAt'>[] = [
  {
    id: 'mock-1051',
    number: 1051,
    shopName: 'Gogoi Sabji Bhandar',
    shopArea: 'Dergaon',
    customerName: 'Nilakshi Baruah',
    address: 'Station Road, Dergaon',
    ...geo(gogoiSabjiBhandar, { lat: 26.6992, lng: 93.9741 }, { toShop: { km: 26.0, minutes: 78 }, toCustomer: { km: 0.9, minutes: 3 }, etaMinutes: 88 }),
    items: ['2 × Tomato, 1 kg', '1 × Peeled garlic, 1 kg'],
    payout: 40,
  },
  {
    id: 'mock-1052',
    number: 1052,
    shopName: 'Borah Fresh Mart',
    shopArea: 'Golaghat Bazar',
    customerName: 'Dhaba 37',
    address: 'NH 37, near Golaghat bypass',
    ...geo(borahFreshMart, { lat: 26.5011, lng: 93.9433 }, { toShop: { km: 0.4, minutes: 2 }, toCustomer: { km: 3.6, minutes: 11 }, etaMinutes: 20 }),
    items: ['8 × Onion, 1 kg', '6 × Tomato, 1 kg', '4 × Garlic, 1 kg'],
    payout: 85,
  },
  {
    id: 'mock-1053',
    number: 1053,
    shopName: 'Borah Fresh Mart',
    shopArea: 'Golaghat Bazar',
    customerName: 'Jyoti Phukan',
    address: 'Amolapatty, Golaghat',
    ...geo(borahFreshMart, { lat: 26.5179, lng: 93.9558 }, { toShop: { km: 0.4, minutes: 2 }, toCustomer: { km: 1.1, minutes: 4 }, etaMinutes: 13 }),
    items: ['2 × Potato, 1 kg', '2 × Onion, 1 kg'],
    payout: 35,
  },
];
