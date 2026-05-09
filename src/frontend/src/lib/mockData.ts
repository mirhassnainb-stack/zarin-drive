import type {
  AppNotification,
  Customer,
  Driver,
  GwadarLocation,
  LatLng,
  Ride,
  VehicleConfig,
  WalletTransaction,
} from "../types";

// ─── Gwadar Locations ─────────────────────────────────────────────────────────
export const GWADAR_LOCATIONS: GwadarLocation[] = [
  {
    id: "loc_01",
    name: "Gwadar Port",
    nameUr: "گوادر بندرگاہ",
    coords: { lat: 25.1203, lng: 62.3276 },
    category: "port",
  },
  {
    id: "loc_02",
    name: "CPEC Trade Hub",
    nameUr: "سی پیک تجارتی مرکز",
    coords: { lat: 25.115, lng: 62.318 },
    category: "landmark",
  },
  {
    id: "loc_03",
    name: "Gwadar Airport",
    nameUr: "گوادر ہوائی اڈہ",
    coords: { lat: 25.2333, lng: 62.3295 },
    category: "landmark",
  },
  {
    id: "loc_04",
    name: "Sangar Housing Society",
    nameUr: "سنگر ہاؤسنگ سوسائٹی",
    coords: { lat: 25.142, lng: 62.331 },
    category: "area",
  },
  {
    id: "loc_05",
    name: "Gwadar Fish Harbour",
    nameUr: "گوادر فش ہاربر",
    coords: { lat: 25.118, lng: 62.335 },
    category: "landmark",
  },
  {
    id: "loc_06",
    name: "New Town Gwadar",
    nameUr: "نیو ٹاؤن گوادر",
    coords: { lat: 25.135, lng: 62.312 },
    category: "area",
  },
  {
    id: "loc_07",
    name: "Koh-e-Batil Park",
    nameUr: "کوہ باطل پارک",
    coords: { lat: 25.11, lng: 62.32 },
    category: "landmark",
  },
  {
    id: "loc_08",
    name: "Gwadar Hospital",
    nameUr: "گوادر ہسپتال",
    coords: { lat: 25.128, lng: 62.3244 },
    category: "landmark",
  },
  {
    id: "loc_09",
    name: "Surbandar Road",
    nameUr: "سربندر روڈ",
    coords: { lat: 25.144, lng: 62.317 },
    category: "area",
  },
  {
    id: "loc_10",
    name: "Zero Point Market",
    nameUr: "زیرو پوائنٹ مارکیٹ",
    coords: { lat: 25.1216, lng: 62.3244 },
    category: "market",
  },
  {
    id: "loc_11",
    name: "Pearl Continental Hotel",
    nameUr: "پرل کانٹی نینٹل ہوٹل",
    coords: { lat: 25.119, lng: 62.326 },
    category: "hotel",
  },
  {
    id: "loc_12",
    name: "Gwadar University",
    nameUr: "گوادر یونیورسٹی",
    coords: { lat: 25.138, lng: 62.31 },
    category: "landmark",
  },
  {
    id: "loc_13",
    name: "Mirani Dam",
    nameUr: "میرانی ڈیم",
    coords: { lat: 25.27, lng: 62.38 },
    category: "landmark",
  },
  {
    id: "loc_14",
    name: "Grand Trunk Market",
    nameUr: "گرینڈ ٹرنک مارکیٹ",
    coords: { lat: 25.123, lng: 62.323 },
    category: "market",
  },
  {
    id: "loc_15",
    name: "Balochistan Coastal Highway",
    nameUr: "بلوچستان ساحلی شاہراہ",
    coords: { lat: 25.16, lng: 62.305 },
    category: "landmark",
  },
];

export const GWADAR_CENTER = { lat: 25.1264, lng: 62.3225 };

/** Simulates GPS near Gwadar Port / Zero Point with realistic jitter */
export function getSimulatedUserLocation(): LatLng {
  const base = { lat: 25.123, lng: 62.32 };
  const jitter = () => (Math.random() - 0.5) * 0.002;
  return { lat: base.lat + jitter(), lng: base.lng + jitter() };
}

/** Find the nearest GWADAR_LOCATION name to a given coordinate */
export function getNearestLocation(coords: LatLng): GwadarLocation {
  let nearest = GWADAR_LOCATIONS[0];
  let minDist = Number.MAX_VALUE;
  for (const loc of GWADAR_LOCATIONS) {
    const d = calculateDistance(coords, loc.coords);
    if (d < minDist) {
      minDist = d;
      nearest = loc;
    }
  }
  return nearest;
}

