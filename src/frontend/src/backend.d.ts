import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Location {
    latitude: number;
    longitude: number;
    address: string;
}
export type Timestamp = bigint;
export interface SavedPlace {
    id: bigint;
    placeLabel: string;
    customerId: CustomerId;
    location: Location;
}
export interface CustomerPublic {
    id: CustomerId;
    name: string;
    createdAt: Timestamp;
    email: string;
    phone: string;
    profilePicture: string;
    walletBalance: number;
}
export interface LoginDriverRequest {
    phone: string;
    activationCode: string;
}
export type TransactionId = bigint;
export interface RidePublic {
    id: RideId;
    otp: string;
    status: RideStatus;
    completedAt?: Timestamp;
    driverId?: DriverId;
    vehicleType: VehicleType;
    paymentMethod: PaymentMethod;
    fare: number;
    createdAt: Timestamp;
    feedback?: string;
    distance: number;
    dropLocation: Location;
    customerId: CustomerId;
    rating?: bigint;
    pickupLocation: Location;
}
export interface NotificationPublic {
    id: NotificationId;
    userType: UserType;
    title: string;
    userId: bigint;
    notificationType: NotificationType;
    isRead: boolean;
    message: string;
    timestamp: Timestamp;
}
export interface DriverEarnings {
    driverId: DriverId;
    netEarnings: number;
    commission: number;
    daily: number;
    weekly: number;
}
export interface LoginCustomerRequest {
    password: string;
    phone: string;
}
export type RideId = bigint;
export interface CreateCustomerRequest {
    password: string;
    name: string;
    email: string;
    phone: string;
}
export interface WalletTransactionPublic {
    id: TransactionId;
    userType: UserType;
    transactionType: TransactionType;
    userId: bigint;
    description: string;
    timestamp: Timestamp;
    amount: number;
}
export interface DriverPublic {
    id: DriverId;
    weeklyEarnings: number;
    status: DriverStatus;
    vehicleType: VehicleType;
    dailyEarnings: number;
    cnic: string;
    vehicleNumber: string;
    name: string;
    createdAt: Timestamp;
    rank: DriverRank;
    rating: number;
    phone: string;
    profilePicture: string;
    walletBalance: number;
    totalRides: bigint;
}
export interface DriverLocationPublic {
    driverId: DriverId;
    vehicleType: VehicleType;
    updatedAt: Timestamp;
    location: Location;
}
export type NotificationId = bigint;
export type DriverId = bigint;
export type CustomerId = bigint;
export interface FareEstimate {
    estimatedDistance: number;
    vehicleType: VehicleType;
    estimatedEta: bigint;
    nearbyDrivers: bigint;
    estimatedFare: number;
}
export interface BookRideRequest {
    vehicleType: VehicleType;
    paymentMethod: PaymentMethod;
    dropLocation: Location;
    customerId: CustomerId;
    pickupLocation: Location;
}
export enum DriverRank {
    Diamond = "Diamond",
    Gold = "Gold",
    Platinum = "Platinum"
}
export enum DriverStatus {
    OnRide = "OnRide",
    Online = "Online",
    Offline = "Offline"
}
export enum NotificationType {
    Ride = "Ride",
    Promo = "Promo",
    Wallet = "Wallet"
}
export enum PaymentMethod {
    Cash = "Cash",
    Easypaisa = "Easypaisa",
    JazzCash = "JazzCash",
    Wallet = "Wallet"
}
export enum RideStatus {
    Started = "Started",
    Arriving = "Arriving",
    Searching = "Searching",
    Accepted = "Accepted",
    Cancelled = "Cancelled",
    Reached = "Reached",
    InProgress = "InProgress",
    Completed = "Completed"
}
export enum TransactionType {
    Debit = "Debit",
    Credit = "Credit"
}
export enum UserType {
    Customer = "Customer",
    Driver = "Driver"
}
export enum VehicleType {
    Car = "Car",
    Bike = "Bike",
    Rickshaw = "Rickshaw",
    PremiumCar = "PremiumCar"
}
export interface backendInterface {
    acceptRide(rideId: RideId, driverId: DriverId): Promise<boolean>;
    addCustomerWalletBalance(id: CustomerId, amount: number): Promise<boolean>;
    addNotification(userId: bigint, userType: UserType, title: string, message: string, notificationType: NotificationType): Promise<NotificationPublic>;
    addSavedPlace(customerId: CustomerId, placeLabel: string, location: Location): Promise<SavedPlace>;
    bookRide(req: BookRideRequest): Promise<RidePublic>;
    completeRide(id: RideId, fare: number): Promise<RidePublic | null>;
    createCustomer(req: CreateCustomerRequest): Promise<CustomerPublic>;
    deductWalletBalance(userId: bigint, amount: number): Promise<boolean>;
    estimateFare(pickup: Location, drop: Location, vehicleType: VehicleType, nearbyDrivers: bigint): Promise<FareEstimate>;
    getActiveRide(customerId: CustomerId): Promise<RidePublic | null>;
    getActiveRides(): Promise<Array<RidePublic>>;
    getAllOnlineDriverLocations(): Promise<Array<DriverLocationPublic>>;
    getCustomer(id: CustomerId): Promise<CustomerPublic | null>;
    getCustomerRides(customerId: CustomerId): Promise<Array<RidePublic>>;
    getDriver(id: DriverId): Promise<DriverPublic | null>;
    getDriverEarnings(id: DriverId): Promise<DriverEarnings | null>;
    getDriverRides(driverId: DriverId): Promise<Array<RidePublic>>;
    getNotifications(userId: bigint, userType: UserType): Promise<Array<NotificationPublic>>;
    getOnlineDriversByType(vehicleType: VehicleType): Promise<Array<DriverPublic>>;
    getRide(id: RideId): Promise<RidePublic | null>;
    getRideHistory(userId: bigint, userType: UserType): Promise<Array<RidePublic>>;
    getSavedPlaces(customerId: CustomerId): Promise<Array<SavedPlace>>;
    getTransactionHistory(userId: bigint, userType: UserType): Promise<Array<WalletTransactionPublic>>;
    getWalletBalance(userId: bigint, userType: UserType): Promise<number>;
    getWalletTransactions(userId: bigint, userType: UserType): Promise<Array<WalletTransactionPublic>>;
    loginCustomer(req: LoginCustomerRequest): Promise<CustomerPublic | null>;
    loginDriver(req: LoginDriverRequest): Promise<DriverPublic | null>;
    markNotificationRead(id: NotificationId): Promise<boolean>;
    rateRide(id: RideId, rating: bigint, feedback: string | null): Promise<boolean>;
    rejectRide(rideId: RideId, _driverId: DriverId): Promise<boolean>;
    topUpWallet(userId: bigint, userType: UserType, amount: number): Promise<boolean>;
    updateDriverLocation(driverId: DriverId, location: Location): Promise<void>;
    updateDriverStatus(id: DriverId, status: DriverStatus): Promise<boolean>;
    updateRideStatus(id: RideId, status: RideStatus, driverId: DriverId | null): Promise<boolean>;
}
