// ─── Vehicle & Ride Types ────────────────────────────────────────────────────
export type VehicleType =
  | "Bike"
  | "Rickshaw"
  | "RickshawSingle"
  | "RickshawDouble"
  | "RickshawTriple"
  | "Car"
  | "PremiumCar";

export type RideStatus =
  | "Searching"
  | "Accepted"
  | "Arriving"
  | "Reached"
  | "Started"
  | "InProgress"
  | "Completed"
  | "Cancelled";

export type PaymentMethod = "Cash" | "Wallet" | "Easypaisa" | "JazzCash";

export type DriverRank = "Gold" | "Diamond" | "Platinum";

export type DriverStatus = "Online" | "Offline" | "OnRide";

export type Language = "en" | "ur";

export type Theme = "dark" | "light";

// ─── Location ─────────────────────────────────────────────────────────────────
export interface LatLng {
  lat: number;
  lng: number;
}

export interface GwadarLocation {
  id: string;
  name: string;
  nameUr: string;
  coords: LatLng;
  category: "landmark" | "area" | "market" | "hotel" | "port";
}

// ─── Vehicle Config ───────────────────────────────────────────────────────────
export interface VehicleConfig {
  type: VehicleType;
  label: string;
  labelUr: string;
  icon: string;
  baseFare: number;
  perKmRate: number;
  maxPassengers: number;
  description: string;
  seatType?: "single" | "double" | "triple";
  isRickshawVariant?: boolean;
}

// ─── Customer ─────────────────────────────────────────────────────────────────
export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  profilePic?: string;
  walletBalance: number;
  rating: number;
  totalRides: number;
  savedPlaces: SavedPlace[];
  recentSearches: string[];
  joinedAt: number;
}

export interface SavedPlace {
  id: string;
  label: string;
  address: string;
  coords: LatLng;
  icon: "home" | "work" | "other";
}

// ─── Driver ───────────────────────────────────────────────────────────────────
export interface Driver {
  id: string;
  name: string;
  phone: string;
  profilePic?: string;
  vehicleType: VehicleType;
  vehicleNumber: string;
  vehicleModel: string;
  vehicleColor: string;
  cnic: string;
  rating: number;
  totalRides: number;
  status: DriverStatus;
  walletBalance: number;
  todayEarnings: number;
  weeklyEarnings: number;
  rank: DriverRank;
  rankLimit: number;
  coords: LatLng;
  activationCode: string;
  joinedAt: number;
}

// ─── Ride ─────────────────────────────────────────────────────────────────────
export interface Ride {
  id: string;
  customerId: string;
  driverId?: string;
  vehicleType: VehicleType;
  pickup: RideLocation;
  dropoff: RideLocation;
  status: RideStatus;
  fare: number;
  distance: number;
  paymentMethod: PaymentMethod;
  otp: string;
  customerRating?: number;
  driverRating?: number;
  feedback?: string;
  startedAt?: number;
  completedAt?: number;
  createdAt: number;
  eta?: number;
  passengerCount?: number;
}

export interface RideLocation {
  name: string;
  address: string;
  coords: LatLng;
}

// ─── Wallet ───────────────────────────────────────────────────────────────────
export interface WalletTransaction {
  id: string;
  type: "credit" | "debit";
  amount: number;
  description: string;
  createdAt: number;
}

// ─── Notification ─────────────────────────────────────────────────────────────
export interface AppNotification {
  id: string;
  type: "ride" | "promo" | "wallet" | "system";
  title: string;
  message: string;
  read: boolean;
  createdAt: number;
}

// ─── App State ────────────────────────────────────────────────────────────────
export interface RideRequest {
  id: string;
  customerId: string;
  customerName: string;
  pickup: RideLocation;
  dropoff: RideLocation;
  vehicleType: VehicleType;
  estimatedFare: number;
  distance: number;
  expiresAt: number;
}