// Known road-like waypoints through central Gwadar for fallback routing
const GWADAR_ROAD_WAYPOINTS: LatLng[] = [
  { lat: 25.1203, lng: 62.3276 }, // Port
  { lat: 25.1195, lng: 62.326 }, // PC Hotel area
  { lat: 25.119, lng: 62.326 }, // Pearl Continental
  { lat: 25.121, lng: 62.3265 }, // Port Road
  { lat: 25.1216, lng: 62.3244 }, // Zero Point
  { lat: 25.122, lng: 62.3235 }, // Market Road
  { lat: 25.123, lng: 62.323 }, // GT Market
  { lat: 25.125, lng: 62.322 }, // Central Road
  { lat: 25.128, lng: 62.3244 }, // Hospital
  { lat: 25.13, lng: 62.321 }, // North Road
  { lat: 25.133, lng: 62.318 }, // New Town approach
  { lat: 25.135, lng: 62.312 }, // New Town
  { lat: 25.138, lng: 62.31 }, // University Road
  { lat: 25.142, lng: 62.317 }, // Surbandar Road
  { lat: 25.142, lng: 62.331 }, // Sangar Housing
];

/** Build a fallback road-like route between two points */
export function buildFallbackRoute(from: LatLng, to: LatLng): LatLng[] {
  const findClosest = (point: LatLng): number => {
    let minD = Number.MAX_VALUE;
    let idx = 0;
    for (let i = 0; i < GWADAR_ROAD_WAYPOINTS.length; i++) {
      const d = calculateDistance(point, GWADAR_ROAD_WAYPOINTS[i]);
      if (d < minD) {
        minD = d;
        idx = i;
      }
    }
    return idx;
  };

  const fromIdx = findClosest(from);
  const toIdx = findClosest(to);

  let slice: LatLng[];
  if (fromIdx <= toIdx) {
    slice = GWADAR_ROAD_WAYPOINTS.slice(fromIdx, toIdx + 1);
  } else {
    slice = [...GWADAR_ROAD_WAYPOINTS.slice(toIdx, fromIdx + 1)].reverse();
  }

  return [from, ...slice, to];
}

// ─── Vehicle Configs ───────────────────────────────────────────────────────────
export const VEHICLE_CONFIGS: VehicleConfig[] = [
  {
    type: "Bike",
    label: "Bike",
    labelUr: "موٹرسائیکل",
    icon: "🏍️",
    baseFare: 80,
    perKmRate: 20,
    maxPassengers: 1,
    description: "Quick & affordable",
  },
  {
    type: "Rickshaw",
    label: "Rickshaw",
    labelUr: "رکشہ",
    icon: "🛺",
    baseFare: 120,
    perKmRate: 30,
    maxPassengers: 3,
    description: "Budget friendly",
    seatType: "single",
    isRickshawVariant: true,
  },
  {
    type: "RickshawSingle",
    label: "Single Seat",
    labelUr: "سنگل سیٹ",
    icon: "🛺",
    baseFare: 120,
    perKmRate: 30,
    maxPassengers: 3,
    description: "1 bench · max 3 passengers",
    seatType: "single",
    isRickshawVariant: true,
  },
  {
    type: "RickshawDouble",
    label: "Double Seat",
    labelUr: "ڈبل سیٹ",
    icon: "🛺",
    baseFare: 180,
    perKmRate: 45,
    maxPassengers: 6,
    description: "2 benches · max 6 passengers",
    seatType: "double",
    isRickshawVariant: true,
  },
  {
    type: "RickshawTriple",
    label: "Triple Seat",
    labelUr: "ٹرپل سیٹ",
    icon: "🛺",
    baseFare: 240,
    perKmRate: 60,
    maxPassengers: 9,
    description: "3 benches · max 9 passengers",
    seatType: "triple",
    isRickshawVariant: true,
  },
  {
    type: "Car",
    label: "Standard Car",
    labelUr: "معیاری کار",
    icon: "🚗",
    baseFare: 150,
    perKmRate: 40,
    maxPassengers: 4,
    description: "Comfortable & safe",
  },
  {
    type: "PremiumCar",
    label: "Premium Car",
    labelUr: "پریمیم کار",
    icon: "🚙",
    baseFare: 250,
    perKmRate: 60,
    maxPassengers: 5,
    description: "Luxury experience",
  },
];

/** Non-rickshaw-variant vehicles + base Rickshaw (for the selection grid) */
export const VEHICLE_CONFIGS_PRIMARY = VEHICLE_CONFIGS.filter(
  (v) => !v.isRickshawVariant || v.type === "Rickshaw",
);

