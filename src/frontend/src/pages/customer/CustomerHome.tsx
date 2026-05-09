import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Bell,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Clock,
  MapPin,
  Minus,
  Navigation,
  Plus,
  Search,
  Star,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { MapComponent } from "../../components/shared/MapComponent";
import { t } from "../../i18n/translations";
import { getNearbyDrivers } from "../../lib/api";
import {
  GWADAR_LOCATIONS,
  RICKSHAW_VARIANTS,
  VEHICLE_CONFIGS_PRIMARY,
  calculateDistance,
  calculateFare,
  getNearestLocation,
  getRandomDriver,
  getSimulatedUserLocation,
} from "../../lib/mockData";
import { useAppStore } from "../../stores/appStore";
import type { Driver, GwadarLocation, LatLng, VehicleType } from "../../types";

const SUGGESTED_PLACES = [
  "loc_01",
  "loc_03",
  "loc_05",
  "loc_11",
  "loc_07",
  "loc_12",
];

export default function CustomerHome() {
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const customer = useAppStore((s) => s.currentCustomer)!;
  const setCurrentCustomer = useAppStore((s) => s.setCurrentCustomer);
  const setActiveRide = useAppStore((s) => s.setActiveRide);
  const setIsSearchingDriver = useAppStore((s) => s.setIsSearchingDriver);

  const [userLoc, setUserLoc] = useState<LatLng>(() =>
    getSimulatedUserLocation(),
  );
  const [nearbyDrivers, setNearbyDrivers] = useState<Driver[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPickup, setSelectedPickup] = useState<GwadarLocation>(() =>
    getNearestLocation(getSimulatedUserLocation()),
  );
  const [selectedDropoff, setSelectedDropoff] = useState<GwadarLocation | null>(
    null,
  );
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleType>("Car");
  const [showVehicles, setShowVehicles] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [rickshawExpanded, setRickshawExpanded] = useState(false);
  const [passengerCount, setPassengerCount] = useState(1);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  const filteredLocations = GWADAR_LOCATIONS.filter(
    (l) =>
      l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.nameUr.includes(searchQuery),
  );

  const suggestedLocs = GWADAR_LOCATIONS.filter((l) =>
    SUGGESTED_PLACES.includes(l.id),
  );

  // Current vehicle config
  const vehicleConfig = [...VEHICLE_CONFIGS_PRIMARY, ...RICKSHAW_VARIANTS].find(
    (v) => v.type === selectedVehicle,
  );
  const maxPassengers = vehicleConfig?.maxPassengers ?? 1;
  const isRickshawBase = selectedVehicle === "Rickshaw";

  const estDist = selectedDropoff
    ? calculateDistance(selectedPickup.coords, selectedDropoff.coords)
    : 0;
  const estFare = selectedDropoff ? calculateFare(selectedVehicle, estDist) : 0;

  // Simulate GPS refresh on mount
  useEffect(() => {
    const loc = getSimulatedUserLocation();
    setUserLoc(loc);
    setSelectedPickup(getNearestLocation(loc));
    getNearbyDrivers(loc.lat, loc.lng).then(setNearbyDrivers);
  }, []);

  useEffect(() => {
    if (showSearch && searchRef.current) searchRef.current.focus();
  }, [showSearch]);

  // Clamp passenger count when vehicle changes
  useEffect(() => {
    setPassengerCount((p) => Math.min(p, maxPassengers));
  }, [maxPassengers]);

  const handleSelectLocation = useCallback(
    (loc: GwadarLocation) => {
      setSelectedDropoff(loc);
      setShowSearch(false);
      setShowVehicles(true);
      setSearchQuery("");
      const existing = customer.recentSearches.filter((s) => s !== loc.name);
      setCurrentCustomer({
        ...customer,
        recentSearches: [loc.name, ...existing].slice(0, 5),
      });
    },
    [customer, setCurrentCustomer],
  );

  const handleSelectVehicle = useCallback((type: VehicleType) => {
    setSelectedVehicle(type);
    if (type === "Rickshaw") {
      setRickshawExpanded((e) => !e);
    } else {
      setRickshawExpanded(false);
    }
  }, []);

  const handleConfirmRide = useCallback(async () => {
    if (!selectedDropoff) return toast.error("Select a destination");
    if (isRickshawBase) {
      setRickshawExpanded(true);
      return toast.info("Please select a rickshaw seat type");
    }
    setBookingLoading(true);
    setIsSearchingDriver(true);
    toast.loading(t("searchingDriver", language), { id: "search" });
    try {
      await new Promise((r) => setTimeout(r, 2500));
      const driver = getRandomDriver(selectedVehicle);
      const dist = calculateDistance(
        selectedPickup.coords,
        selectedDropoff.coords,
      );
      const fare = calculateFare(selectedVehicle, dist);
      const ride = {
        id: `ride_${Date.now()}`,
        customerId: customer.id,
        driverId: driver.id,
        vehicleType: selectedVehicle,
        pickup: {
          name: selectedPickup.name,
          address: `${selectedPickup.name}, Gwadar`,
          coords: selectedPickup.coords,
        },
        dropoff: {
          name: selectedDropoff.name,
          address: `${selectedDropoff.name}, Gwadar`,
          coords: selectedDropoff.coords,
        },
        status: "Searching" as const,
        fare,
        distance: dist,
        paymentMethod: "Cash" as const,
        otp: String(Math.floor(1000 + Math.random() * 9000)),
        createdAt: Date.now(),
        eta: Math.round(dist * 3 + 2),
        passengerCount,
      };
      setActiveRide(ride);
      setCurrentCustomer({ ...customer, totalRides: customer.totalRides + 1 });
      toast.dismiss("search");
      navigate("/customer/ride");
    } finally {
      setBookingLoading(false);
      setIsSearchingDriver(false);
    }
  }, [
    selectedDropoff,
    selectedPickup,
    selectedVehicle,
    isRickshawBase,
    passengerCount,
    customer,
    language,
    navigate,
    setActiveRide,
    setCurrentCustomer,
    setIsSearchingDriver,
  ]);

  const categoryIcon = (cat: string) => {
    if (cat === "port") return "⚓";
    if (cat === "hotel") return "🏨";
    if (cat === "market") return "🛒";
    if (cat === "landmark") return "🏗️";
    return "📍";
  };

  return (
    <div
      className="min-h-screen bg-background flex flex-col"
      data-ocid="customer_home.page"
    >
      {/* Top Bar */}
      <header className="bg-card border-b border-border px-4 py-3 flex items-center justify-between z-20 shadow-subtle">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-primary/20 border-2 border-primary/40 flex items-center justify-center text-sm font-bold text-primary">
            {customer.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="text-xs text-muted-foreground">
              {t("hello", language)},
            </p>
            <h1 className="font-display font-bold text-foreground text-base leading-tight">
              {customer.name}
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-primary/10 border border-primary/30 rounded-full px-3 py-1.5">
            <Wallet className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-bold text-primary">
              Rs. {customer.walletBalance.toLocaleString()}
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="relative"
            onClick={() => setNotifOpen((v) => !v)}
            data-ocid="customer_home.notifications"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
          </Button>
        </div>
      </header>

      {/* Notifications Dropdown */}
      {notifOpen && (
        <div
          className="absolute top-16 right-3 z-50 w-80 bg-card border border-border rounded-2xl shadow-elevated animate-slide-up"
          data-ocid="customer_home.notifications_panel"
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-border">
            <h3 className="font-semibold text-foreground">
              {t("notifications", language)}
            </h3>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setNotifOpen(false)}
              data-ocid="customer_home.notifications_close"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          {[
            {
              id: "n1",
              icon: "🎁",
              title: "20% Off Your Next Ride!",
              sub: "Use code ZARIN20 — valid till Sunday",
              time: "1h ago",
            },
            {
              id: "n2",
              icon: "💛",
              title: "Wallet Credited",
              sub: "Rs. 500 added to your wallet",
              time: "4d ago",
            },
            {
              id: "n3",
              icon: "✅",
              title: "Ride Completed",
              sub: "Ride to Gwadar Port — Rs. 230",
              time: "2d ago",
            },
          ].map((n) => (
            <div
              key={n.id}
              className="flex gap-3 px-4 py-3 hover:bg-muted/30 transition-colors"
            >
              <span className="text-xl">{n.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{n.title}</p>
                <p className="text-xs text-muted-foreground truncate">
                  {n.sub}
                </p>
              </div>
              <span className="text-xs text-muted-foreground whitespace-nowrap">
                {n.time}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Map — full bleed with fixed min-height */}
      <div className="relative" style={{ height: "340px", minHeight: "300px" }}>
        <MapComponent
          userLocation={userLoc}
          nearbyDrivers={nearbyDrivers}
          pickupLocation={selectedPickup.coords}
          dropoffLocation={selectedDropoff?.coords ?? null}
          showRoute={!!selectedDropoff}
          height="340px"
          className="h-full rounded-none"
        />

        {/* Vehicle type badges overlay */}
        <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap max-w-[calc(100%-72px)] z-10">
          {["Bike", "Rickshaw", "Car", "PremiumCar"].map((type) => {
            const count = nearbyDrivers.filter(
              (d) => d.vehicleType === type,
            ).length;
            const cfg = VEHICLE_CONFIGS_PRIMARY.find((v) => v.type === type);
            return count > 0 ? (
              <Badge
                key={type}
                variant="secondary"
                className="text-xs bg-card/90 backdrop-blur-sm border border-border shadow-subtle"
              >
                {cfg?.icon} {count}
              </Badge>
            ) : null;
          })}
        </div>

        {/* GPS recenter button */}
        <button
          type="button"
          className="absolute bottom-4 right-4 w-10 h-10 bg-card rounded-full shadow-elevated flex items-center justify-center border border-border hover:bg-muted transition-colors z-10"
          onClick={() => {
            const loc = getSimulatedUserLocation();
            setUserLoc(loc);
            toast.info("Centering on your location");
          }}
          data-ocid="customer_home.recenter"
        >
          <Navigation className="w-4 h-4 text-primary" />
        </button>
      </div>

      {/* Booking Panel */}
      <div className="bg-card border-t border-border rounded-t-2xl shadow-elevated p-4 space-y-3 animate-slide-up flex-1">
        {/* Pickup */}
        <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-xl border border-border">
          <div className="w-2.5 h-2.5 rounded-full bg-green-500 ring-4 ring-green-500/20 shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-[11px] text-muted-foreground uppercase tracking-wide">
              {t("pickupLocation", language)}
            </p>
            <p className="text-sm font-medium text-foreground truncate">
              {language === "ur" ? selectedPickup.nameUr : selectedPickup.name}
            </p>
          </div>
        </div>

        {/* Destination search / display */}
        {showSearch ? (
          <div className="space-y-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                ref={searchRef}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("searchDestination", language)}
                className="w-full pl-9 pr-3 py-2.5 bg-background border border-primary/40 rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                data-ocid="customer_home.search_input"
              />
            </div>
            <div className="max-h-52 overflow-y-auto space-y-0.5">
              {filteredLocations.length === 0 ? (
                <p className="text-xs text-muted-foreground text-center py-4">
                  No places found
                </p>
              ) : (
                filteredLocations.map((loc) => (
                  <button
                    key={loc.id}
                    type="button"
                    className="w-full flex items-center gap-3 p-2.5 rounded-lg hover:bg-muted/50 transition-colors text-left"
                    onClick={() => handleSelectLocation(loc)}
                    data-ocid={`customer_home.location.${loc.id}`}
                  >
                    <MapPin className="w-4 h-4 text-muted-foreground shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {language === "ur" ? loc.nameUr : loc.name}
                      </p>
                      <p className="text-xs text-muted-foreground capitalize">
                        {loc.category}
                      </p>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        ) : (
          <button
            type="button"
            className="w-full flex items-center gap-3 p-3 bg-background border border-border rounded-xl hover:border-primary/50 transition-colors"
            onClick={() => setShowSearch(true)}
            data-ocid="customer_home.destination_input"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-destructive ring-4 ring-destructive/20 shrink-0" />
            <span className="flex-1 text-left text-sm truncate text-muted-foreground">
              {selectedDropoff
                ? language === "ur"
                  ? selectedDropoff.nameUr
                  : selectedDropoff.name
                : t("whereToGo", language)}
            </span>
            {selectedDropoff ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedDropoff(null);
                  setShowVehicles(false);
                  setRickshawExpanded(false);
                }}
                className="p-0.5 rounded-full hover:bg-muted"
                data-ocid="customer_home.clear_destination"
              >
                <X className="w-3.5 h-3.5 text-muted-foreground" />
              </button>
            ) : (
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            )}
          </button>
        )}

        {/* Recent + Suggested */}
        {!showSearch && !showVehicles && (
          <div className="space-y-3">
            {customer.recentSearches.length > 0 && (
              <div>
                <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wide mb-2">
                  {t("recentSearches", language)}
                </p>
                <div className="flex gap-2 flex-wrap">
                  {customer.recentSearches.slice(0, 3).map((s) => (
                    <button
                      key={s}
                      type="button"
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-muted/40 border border-border rounded-full text-xs text-foreground hover:bg-muted hover:border-primary/30 transition-colors"
                      onClick={() => {
                        const loc = GWADAR_LOCATIONS.find((l) =>
                          l.name.toLowerCase().includes(s.toLowerCase()),
                        );
                        if (loc) handleSelectLocation(loc);
                      }}
                    >
                      <Clock className="w-3 h-3 text-muted-foreground" />
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div>
              <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wide mb-2">
                {t("suggestedPlaces", language)}
              </p>
              <div className="grid grid-cols-3 gap-2">
                {suggestedLocs.map((loc) => (
                  <button
                    key={loc.id}
                    type="button"
                    className="flex flex-col items-center gap-1 p-2.5 bg-muted/30 border border-border rounded-xl hover:bg-muted/60 hover:border-primary/30 transition-colors"
                    onClick={() => handleSelectLocation(loc)}
                    data-ocid={`customer_home.suggested.${loc.id}`}
                  >
                    <span className="text-lg">
                      {categoryIcon(loc.category)}
                    </span>
                    <span className="text-[10px] font-medium text-foreground text-center leading-tight line-clamp-2">
                      {language === "ur" ? loc.nameUr : loc.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Vehicle Selection */}
        {showVehicles && selectedDropoff && (
          <div className="space-y-2.5 animate-fade-in">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wide">
                {t("selectVehicle", language)}
              </p>
              <p className="text-xs text-muted-foreground">
                {estDist} km to{" "}
                <span className="text-foreground font-medium">
                  {selectedDropoff.name}
                </span>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {VEHICLE_CONFIGS_PRIMARY.map((v) => {
                const fare = calculateFare(v.type, estDist);
                const eta = Math.round(estDist * 3 + 2);
                const count = nearbyDrivers.filter(
                  (d) => d.vehicleType === v.type,
                ).length;
                const isSelected =
                  v.type === "Rickshaw"
                    ? selectedVehicle === "Rickshaw" ||
                      selectedVehicle === "RickshawSingle" ||
                      selectedVehicle === "RickshawDouble" ||
                      selectedVehicle === "RickshawTriple"
                    : selectedVehicle === v.type;

                return (
                  <button
                    key={v.type}
                    type="button"
                    onClick={() => handleSelectVehicle(v.type)}
                    className={`p-3 rounded-xl border-2 text-left transition-all ${
                      isSelected
                        ? "border-primary bg-primary/10 shadow-gold"
                        : "border-border bg-muted/20 hover:border-primary/40"
                    }`}
                    data-ocid={`customer_home.vehicle.${v.type.toLowerCase()}`}
                  >
                    <div className="flex items-start justify-between mb-1">
                      <span className="text-2xl">{v.icon}</span>
                      {v.type === "Rickshaw" ? (
                        <span className="text-muted-foreground">
                          {isSelected && rickshawExpanded ? (
                            <ChevronUp className="w-3.5 h-3.5" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5" />
                          )}
                        </span>
                      ) : isSelected ? (
                        <div className="w-2 h-2 rounded-full bg-primary" />
                      ) : null}
                    </div>
                    <div className="text-xs font-bold text-foreground">
                      {language === "ur" ? v.labelUr : v.label}
                    </div>
                    <div className="text-sm font-black text-primary">
                      Rs. {fare}
                    </div>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-[10px] text-muted-foreground">
                        ~{eta} min
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        {count} nearby
                      </span>
                    </div>
                    {v.type === "Rickshaw" && (
                      <div className="text-[10px] text-primary/70 mt-0.5 font-medium">
                        Tap to expand seats ↓
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Rickshaw seating variants — expandable section */}
            {rickshawExpanded && (
              <div className="rounded-xl border border-primary/30 bg-primary/5 p-3 space-y-2 animate-fade-in">
                <p className="text-[11px] font-bold text-primary uppercase tracking-wide flex items-center gap-1.5">
                  🛺 Choose Rickshaw Type
                </p>
                {RICKSHAW_VARIANTS.map((rv) => {
                  const rFare = calculateFare(rv.type, estDist);
                  const isRvSelected = selectedVehicle === rv.type;
                  return (
                    <button
                      key={rv.type}
                      type="button"
                      onClick={() => setSelectedVehicle(rv.type)}
                      className={`w-full flex items-center gap-3 p-2.5 rounded-lg border-2 transition-all ${
                        isRvSelected
                          ? "border-primary bg-primary/15"
                          : "border-border/50 bg-background hover:border-primary/30"
                      }`}
                      data-ocid={`customer_home.rickshaw.${rv.type.toLowerCase()}`}
                    >
                      <span className="text-xl">{rv.icon}</span>
                      <div className="flex-1 min-w-0 text-left">
                        <p className="text-sm font-bold text-foreground">
                          {language === "ur" ? rv.labelUr : rv.label}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {rv.description}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-sm font-black text-primary">
                          Rs. {rFare}
                        </p>
                        <div className="flex items-center gap-0.5 text-[10px] text-muted-foreground justify-end">
                          <Users className="w-3 h-3" />
                          Max {rv.maxPassengers}
                        </div>
                      </div>
                      {isRvSelected && (
                        <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Passenger count — shown when not base Rickshaw */}
            {!isRickshawBase && vehicleConfig && (
              <div className="flex items-center justify-between px-3 py-2 bg-muted/30 border border-border rounded-lg">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-foreground">Passengers</span>
                  <span className="text-[11px] text-muted-foreground">
                    (max {maxPassengers})
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPassengerCount((p) => Math.max(1, p - 1))}
                    className="w-7 h-7 rounded-full bg-muted border border-border flex items-center justify-center hover:bg-muted/80 transition-colors"
                    data-ocid="customer_home.passengers_minus"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-base font-bold text-foreground w-5 text-center">
                    {passengerCount}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setPassengerCount((p) => Math.min(maxPassengers, p + 1))
                    }
                    className="w-7 h-7 rounded-full bg-muted border border-border flex items-center justify-center hover:bg-muted/80 transition-colors"
                    data-ocid="customer_home.passengers_plus"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* Fare summary strip */}
            {vehicleConfig && !isRickshawBase && (
              <div className="flex items-center justify-between px-3 py-2 bg-primary/5 border border-primary/20 rounded-lg">
                <div className="text-sm text-muted-foreground">
                  {vehicleConfig.baseFare} base + {estDist}km ×{" "}
                  {vehicleConfig.perKmRate}/km
                </div>
                <div className="text-base font-black text-primary">
                  Rs. {estFare}
                </div>
              </div>
            )}

            <Button
              className="w-full h-12 font-bold text-base shadow-gold"
              onClick={handleConfirmRide}
              disabled={bookingLoading || isRickshawBase}
              data-ocid="customer_home.confirm_ride_button"
            >
              {bookingLoading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-primary-foreground/40 border-t-primary-foreground rounded-full animate-spin" />
                  {t("searchingDriver", language)}
                </span>
              ) : isRickshawBase ? (
                "Select a Rickshaw Type Above ↓"
              ) : (
                `${t("confirmRide", language)} · Rs. ${estFare}`
              )}
            </Button>
          </div>
        )}

        {/* Bottom Nav */}
        <div className="flex justify-around pt-2 border-t border-border">
          <button
            type="button"
            className="flex flex-col items-center gap-0.5 text-primary"
            data-ocid="customer_home.nav_home"
          >
            <MapPin className="w-5 h-5" />
            <span className="text-xs font-medium">{t("home", language)}</span>
          </button>
          <button
            type="button"
            className="flex flex-col items-center gap-0.5 text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => navigate("/customer/history")}
            data-ocid="customer_home.nav_history"
          >
            <Clock className="w-5 h-5" />
            <span className="text-xs">{t("myRides", language)}</span>
          </button>
          <button
            type="button"
            className="flex flex-col items-center gap-0.5 text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => navigate("/customer/profile")}
            data-ocid="customer_home.nav_profile"
          >
            <Star className="w-5 h-5" />
            <span className="text-xs">{t("profile", language)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
