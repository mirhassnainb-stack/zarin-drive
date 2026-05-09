import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CheckCircle,
  Clock,
  MapPin,
  Navigation,
  Power,
  Star,
  TrendingUp,
  User,
  Wallet,
  X,
  Zap,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { MapComponent } from "../../components/shared/MapComponent";
import { t } from "../../i18n/translations";
import { updateDriverStatus } from "../../lib/api";
import { GWADAR_LOCATIONS, MOCK_CUSTOMERS } from "../../lib/mockData";
import { useAppStore } from "../../stores/appStore";
import type { RideRequest } from "../../types";

const VEHICLE_ICONS: Record<string, string> = {
  Bike: "🏍️",
  Rickshaw: "🛺",
  Car: "🚗",
  PremiumCar: "🚙",
};

const RANK_CONFIG: Record<
  string,
  { color: string; bg: string; border: string; label: string }
> = {
  Gold: {
    color: "text-yellow-600",
    bg: "bg-yellow-500/10",
    border: "border-yellow-500/30",
    label: "Gold",
  },
  Diamond: {
    color: "text-cyan-500",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/30",
    label: "Diamond",
  },
  Platinum: {
    color: "text-violet-500",
    bg: "bg-violet-500/10",
    border: "border-violet-500/30",
    label: "Platinum",
  },
};

function generateRideRequest(): RideRequest {
  const locs = GWADAR_LOCATIONS;
  const pickupIdx = Math.floor(Math.random() * locs.length);
  let dropIdx = Math.floor(Math.random() * locs.length);
  if (dropIdx === pickupIdx) dropIdx = (dropIdx + 1) % locs.length;
  const pickup = locs[pickupIdx];
  const dropoff = locs[dropIdx];
  const customer = MOCK_CUSTOMERS[0];
  const dist = Math.round((Math.random() * 8 + 1) * 10) / 10;
  const fare = Math.round(150 + dist * 40);
  return {
    id: `req_${Date.now()}`,
    customerId: customer.id,
    customerName: customer.name,
    pickup: {
      name: pickup.name,
      address: `${pickup.name}, Gwadar`,
      coords: pickup.coords,
    },
    dropoff: {
      name: dropoff.name,
      address: `${dropoff.name}, Gwadar`,
      coords: dropoff.coords,
    },
    vehicleType: "Car",
    estimatedFare: fare,
    distance: dist,
    expiresAt: Date.now() + 30000,
  };
}