/** Only the rickshaw sub-type variants (not base Rickshaw) */
export const RICKSHAW_VARIANTS = VEHICLE_CONFIGS.filter(
  (v) => v.isRickshawVariant && v.type !== "Rickshaw",
);

// ─── Mock Drivers ──────────────────────────────────────────────────────────────
export const MOCK_DRIVERS: Driver[] = [
  {
    id: "drv_01",
    name: "Ahmed Baloch",
    phone: "+923360001001",
    vehicleType: "Car",
    vehicleNumber: "BAL-2024-001",
    vehicleModel: "Toyota Corolla",
    vehicleColor: "White",
    cnic: "54300-*******-1",
    rating: 4.8,
    totalRides: 1243,
    status: "Online",
    walletBalance: 1850,
    todayEarnings: 1850,
    weeklyEarnings: 12400,
    rank: "Diamond",
    rankLimit: 5000,
    coords: { lat: 25.124, lng: 62.326 },
    activationCode: "ZARIN001",
    joinedAt: Date.now() - 365 * 24 * 60 * 60 * 1000,
  },
  {
    id: "drv_02",
    name: "Naseer Khan",
    phone: "+923360001002",
    vehicleType: "Bike",
    vehicleNumber: "BAL-2024-102",
    vehicleModel: "Honda CG125",
    vehicleColor: "Black",
    cnic: "54300-*******-2",
    rating: 4.6,
    totalRides: 892,
    status: "Online",
    walletBalance: 980,
    todayEarnings: 980,
    weeklyEarnings: 7200,
    rank: "Gold",
    rankLimit: 3000,
    coords: { lat: 25.1195, lng: 62.321 },
    activationCode: "ZARIN002",
    joinedAt: Date.now() - 180 * 24 * 60 * 60 * 1000,
  },
  {
    id: "drv_03",
    name: "Zubair Mengal",
    phone: "+923360001003",
    vehicleType: "Rickshaw",
    vehicleNumber: "BAL-2024-203",
    vehicleModel: "Qingqi Rickshaw",
    vehicleColor: "Yellow",
    cnic: "54300-*******-3",
    rating: 4.5,
    totalRides: 567,
    status: "Online",
    walletBalance: 620,
    todayEarnings: 620,
    weeklyEarnings: 4800,
    rank: "Gold",
    rankLimit: 3000,
    coords: { lat: 25.127, lng: 62.329 },
    activationCode: "ZARIN003",
    joinedAt: Date.now() - 90 * 24 * 60 * 60 * 1000,
  },
  {
    id: "drv_04",
    name: "Riaz Gichki",
    phone: "+923360001004",
    vehicleType: "PremiumCar",
    vehicleNumber: "BAL-2024-304",
    vehicleModel: "Toyota Camry",
    vehicleColor: "Black",
    cnic: "54300-*******-4",
    rating: 4.9,
    totalRides: 2105,
    status: "Online",
    walletBalance: 4200,
    todayEarnings: 4200,
    weeklyEarnings: 28000,
    rank: "Platinum",
    rankLimit: 8000,
    coords: { lat: 25.116, lng: 62.318 },
    activationCode: "ZARIN004",
    joinedAt: Date.now() - 730 * 24 * 60 * 60 * 1000,
  },
  {
    id: "drv_05",
    name: "Salman Dashti",
    phone: "+923360001005",
    vehicleType: "Car",
    vehicleNumber: "BAL-2024-405",
    vehicleModel: "Suzuki Cultus",
    vehicleColor: "Silver",
    cnic: "54300-*******-5",
    rating: 4.7,
    totalRides: 1567,
    status: "Offline",
    walletBalance: 2100,
    todayEarnings: 0,
    weeklyEarnings: 15600,
    rank: "Diamond",
    rankLimit: 5000,
    coords: { lat: 25.131, lng: 62.314 },
    activationCode: "ZARIN005",
    joinedAt: Date.now() - 400 * 24 * 60 * 60 * 1000,
  },
];

