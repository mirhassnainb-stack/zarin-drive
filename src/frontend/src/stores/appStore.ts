import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  Customer,
  Driver,
  Language,
  Ride,
  RideRequest,
  Theme,
} from "../types";

interface AppState {
  // Theme & Language
  theme: Theme;
  language: Language;
  setTheme: (theme: Theme) => void;
  setLanguage: (language: Language) => void;
  toggleTheme: () => void;
  toggleLanguage: () => void;

  // Customer Auth
  currentCustomer: Customer | null;
  setCurrentCustomer: (customer: Customer | null) => void;
  updateCustomerBalance: (amount: number) => void;

  // Driver Auth
  currentDriver: Driver | null;
  setCurrentDriver: (driver: Driver | null) => void;
  updateDriverEarnings: (amount: number) => void;

  // Active Ride
  activeRide: Ride | null;
  setActiveRide: (ride: Ride | null) => void;
  updateRideStatus: (status: Ride["status"]) => void;

  // Pending Ride Request (Driver side)
  pendingRideRequest: RideRequest | null;
  setPendingRideRequest: (request: RideRequest | null) => void;

  // UI State
  isSearchingDriver: boolean;
  setIsSearchingDriver: (val: boolean) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      // Theme & Language
      theme: "dark",
      language: "en",
      setTheme: (theme) => set({ theme }),
      setLanguage: (language) => set({ language }),
      toggleTheme: () =>
        set((s) => ({ theme: s.theme === "dark" ? "light" : "dark" })),
      toggleLanguage: () =>
        set((s) => ({ language: s.language === "en" ? "ur" : "en" })),

      // Customer
      currentCustomer: null,
      setCurrentCustomer: (customer) => set({ currentCustomer: customer }),
      updateCustomerBalance: (amount) =>
        set((s) =>
          s.currentCustomer
            ? {
                currentCustomer: {
                  ...s.currentCustomer,
                  walletBalance: s.currentCustomer.walletBalance + amount,
                },
              }
            : {},
        ),

      // Driver
      currentDriver: null,
      setCurrentDriver: (driver) => set({ currentDriver: driver }),
      updateDriverEarnings: (amount) =>
        set((s) =>
          s.currentDriver
            ? {
                currentDriver: {
                  ...s.currentDriver,
                  todayEarnings: s.currentDriver.todayEarnings + amount,
                  walletBalance: s.currentDriver.walletBalance + amount,
                },
              }
            : {},
        ),

      // Active Ride
      activeRide: null,
      setActiveRide: (ride) => set({ activeRide: ride }),
      updateRideStatus: (status) =>
        set((s) =>
          s.activeRide ? { activeRide: { ...s.activeRide, status } } : {},
        ),

      // Pending Request
      pendingRideRequest: null,
      setPendingRideRequest: (request) => set({ pendingRideRequest: request }),

      // UI
      isSearchingDriver: false,
      setIsSearchingDriver: (val) => set({ isSearchingDriver: val }),
    }),
    {
      name: "zarin-drive-store",
      partialize: (state) => ({
        theme: state.theme,
        language: state.language,
        currentCustomer: state.currentCustomer,
        currentDriver: state.currentDriver,
      }),
    },
  ),
);