export default function DriverHome() {
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const driver = useAppStore((s) => s.currentDriver)!;
  const setCurrentDriver = useAppStore((s) => s.setCurrentDriver);
  const setActiveRide = useAppStore((s) => s.setActiveRide);
  const updateDriverEarnings = useAppStore((s) => s.updateDriverEarnings);

  const [isOnline, setIsOnline] = useState(driver.status === "Online");
  const [pendingRequest, setPendingRequest] = useState<RideRequest | null>(
    null,
  );
  const [countdown, setCountdown] = useState(30);
  const [rideStep, setRideStep] = useState<
    "idle" | "accepted" | "otpPrompt" | "inRide"
  >("idle");
  const [otpInput, setOtpInput] = useState("");
  const [activeReqRef, setActiveReqRef] = useState<RideRequest | null>(null);
  const [activeTab, setActiveTab] = useState<"home" | "earnings" | "profile">(
    "home",
  );
  const requestTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Generate ride requests when online
  useEffect(() => {
    if (!isOnline || rideStep !== "idle" || pendingRequest) return;
    requestTimerRef.current = setTimeout(() => {
      setPendingRequest(generateRideRequest());
      setCountdown(30);
    }, 4000);
    return () => {
      if (requestTimerRef.current) clearTimeout(requestTimerRef.current);
    };
  }, [isOnline, rideStep, pendingRequest]);

  // Countdown timer
  useEffect(() => {
    if (!pendingRequest) return;
    const interval = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) {
          setPendingRequest(null);
          return 30;
        }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [pendingRequest]);

  const handleToggleOnline = useCallback(async () => {
    const newStatus = isOnline ? "Offline" : "Online";
    await updateDriverStatus(driver.id, newStatus);
    setIsOnline(!isOnline);
    setCurrentDriver({ ...driver, status: newStatus });
    if (!isOnline) {
      toast.success("You're now Online! Incoming requests will appear.");
    } else {
      setPendingRequest(null);
      toast.info("You're now Offline.");
    }
  }, [isOnline, driver, setCurrentDriver]);

  const handleAccept = useCallback(() => {
    if (!pendingRequest) return;
    setActiveReqRef(pendingRequest);
    setPendingRequest(null);
    setRideStep("accepted");
    toast.success(t("driverFound", language));
  }, [pendingRequest, language]);

  const handleReject = useCallback(() => {
    setPendingRequest(null);
    setRideStep("idle");
    toast.info("Ride request rejected.");
  }, []);

  const handleArrived = () => {
    setRideStep("otpPrompt");
    toast.success("Arrived at pickup location.");
  };

  const handleStartRide = () => {
    if (otpInput.length !== 4) return toast.error("Enter valid 4-digit OTP");
    setRideStep("inRide");
    toast.success(t("rideStarted", language));
  };

  const handleEndRide = () => {
    if (!activeReqRef) return;
    const earnings = Math.round(activeReqRef.estimatedFare * 0.8);
    updateDriverEarnings(earnings);
    setCurrentDriver({
      ...driver,
      todayEarnings: driver.todayEarnings + earnings,
    });
    setActiveRide(null);
    setRideStep("idle");
    setActiveReqRef(null);
    setOtpInput("");
    toast.success(`✅ Ride completed! Earned Rs. ${earnings}`);
  };

  const isPaused = driver.walletBalance >= driver.rankLimit;
  const rankCfg = RANK_CONFIG[driver.rank] ?? RANK_CONFIG.Gold;
  const progressPct = Math.min(
    (driver.walletBalance / driver.rankLimit) * 100,
    100,
  );

  return (
    <div
      className="min-h-screen bg-background flex flex-col"
      data-ocid="driver_home.page"
    >
      {/* Header */}
      <header className="bg-card border-b border-border px-4 py-3 flex items-center justify-between shadow-subtle">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate("/driver/profile")}
            data-ocid="driver_home.profile_link"
            aria-label="Profile"
          >
            <div className="w-10 h-10 rounded-full gradient-gold flex items-center justify-center shadow-gold">
              <User className="w-5 h-5 text-black" />
            </div>
          </button>
          <div>
            <div className="flex items-center gap-1.5">
              <p className="font-bold text-foreground text-sm">{driver.name}</p>
              <div
                className={`px-1.5 py-0.5 rounded text-xs font-bold ${rankCfg.bg} ${rankCfg.color} border ${rankCfg.border}`}
              >
                {driver.rank}
              </div>
            </div>
            <div className="flex items-center gap-1.5 mt-0.5">
              <div
                className={`w-2 h-2 rounded-full ${isOnline ? "bg-green-500 shadow-[0_0_6px_rgba(34,197,94,0.6)]" : "bg-muted-foreground"}`}
              />
              <span
                className={`text-xs font-medium ${isOnline ? "text-green-500" : "text-muted-foreground"}`}
              >
                {isOnline ? t("online", language) : t("offline", language)}
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex flex-col items-end">
            <div className="flex items-center gap-1">
              <Wallet className="w-3.5 h-3.5 text-primary" />
              <span className="text-xs font-black text-primary">
                Rs. {driver.walletBalance.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Star
                className="w-3 h-3 text-muted-foreground"
                fill="currentColor"
              />
              <span className="text-xs text-muted-foreground">
                {driver.rating}
              </span>
            </div>
          </div>
          <div className="w-px h-8 bg-border" />
          <div className="flex items-center gap-1 bg-muted/30 rounded-lg p-1">
            <Zap className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-bold text-foreground">Zarin Pro</span>
          </div>
        </div>
      </header>

      {/* Paused Warning */}
      {isPaused && (
        <div
          className="mx-4 mt-3 p-3 bg-destructive/10 border border-destructive/30 rounded-xl animate-fade-in"
          data-ocid="driver_home.paused_warning"
        >
          <p className="text-sm font-bold text-destructive">
            ⚠ {t("accountPaused", language)}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            Wallet limit Rs. {driver.rankLimit.toLocaleString()} reached. Please
            withdraw funds.
          </p>
        </div>
      )}

      {/* Online/Offline Toggle — Large & Prominent */}
      <div className="mx-4 mt-3">
        <button
          type="button"
          className={`w-full h-14 rounded-2xl font-black text-base flex items-center justify-center gap-3 transition-all duration-300 shadow-elevated ${
            isOnline
              ? "bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700"
              : "bg-muted/50 border border-border text-muted-foreground hover:bg-muted"
          } ${isPaused ? "opacity-50 cursor-not-allowed" : ""}`}
          onClick={handleToggleOnline}
          disabled={isPaused}
          data-ocid="driver_home.online_toggle"
        >
          <Power className="w-5 h-5" />
          <span>{isOnline ? "TAP TO GO OFFLINE" : "TAP TO GO ONLINE"}</span>
          <div
            className={`w-3 h-3 rounded-full ${isOnline ? "bg-white/70 animate-pulse" : "bg-muted-foreground/50"}`}
          />
        </button>
      </div>

      {/* Map */}
      <MapComponent
        userLocation={driver.coords}
        height="220px"
        className="mx-4 mt-3 rounded-2xl overflow-hidden border border-border"
      />

      {/* Earnings Strip */}
      <div className="mx-4 mt-3 grid grid-cols-2 gap-3">
        <div className="bg-card border border-border rounded-xl p-3">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className="w-4 h-4 text-primary" />
            <p className="text-xs text-muted-foreground font-medium">
              {t("todayEarnings", language)}
            </p>
          </div>
          <p className="text-xl font-black text-primary">
            Rs. {driver.todayEarnings.toLocaleString()}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            After 20% commission
          </p>
        </div>
        <button
          type="button"
          className="bg-card border border-border rounded-xl p-3 text-left hover:border-primary/40 transition-colors"
          onClick={() => {
            setActiveTab("earnings");
            navigate("/driver/earnings");
          }}
          data-ocid="driver_home.earnings_link"
        >
          <div className="flex items-center gap-2 mb-1">
            <Wallet className="w-4 h-4 text-muted-foreground" />
            <p className="text-xs text-muted-foreground font-medium">
              {t("weeklyEarnings", language)}
            </p>
          </div>
          <p className="text-xl font-black text-foreground">
            Rs. {driver.weeklyEarnings.toLocaleString()}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            View breakdown →
          </p>
        </button>
      </div>

      {/* Rank & Wallet Limit */}
      <div className="mx-4 mt-3 bg-card border border-border rounded-xl p-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div
              className={`px-2 py-0.5 rounded-md text-xs font-black ${rankCfg.bg} ${rankCfg.color} border ${rankCfg.border}`}
            >
              {driver.rank} Rank
            </div>
            <span className="text-xs text-muted-foreground">
              Wallet Limit: Rs. {driver.rankLimit.toLocaleString()}
            </span>
          </div>
          <span className="text-xs font-bold text-foreground">
            {progressPct.toFixed(0)}%
          </span>
        </div>
        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${progressPct >= 80 ? "bg-destructive" : "bg-primary"}`}
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <p className="text-xs text-muted-foreground mt-1">
          Rs. {driver.walletBalance.toLocaleString()} of Rs.{" "}
          {driver.rankLimit.toLocaleString()} used
        </p>
      </div>

      {/* Idle / Offline State */}
      {rideStep === "idle" && isOnline && !pendingRequest && (
        <div
          className="flex-1 flex items-center justify-center mx-4 mt-4 mb-4"
          data-ocid="driver_home.waiting_state"
        >
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-green-500/10 border-2 border-green-500/30 flex items-center justify-center mx-auto mb-3 animate-pulse">
              <Navigation className="w-8 h-8 text-green-500" />
            </div>
            <p className="text-foreground font-semibold">
              Waiting for ride requests...
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              You'll be notified instantly
            </p>
          </div>
        </div>
      )}

      {!isOnline && (
        <div
          className="flex-1 flex items-center justify-center mx-4 mt-4 mb-4"
          data-ocid="driver_home.offline_state"
        >
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-muted/50 border border-border flex items-center justify-center mx-auto mb-3">
              <Clock className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-foreground font-semibold">You're Offline</p>
            <p className="text-sm text-muted-foreground mt-1">
              Tap the button above to start accepting rides
            </p>
          </div>
        </div>
      )}

      {/* Active Ride Card */}
      {(rideStep === "accepted" ||
        rideStep === "otpPrompt" ||
        rideStep === "inRide") &&
        activeReqRef && (
          <div className="mx-4 mt-3 mb-2 bg-card border border-primary/30 rounded-2xl p-4 space-y-3 shadow-card animate-fade-in">
            <div className="flex items-center gap-2 mb-1">
              <div
                className={`w-2 h-2 rounded-full ${rideStep === "inRide" ? "bg-green-500 animate-pulse" : "bg-primary"}`}
              />
              <p className="text-xs font-bold text-primary uppercase tracking-wider">
                {rideStep === "accepted"
                  ? "Navigate to Pickup"
                  : rideStep === "otpPrompt"
                    ? "Verify OTP"
                    : "Ride In Progress"}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full gradient-gold flex items-center justify-center flex-shrink-0">
                <User className="w-5 h-5 text-black" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-foreground text-sm">
                  {activeReqRef.customerName}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {activeReqRef.pickup.name} → {activeReqRef.dropoff.name}
                </p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-base font-black text-primary">
                  Rs. {Math.round(activeReqRef.estimatedFare * 0.8)}
                </p>
                <p className="text-xs text-muted-foreground">your share</p>
              </div>
            </div>

            {rideStep === "accepted" && (
              <button
                type="button"
                className="w-full h-12 rounded-xl font-bold text-black btn-gold"
                onClick={handleArrived}
                data-ocid="driver_home.arrived_button"
              >
                {t("arrivedAtPickup", language)} ✓
              </button>
            )}

            {rideStep === "otpPrompt" && (
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground">
                  {t("enterOtpToStart", language)}
                </p>
                <div className="flex gap-2">
                  <input
                    value={otpInput}
                    onChange={(e) => setOtpInput(e.target.value)}
                    maxLength={4}
                    placeholder="0000"
                    className="flex-1 px-3 py-2 bg-background border border-border rounded-xl text-center text-2xl font-black tracking-[0.5em] focus:outline-none focus:ring-2 focus:ring-primary/40 font-mono"
                    data-ocid="driver_home.otp_input"
                  />
                  <button
                    type="button"
                    className="h-11 px-6 rounded-xl font-bold text-black btn-gold"
                    onClick={handleStartRide}
                    data-ocid="driver_home.start_ride_button"
                  >
                    {t("startRide", language)}
                  </button>
                </div>
              </div>
            )}

            {rideStep === "inRide" && (
              <button
                type="button"
                className="w-full h-12 rounded-xl font-bold bg-destructive hover:bg-destructive/90 text-destructive-foreground transition-colors"
                onClick={handleEndRide}
                data-ocid="driver_home.end_ride_button"
              >
                {t("endRide", language)} · Rs.{" "}
                {Math.round(activeReqRef.estimatedFare * 0.8)}
              </button>
            )}
          </div>
        )}

      {/* Bottom Nav */}
      <div className="mt-auto bg-card border-t border-border px-2 py-3 grid grid-cols-3">
        {[
          {
            key: "home" as const,
            icon: <Navigation className="w-5 h-5" />,
            label: t("home", language),
            path: undefined,
          },
          {
            key: "earnings" as const,
            icon: <TrendingUp className="w-5 h-5" />,
            label: "Earnings",
            path: "/driver/earnings",
          },
          {
            key: "profile" as const,
            icon: <User className="w-5 h-5" />,
            label: t("profile", language),
            path: "/driver/profile",
          },
        ].map(({ key, icon, label, path }) => (
          <button
            key={key}
            type="button"
            className={`flex flex-col items-center gap-1 py-1 rounded-xl transition-colors ${
              activeTab === key
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => {
              setActiveTab(key);
              if (path) navigate(path);
            }}
            data-ocid={`driver_home.nav_${key}`}
          >
            {icon}
            <span className="text-xs font-medium">{label}</span>
            {activeTab === key && (
              <div className="w-1 h-1 rounded-full bg-primary" />
            )}
          </button>
        ))}
      </div>

      {/* Incoming Ride Request Overlay */}
      {pendingRequest && (
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-end z-50"
          data-ocid="driver_home.ride_request_dialog"
        >
          <div className="w-full bg-card border-t-2 border-primary/50 rounded-t-3xl p-5 animate-slide-up shadow-elevated">
            {/* Progress bar */}
            <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden mb-4">
              <div
                className="h-full bg-primary rounded-full transition-all duration-1000"
                style={{ width: `${(countdown / 30) * 100}%` }}
              />
            </div>

            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-black text-foreground text-lg">
                  New Ride Request
                </h3>
                <p className="text-xs text-muted-foreground">
                  Respond before timer expires
                </p>
              </div>
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center font-black text-xl border-2 ${
                  countdown <= 10
                    ? "border-destructive text-destructive bg-destructive/10"
                    : "border-primary text-primary bg-primary/10"
                }`}
              >
                {countdown}
              </div>
            </div>

            {/* Vehicle type */}
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">
                {VEHICLE_ICONS[pendingRequest.vehicleType] ?? "🚗"}
              </span>
              <Badge variant="outline" className="text-xs font-medium">
                {pendingRequest.vehicleType}
              </Badge>
            </div>

            {/* Locations */}
            <div className="space-y-2 mb-4">
              <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-xl">
                <div className="w-3 h-3 rounded-full bg-green-500 mt-0.5 flex-shrink-0 shadow-[0_0_6px_rgba(34,197,94,0.5)]" />
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">
                    {t("pickupLocation", language)}
                  </p>
                  <p className="text-sm font-semibold text-foreground truncate">
                    {pendingRequest.pickup.name}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {pendingRequest.pickup.address}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-xl">
                <div className="w-3 h-3 rounded-full bg-destructive mt-0.5 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">
                    {t("dropLocation", language)}
                  </p>
                  <p className="text-sm font-semibold text-foreground truncate">
                    {pendingRequest.dropoff.name}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {pendingRequest.dropoff.address}
                  </p>
                </div>
              </div>
            </div>

            {/* Fare & Distance */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-primary/5 border border-primary/20 mb-4">
              <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">Distance</p>
                <p className="font-bold text-foreground">
                  {pendingRequest.distance} km
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">
                  {t("estimatedFare", language)}
                </p>
                <p className="text-2xl font-black text-primary">
                  Rs. {pendingRequest.estimatedFare}
                </p>
              </div>
            </div>

            {/* Your earnings note */}
            <p className="text-xs text-center text-muted-foreground mb-3">
              Your earnings:{" "}
              <span className="font-bold text-primary">
                Rs. {Math.round(pendingRequest.estimatedFare * 0.8)}
              </span>{" "}
              after 20% platform fee
            </p>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                className="h-14 rounded-xl font-bold text-destructive bg-destructive/10 border border-destructive/30 hover:bg-destructive/20 transition-colors flex items-center justify-center gap-2"
                onClick={handleReject}
                data-ocid="driver_home.reject_button"
              >
                <X className="w-5 h-5" /> {t("reject", language)}
              </button>
              <button
                type="button"
                className="h-14 rounded-xl font-bold text-black btn-gold flex items-center justify-center gap-2"
                onClick={handleAccept}
                data-ocid="driver_home.accept_button"
              >
                <CheckCircle className="w-5 h-5" /> {t("accept", language)}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