// ─── Mock Customers ────────────────────────────────────────────────────────────
export const MOCK_CUSTOMERS: Customer[] = [
  {
    id: "cust_01",
    name: "Tariq Hussain",
    phone: "+923360002001",
    email: "tariq@email.com",
    walletBalance: 1500,
    rating: 4.7,
    totalRides: 85,
    savedPlaces: [
      {
        id: "sp_01",
        label: "Home",
        address: "New Town, Gwadar",
        coords: { lat: 25.135, lng: 62.312 },
        icon: "home",
      },
      {
        id: "sp_02",
        label: "Office",
        address: "CPEC Hub, Gwadar",
        coords: { lat: 25.115, lng: 62.318 },
        icon: "work",
      },
    ],
    recentSearches: ["Gwadar Port", "Pearl Continental", "Airport"],
    joinedAt: Date.now() - 200 * 24 * 60 * 60 * 1000,
  },
  {
    id: "cust_02",
    name: "Sana Baloch",
    phone: "+923360002002",
    email: "sana@email.com",
    walletBalance: 800,
    rating: 4.9,
    totalRides: 42,
    savedPlaces: [
      {
        id: "sp_03",
        label: "Home",
        address: "Sangar Housing, Gwadar",
        coords: { lat: 25.142, lng: 62.331 },
        icon: "home",
      },
    ],
    recentSearches: ["Gwadar University", "Fish Harbour"],
    joinedAt: Date.now() - 100 * 24 * 60 * 60 * 1000,
  },
];

// ─── Mock Ride History ─────────────────────────────────────────────────────────
export const MOCK_RIDES: Ride[] = [
  {
    id: "ride_01",
    customerId: "cust_01",
    driverId: "drv_01",
    vehicleType: "Car",
    pickup: {
      name: "Zero Point Market",
      address: "Zero Point, Gwadar",
      coords: { lat: 25.1216, lng: 62.3244 },
    },
    dropoff: {
      name: "Gwadar Port",
      address: "Port Area, Gwadar",
      coords: { lat: 25.1203, lng: 62.3276 },
    },
    status: "Completed",
    fare: 230,
    distance: 2.1,
    paymentMethod: "Cash",
    otp: "4521",
    customerRating: 5,
    driverRating: 5,
    startedAt: Date.now() - 2 * 24 * 60 * 60 * 1000,
    completedAt: Date.now() - 2 * 24 * 60 * 60 * 1000 + 15 * 60 * 1000,
    createdAt: Date.now() - 2 * 24 * 60 * 60 * 1000,
    eta: 8,
  },
  {
    id: "ride_02",
    customerId: "cust_01",
    driverId: "drv_02",
    vehicleType: "Bike",
    pickup: {
      name: "Gwadar Hospital",
      address: "Hospital Road, Gwadar",
      coords: { lat: 25.128, lng: 62.3244 },
    },
    dropoff: {
      name: "Koh-e-Batil Park",
      address: "Batil Hill, Gwadar",
      coords: { lat: 25.11, lng: 62.32 },
    },
    status: "Completed",
    fare: 120,
    distance: 1.4,
    paymentMethod: "Wallet",
    otp: "7831",
    customerRating: 4,
    startedAt: Date.now() - 5 * 24 * 60 * 60 * 1000,
    completedAt: Date.now() - 5 * 24 * 60 * 60 * 1000 + 10 * 60 * 1000,
    createdAt: Date.now() - 5 * 24 * 60 * 60 * 1000,
    eta: 5,
  },
  {
    id: "ride_03",
    customerId: "cust_01",
    driverId: "drv_04",
    vehicleType: "PremiumCar",
    pickup: {
      name: "Pearl Continental Hotel",
      address: "PC Hotel, Gwadar",
      coords: { lat: 25.119, lng: 62.326 },
    },
    dropoff: {
      name: "Gwadar Airport",
      address: "Airport Road, Gwadar",
      coords: { lat: 25.2333, lng: 62.3295 },
    },
    status: "Completed",
    fare: 890,
    distance: 12.6,
    paymentMethod: "Easypaisa",
    otp: "3267",
    customerRating: 5,
    driverRating: 5,
    startedAt: Date.now() - 10 * 24 * 60 * 60 * 1000,
    completedAt: Date.now() - 10 * 24 * 60 * 60 * 1000 + 28 * 60 * 1000,
    createdAt: Date.now() - 10 * 24 * 60 * 60 * 1000,
    eta: 15,
  },
  {
    id: "ride_04",
    customerId: "cust_01",
    driverId: "drv_03",
    vehicleType: "Rickshaw",
    pickup: {
      name: "Grand Trunk Market",
      address: "GT Market, Gwadar",
      coords: { lat: 25.123, lng: 62.323 },
    },
    dropoff: {
      name: "Sangar Housing Society",
      address: "Sangar, Gwadar",
      coords: { lat: 25.142, lng: 62.331 },
    },
    status: "Completed",
    fare: 175,
    distance: 2.8,
    paymentMethod: "JazzCash",
    otp: "9145",
    customerRating: 4,
    startedAt: Date.now() - 15 * 24 * 60 * 60 * 1000,
    completedAt: Date.now() - 15 * 24 * 60 * 60 * 1000 + 18 * 60 * 1000,
    createdAt: Date.now() - 15 * 24 * 60 * 60 * 1000,
    eta: 10,
  },
  {
    id: "ride_05",
    customerId: "cust_01",
    driverId: "drv_01",
    vehicleType: "Car",
    pickup: {
      name: "New Town Gwadar",
      address: "New Town, Gwadar",
      coords: { lat: 25.135, lng: 62.312 },
    },
    dropoff: {
      name: "CPEC Trade Hub",
      address: "CPEC Zone, Gwadar",
      coords: { lat: 25.115, lng: 62.318 },
    },
    status: "Cancelled",
    fare: 0,
    distance: 2.5,
    paymentMethod: "Cash",
    otp: "0000",
    createdAt: Date.now() - 20 * 24 * 60 * 60 * 1000,
    eta: 7,
  },
];

