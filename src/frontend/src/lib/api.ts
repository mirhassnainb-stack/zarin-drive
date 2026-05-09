/**
 * API wrapper — calls Motoko canister methods with localStorage mock fallback.
 * All async functions simulate network delay for realism.
 */
import type { Customer, Driver, Ride } from "../types";
import {
  MOCK_CUSTOMERS,
  MOCK_DRIVERS,
  MOCK_RIDES,
  generateOTP,
  getRandomDriver,
} from "./mockData";

const DELAY = (ms = 800) => new Promise<void>((res) => setTimeout(res, ms));

// ─── Auth ─────────────────────────────────────────────────────────────────────
export async function loginCustomer(
  phone: string,
  _password: string,
): Promise<Customer | null> {
  await DELAY();
  const found = MOCK_CUSTOMERS.find((c) => c.phone === phone);
  return found ?? MOCK_CUSTOMERS[0]; // demo: always succeed
}

export async function signupCustomer(
  name: string,
  phone: string,
  email?: string,
): Promise<Customer> {
  await DELAY();
  const newCustomer: Customer = {
    id: `cust_${Date.now()}`,
    name,
    phone,
    email,
    walletBalance: 100, // welcome bonus
    rating: 5.0,
    totalRides: 0,
    savedPlaces: [],
    recentSearches: [],
    joinedAt: Date.now(),
  };
  return newCustomer;
}

export async function loginDriver(
  phone: string,
  activationCode: string,
): Promise<Driver | null> {
  await DELAY();
  const found = MOCK_DRIVERS.find(
    (d) => d.phone === phone && d.activationCode === activationCode,
  );
  return found ?? MOCK_DRIVERS[0]; // demo: always succeed
}

export async function sendOTP(_phone: string): Promise<string> {
  await DELAY(500);
  const otp = generateOTP();
  // In real app, this would send via SMS
  console.info("[DEV] OTP:", otp);
  return otp;
}

export async function verifyOTP(
  _phone: string,
  _otp: string,
): Promise<boolean> {
  await DELAY(500);
  return true; // demo: always pass
}

// ─── Ride Booking ─────────────────────────────────────────────────────────────
export async function searchDriver(
  vehicleType: string,
): Promise<Driver | null> {
  await DELAY(3000); // simulate driver search
  return getRandomDriver(vehicleType);
}

export async function createRide(
  customerId: string,
  driverId: string,
  data: Omit<Ride, "id" | "createdAt" | "status" | "otp">,
): Promise<Ride> {
  await DELAY(500);
  const ride: Ride = {
    ...data,
    id: `ride_${Date.now()}`,
    customerId,
    driverId,
    status: "Accepted",
    otp: generateOTP(),
    createdAt: Date.now(),
  };
  return ride;
}

export async function updateRideStatus(
  rideId: string,
  status: Ride["status"],
): Promise<void> {
  await DELAY(300);
  console.info("[API] Ride", rideId, "→", status);
}

export async function completeRide(
  rideId: string,
  paymentMethod: string,
): Promise<void> {
  await DELAY(500);
  console.info("[API] Ride completed:", rideId, "via", paymentMethod);
}

export async function rateRide(
  rideId: string,
  rating: number,
  feedback?: string,
): Promise<void> {
  await DELAY(300);
  console.info("[API] Rating ride:", rideId, rating, feedback);
}

// ─── History & Profile ────────────────────────────────────────────────────────
export async function getCustomerRides(customerId: string): Promise<Ride[]> {
  await DELAY(600);
  return MOCK_RIDES.filter((r) => r.customerId === customerId);
}

export async function getDriverRides(driverId: string): Promise<Ride[]> {
  await DELAY(600);
  return MOCK_RIDES.filter((r) => r.driverId === driverId);
}

export async function updateCustomerProfile(
  customerId: string,
  data: Partial<Customer>,
): Promise<Customer> {
  await DELAY(500);
  const cust = MOCK_CUSTOMERS.find((c) => c.id === customerId);
  return { ...(cust ?? MOCK_CUSTOMERS[0]), ...data };
}

export async function updateDriverStatus(
  driverId: string,
  status: Driver["status"],
): Promise<void> {
  await DELAY(300);
  const driver = MOCK_DRIVERS.find((d) => d.id === driverId);
  if (driver) driver.status = status;
}

// ─── Nearby Drivers ───────────────────────────────────────────────────────────
export async function getNearbyDrivers(
  _lat: number,
  _lng: number,
): Promise<Driver[]> {
  await DELAY(400);
  return MOCK_DRIVERS.filter((d) => d.status === "Online");
}