// ─── Mock Wallet Transactions ──────────────────────────────────────────────────
export const MOCK_WALLET_TRANSACTIONS: WalletTransaction[] = [
  {
    id: "txn_01",
    type: "debit",
    amount: 230,
    description: "Ride to Gwadar Port",
    createdAt: Date.now() - 2 * 24 * 60 * 60 * 1000,
  },
  {
    id: "txn_02",
    type: "credit",
    amount: 500,
    description: "Wallet top-up via Easypaisa",
    createdAt: Date.now() - 4 * 24 * 60 * 60 * 1000,
  },
  {
    id: "txn_03",
    type: "debit",
    amount: 120,
    description: "Bike ride to Koh-e-Batil",
    createdAt: Date.now() - 5 * 24 * 60 * 60 * 1000,
  },
  {
    id: "txn_04",
    type: "credit",
    amount: 1000,
    description: "Wallet top-up via JazzCash",
    createdAt: Date.now() - 8 * 24 * 60 * 60 * 1000,
  },
  {
    id: "txn_05",
    type: "debit",
    amount: 890,
    description: "Premium Car to Airport",
    createdAt: Date.now() - 10 * 24 * 60 * 60 * 1000,
  },
];

// ─── Mock Notifications ────────────────────────────────────────────────────────
export const MOCK_NOTIFICATIONS: AppNotification[] = [
  {
    id: "notif_01",
    type: "promo",
    title: "20% Off Your Next Ride!",
    message:
      "Use code ZARIN20 to get 20% off your next booking. Valid till Sunday.",
    read: false,
    createdAt: Date.now() - 1 * 60 * 60 * 1000,
  },
  {
    id: "notif_02",
    type: "wallet",
    title: "Wallet Credited",
    message: "Rs. 500 has been added to your Zarin Drive wallet.",
    read: false,
    createdAt: Date.now() - 4 * 24 * 60 * 60 * 1000,
  },
  {
    id: "notif_03",
    type: "ride",
    title: "Ride Completed",
    message: "Your ride to Gwadar Port has been completed. Fare: Rs. 230.",
    read: true,
    createdAt: Date.now() - 2 * 24 * 60 * 60 * 1000,
  },
  {
    id: "notif_04",
    type: "system",
    title: "New Driver Features",
    message:
      "Zarin Pro now supports real-time earnings tracking. Update your app.",
    read: true,
    createdAt: Date.now() - 7 * 24 * 60 * 60 * 1000,
  },
];

// ─── Utilities ─────────────────────────────────────────────────────────────────
export function calculateFare(vehicleType: string, distanceKm: number): number {
  const config = VEHICLE_CONFIGS.find((v) => v.type === vehicleType);
  if (!config) return 0;
  return Math.round(config.baseFare + config.perKmRate * distanceKm);
}

export function calculateDistance(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number },
): number {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLon = ((b.lng - a.lng) * Math.PI) / 180;
  const alpha =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((a.lat * Math.PI) / 180) *
      Math.cos((b.lat * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(alpha), Math.sqrt(1 - alpha));
  return Math.round(R * c * 10) / 10;
}

export function generateOTP(): string {
  return String(Math.floor(1000 + Math.random() * 9000));
}

export function getRandomDriver(vehicleType?: string): Driver {
  const resolvedType =
    vehicleType === "RickshawSingle" ||
    vehicleType === "RickshawDouble" ||
    vehicleType === "RickshawTriple"
      ? "Rickshaw"
      : vehicleType;
  const online = MOCK_DRIVERS.filter(
    (d) =>
      d.status === "Online" &&
      (!resolvedType || d.vehicleType === resolvedType),
  );
  return online[Math.floor(Math.random() * online.length)] ?? MOCK_DRIVERS[0];
}
