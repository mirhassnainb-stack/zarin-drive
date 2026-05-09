import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  AlertCircle,
  CheckCircle,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  Share2,
  Shield,
  Star,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { MapComponent } from "../../components/shared/MapComponent";
import { t } from "../../i18n/translations";
import {
  MOCK_DRIVERS,
  VEHICLE_CONFIGS,
  buildFallbackRoute,
} from "../../lib/mockData";
import { useAppStore } from "../../stores/appStore";
import type { LatLng, PaymentMethod } from "../../types";

const PAYMENT_METHODS: { id: PaymentMethod; label: string; icon: string }[] = [
  { id: "Cash", label: "Cash", icon: "💵" },
  { id: "Wallet", label: "Wallet", icon: "💛" },
  { id: "Easypaisa", label: "Easypaisa", icon: "📱" },
  { id: "JazzCash", label: "JazzCash", icon: "🎵" },
];

const RIDE_STATUS_LABELS: Record<string, string> = {
  Searching: "Searching for driver...",
  Accepted: "Driver Found!",
  Arriving: "Driver is Arriving",
  Reached: "Driver has Arrived",
  Started: "Ride Started",
  InProgress: "On the Way",
  Completed: "Ride Completed",
};

const STATUS_ORDER = [
  "Searching",
  "Accepted",
  "Arriving",
  "Reached",
  "Started",
  "InProgress",
  "Completed",
] as const;

const VEHICLE_EMOJIS: Record<string, string> = {
  Bike: "🏍️",
  Rickshaw: "🛺",
  RickshawSingle: "🛺",
  RickshawDouble: "🛺",
  RickshawTriple: "🛺",
  Car: "🚗",
  PremiumCar: "🚙",
};

/** Lerp a driver position along route waypoints */
function interpolatePosition(waypoints: LatLng[], progress: number): LatLng {
  if (waypoints.length === 0) return { lat: 0, lng: 0 };
  if (waypoints.length === 1) return waypoints[0];
  const total = waypoints.length - 1;
  const scaledProgress = Math.min(progress, 1) * total;
  const idx = Math.floor(scaledProgress);
  const frac = scaledProgress - idx;
  const a = waypoints[Math.min(idx, total)];
  const b = waypoints[Math.min(idx + 1, total)];
  return {
    lat: a.lat + (b.lat - a.lat) * frac,
    lng: a.lng + (b.lng - a.lng) * frac,
  };
}

function SearchingStep({ onCancel }: { onCancel: () => void }) {
  return (
    <div
      className="flex-1 flex flex-col items-center justify-center px-6 py-12 bg-background"
      data-ocid="customer_ride.searching_step"
    >
      <div className="relative w-40 h-40 flex items-center justify-center mb-8">
        {["ring-1", "ring-2", "ring-3"].map((id, i) => (
          <span
            key={id}
            className="absolute rounded-full border-2 border-primary/50"
            style={{
              width: `${(i + 1) * 50}px`,
              height: `${(i + 1) * 50}px`,
              animation: `search-pulse ${1.5 + i * 0.4}s ease-in-out infinite`,
              animationDelay: `${i * 0.3}s`,
            }}
          />
        ))}
        <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center shadow-gold">
          <Search className="w-6 h-6 text-primary-foreground" />
        </div>
      </div>
      <h2 className="text-xl font-bold text-foreground mb-2">
        Finding your driver
      </h2>
      <p className="text-sm text-muted-foreground mb-8 text-center">
        Matching you with a nearby driver in Gwadar
      </p>
      <div className="flex gap-2 mb-10">
        {["d1", "d2", "d3"].map((id, i) => (
          <span
            key={id}
            className="w-2.5 h-2.5 rounded-full bg-primary"
            style={{
              animation: "bounce-dot 1.4s ease-in-out infinite",
              animationDelay: `${i * 0.16}s`,
            }}
          />
        ))}
      </div>
      <Button
        variant="outline"
        onClick={onCancel}
        className="w-full max-w-xs"
        data-ocid="customer_ride.cancel_search"
      >
        <X className="w-4 h-4 mr-2" /> Cancel Search
      </Button>
    </div>
  );
}

function RideProgress({ status }: { status: string }) {
  const steps = [
    "Accepted",
    "Arriving",
    "Reached",
    "Started",
    "InProgress",
    "Completed",
  ];
  const currentIdx = steps.indexOf(status);
  return (
    <div className="flex items-center gap-1 px-4 py-2">
      {steps.map((step, i) => (
        <div key={step} className="flex-1">
          <div
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i <= currentIdx ? "bg-primary" : "bg-muted"
            }`}
          />
        </div>
      ))}
    </div>
  );
}

export default function CustomerRideFlow() {
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const activeRide = useAppStore((s) => s.activeRide);
  const updateRideStatus = useAppStore((s) => s.updateRideStatus);
  const setActiveRide = useAppStore((s) => s.setActiveRide);
  const updateCustomerBalance = useAppStore((s) => s.updateCustomerBalance);

  const [payment, setPayment] = useState<PaymentMethod>("Cash");
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [ratingSubmitted, setRatingSubmitted] = useState(false);
  const [routeWaypoints, setRouteWaypoints] = useState<LatLng[]>([]);
  const [driverPos, setDriverPos] = useState<LatLng | null>(null);
  const [routeProgress, setRouteProgress] = useState(0);
  const [liveEta, setLiveEta] = useState<number>(0);
  const animIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const driver = activeRide?.driverId
    ? (MOCK_DRIVERS.find((d) => d.id === activeRide.driverId) ??
      MOCK_DRIVERS[0])
    : MOCK_DRIVERS[0];
  const vehicleCfg = VEHICLE_CONFIGS.find(
    (v) => v.type === activeRide?.vehicleType,
  );
  const vehicleEmoji = activeRide
    ? (VEHICLE_EMOJIS[activeRide.vehicleType] ?? "🚗")
    : "🚗";

  // Build route when ride becomes active
  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional
  useEffect(() => {
    if (!activeRide || !activeRide.pickup || !activeRide.dropoff) return;

    async function loadRoute() {
      if (!activeRide) return;
      const { pickup, dropoff } = activeRide;
      let waypoints: LatLng[] = [];

      try {
        const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${pickup.coords.lng},${pickup.coords.lat};${dropoff.coords.lng},${dropoff.coords.lat}?overview=full&geometries=geojson`;
        const res = await fetch(osrmUrl, { signal: AbortSignal.timeout(5000) });
        if (res.ok) {
          const data = await res.json();
          const coords = data?.routes?.[0]?.geometry?.coordinates as
            | [number, number][]
            | undefined;
          if (coords && coords.length > 1) {
            waypoints = coords.map(([lng, lat]) => ({ lat, lng }));
          }
        }
      } catch {
        // fallback below
      }

      if (waypoints.length < 2) {
        waypoints = buildFallbackRoute(pickup.coords, dropoff.coords);
      }

      setRouteWaypoints(waypoints);
      setDriverPos(waypoints[0] ?? pickup.coords);
      setLiveEta(activeRide.eta ?? 10);
      setRouteProgress(0);
    }

    loadRoute();
  }, [activeRide?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // Auto-progress ride status
  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional mount-only
  useEffect(() => {
    if (
      !activeRide ||
      activeRide.status === "Completed" ||
      activeRide.status === "Cancelled"
    )
      return;

    if (activeRide.status === "Searching") {
      const t1 = setTimeout(() => updateRideStatus("Accepted"), 2500);
      return () => clearTimeout(t1);
    }

    const steps: (typeof STATUS_ORDER)[number][] = [
      "Arriving",
      "Reached",
      "Started",
      "InProgress",
    ];
    let idx = 0;
    const interval = setInterval(() => {
      if (idx < steps.length) {
        updateRideStatus(steps[idx]);
        idx++;
      } else {
        clearInterval(interval);
      }
    }, 6000);
    return () => clearInterval(interval);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Animate driver marker along route during Arriving / Started / InProgress
  useEffect(() => {
    const isMoving =
      activeRide?.status === "Arriving" ||
      activeRide?.status === "Started" ||
      activeRide?.status === "InProgress";

    if (!isMoving || routeWaypoints.length < 2) {
      if (animIntervalRef.current) {
        clearInterval(animIntervalRef.current);
        animIntervalRef.current = null;
      }
      return;
    }

    const TOTAL_STEPS = routeWaypoints.length * 5; // smooth
    let step = 0;

    animIntervalRef.current = setInterval(() => {
      step++;
      const progress = step / TOTAL_STEPS;
      const pos = interpolatePosition(routeWaypoints, progress);
      setDriverPos(pos);
      setRouteProgress(progress);

      const remaining = Math.max(0, Math.round(liveEta * (1 - progress)));
      setLiveEta(remaining);

      if (step >= TOTAL_STEPS) {
        clearInterval(animIntervalRef.current!);
        animIntervalRef.current = null;
      }
    }, 2000);

    return () => {
      if (animIntervalRef.current) {
        clearInterval(animIntervalRef.current);
        animIntervalRef.current = null;
      }
    };
  }, [activeRide?.status, routeWaypoints, liveEta]);

  const handleCancelSearch = () => {
    setActiveRide(null);
    navigate("/customer/home");
  };

  const handleCompleteRide = () => {
    updateRideStatus("Completed");
    if (payment === "Wallet" && activeRide) {
      updateCustomerBalance(-activeRide.fare);
    }
    toast.success(t("rideCompleted", language));
  };

  const handleRatingSubmit = () => {
    setRatingSubmitted(true);
    toast.success("Thank you for your feedback!");
    setTimeout(() => {
      setActiveRide(null);
      navigate("/customer/home");
    }, 1500);
  };

  if (!activeRide) {
    return (
      <div
        className="min-h-screen bg-background flex items-center justify-center"
        data-ocid="customer_ride.empty"
      >
        <div className="text-center px-6">
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
            <MapPin className="w-8 h-8 text-muted-foreground" />
          </div>
          <p className="font-semibold text-foreground mb-1">No active ride</p>
          <p className="text-sm text-muted-foreground mb-6">
            Book a ride from the home screen
          </p>
          <Button
            onClick={() => navigate("/customer/home")}
            data-ocid="customer_ride.back_button"
          >
            Book a Ride
          </Button>
        </div>
      </div>
    );
  }

  if (activeRide.status === "Searching") {
    return (
      <div
        className="min-h-screen bg-background flex flex-col"
        data-ocid="customer_ride.page"
      >
        <header className="bg-card border-b border-border px-4 py-3">
          <h1 className="font-display font-bold text-foreground text-base">
            Zarin Drive
          </h1>
        </header>
        <SearchingStep onCancel={handleCancelSearch} />
      </div>
    );
  }

  const isMovingPhase =
    activeRide.status === "Arriving" ||
    activeRide.status === "Started" ||
    activeRide.status === "InProgress";
  const isCompletedOrInProgress = activeRide.status === "InProgress";
  const isFullyCompleted = activeRide.status === "Completed";
  const statusLabel =
    RIDE_STATUS_LABELS[activeRide.status] ?? activeRide.status;

  const baseFare = vehicleCfg?.baseFare ?? 0;
  const distCharge = activeRide.fare - baseFare;

  // Route color: blue when driver coming to pickup, green when going to destination
  const routeColorValue =
    activeRide.status === "Arriving" || activeRide.status === "Accepted"
      ? "blue"
      : "green";

  return (
    <div
      className="min-h-screen bg-background flex flex-col"
      data-ocid="customer_ride.page"
    >
      {/* Header */}
      <header className="bg-card border-b border-border px-4 py-3 flex items-center justify-between">
        <div>
          <Badge
            variant={isFullyCompleted ? "default" : "secondary"}
            className="text-xs"
          >
            {statusLabel}
          </Badge>
          <p className="text-[11px] text-muted-foreground mt-0.5">
            {activeRide.pickup.name} \u2192 {activeRide.dropoff.name}
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="destructive"
            size="sm"
            onClick={() =>
              toast.warning("SOS sent! Emergency services notified.")
            }
            data-ocid="customer_ride.sos_button"
          >
            <AlertCircle className="w-3.5 h-3.5 mr-1" />{" "}
            {t("sosButton", language)}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => toast.info("Trip link copied!")}
            data-ocid="customer_ride.share_button"
          >
            <Share2 className="w-4 h-4" />
          </Button>
        </div>
      </header>

      {/* Progress bar */}
      {!isFullyCompleted && <RideProgress status={activeRide.status} />}

      {/* Live Map */}
      <MapComponent
        pickupLocation={activeRide.pickup.coords}
        dropoffLocation={activeRide.dropoff.coords}
        showRoute
        routeColor={routeColorValue}
        animatedDriverPos={isMovingPhase ? driverPos : null}
        vehicleEmoji={vehicleEmoji}
        height="240px"
        className="mx-3 mt-2 rounded-xl"
      />

      {/* Live ETA + OTP strip */}
      <div className="mx-3 mt-3 flex items-center gap-3 p-3 bg-primary/10 border border-primary/30 rounded-xl">
        <Shield className="w-5 h-5 text-primary shrink-0" />
        <div className="flex-1">
          <p className="text-[11px] text-muted-foreground">
            Ride OTP — share with driver to start
          </p>
          <p className="text-2xl font-black text-primary tracking-[0.3em]">
            {activeRide.otp}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[11px] text-muted-foreground">ETA</p>
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-primary" />
            <p className="text-sm font-bold text-foreground">
              {liveEta || activeRide.eta} min
            </p>
          </div>
        </div>
      </div>

      {/* Driver Card */}
      <div className="mx-3 mt-3 p-4 bg-card border border-border rounded-xl">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center text-2xl shrink-0">
            {vehicleEmoji}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-bold text-foreground">{driver.name}</p>
            <p className="text-sm text-muted-foreground">
              {driver.vehicleModel} ·{" "}
              <span className="font-mono font-medium text-foreground">
                {driver.vehicleNumber}
              </span>
            </p>
            <div className="flex items-center gap-1 mt-0.5">
              <Star className="w-3.5 h-3.5 fill-primary text-primary" />
              <span className="text-xs font-semibold">{driver.rating}</span>
              <span className="text-xs text-muted-foreground">
                ({driver.totalRides} rides)
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => toast.info("Calling driver...")}
              data-ocid="customer_ride.call_driver"
            >
              <Phone className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => toast.info("Chat feature coming soon")}
              data-ocid="customer_ride.chat_driver"
            >
              <MessageCircle className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2 pt-3 border-t border-border">
          <div className="text-center">
            <p className="text-[11px] text-muted-foreground">
              {t("distance", language)}
            </p>
            <p className="text-sm font-bold">{activeRide.distance} km</p>
          </div>
          <div className="text-center">
            <p className="text-[11px] text-muted-foreground">
              {t("eta", language)}
            </p>
            <p className="text-sm font-bold">{liveEta || activeRide.eta} min</p>
          </div>
          <div className="text-center">
            <p className="text-[11px] text-muted-foreground">
              {t("estimatedFare", language)}
            </p>
            <p className="text-sm font-bold text-primary">
              Rs. {activeRide.fare}
            </p>
          </div>
        </div>

        {/* Route progress bar during movement */}
        {isMovingPhase && (
          <div className="mt-3 pt-2 border-t border-border">
            <div className="flex justify-between text-[10px] text-muted-foreground mb-1">
              <span>
                {activeRide.status === "Arriving"
                  ? activeRide.pickup.name
                  : activeRide.dropoff.name}
              </span>
              <span>{Math.round(routeProgress * 100)}%</span>
            </div>
            <div className="h-1.5 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-1000"
                style={{ width: `${routeProgress * 100}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* InProgress — Fare + Payment + End Ride */}
      {isCompletedOrInProgress && (
        <div className="mx-3 mt-3 space-y-3 animate-fade-in">
          <div className="p-4 bg-card border border-border rounded-xl">
            <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wide mb-3">
              {t("fareBreakdown", language)}
            </p>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  {t("baseFare", language)}
                </span>
                <span className="font-medium">Rs. {baseFare}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  {t("distanceCharge", language)} ({activeRide.distance} km)
                </span>
                <span className="font-medium">
                  Rs. {Math.max(0, distCharge)}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold pt-2 border-t border-border">
                <span>{t("totalFare", language)}</span>
                <span className="text-primary">Rs. {activeRide.fare}</span>
              </div>
            </div>
          </div>

          <div>
            <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wide mb-2">
              {t("paymentMethod", language)}
            </p>
            <div className="grid grid-cols-4 gap-2">
              {PAYMENT_METHODS.map((pm) => (
                <button
                  key={pm.id}
                  type="button"
                  onClick={() => setPayment(pm.id)}
                  className={`p-2.5 rounded-xl border-2 text-center transition-all ${
                    payment === pm.id
                      ? "border-primary bg-primary/10"
                      : "border-border bg-muted/20 hover:border-primary/30"
                  }`}
                  data-ocid={`customer_ride.payment.${pm.id.toLowerCase()}`}
                >
                  <div className="text-xl">{pm.icon}</div>
                  <div className="text-[11px] mt-0.5 text-foreground font-medium">
                    {pm.label}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <Button
            className="w-full h-12 font-bold shadow-gold"
            onClick={handleCompleteRide}
            data-ocid="customer_ride.complete_button"
          >
            {t("endRide", language)} · Rs. {activeRide.fare}
          </Button>
        </div>
      )}

      {/* Non-complete action area */}
      {!isCompletedOrInProgress && !isFullyCompleted && (
        <div className="mx-3 mt-3 mb-4">
          <Button
            variant="outline"
            className="w-full border-dashed border-border text-muted-foreground"
            onClick={() => updateRideStatus("InProgress")}
            data-ocid="customer_ride.simulate_button"
          >
            Simulate Ride Progress →
          </Button>
        </div>
      )}

      <div className="h-6" />

      {/* Rating Sheet */}
      {isFullyCompleted && !ratingSubmitted && (
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-end z-50"
          data-ocid="customer_ride.rating_dialog"
        >
          <div className="w-full bg-card border-t border-border rounded-t-2xl p-6 animate-slide-up">
            <div className="flex flex-col items-center mb-5">
              <div className="w-14 h-14 rounded-full bg-green-500/10 border-2 border-green-500/30 flex items-center justify-center mb-3">
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
              <h3 className="text-xl font-bold text-foreground">
                {t("rideCompleted", language)}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                You paid{" "}
                <span className="font-bold text-primary">
                  Rs. {activeRide.fare}
                </span>{" "}
                via {payment}
              </p>
            </div>

            <p className="text-sm text-center font-medium text-foreground mb-3">
              {t("ratYourRide", language)}
            </p>

            <div
              className="flex justify-center gap-3 mb-4"
              data-ocid="customer_ride.rating_stars"
            >
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="transition-transform hover:scale-110"
                  data-ocid={`customer_ride.star.${star}`}
                >
                  <Star
                    className={`w-10 h-10 transition-colors ${
                      star <= rating
                        ? "fill-primary text-primary"
                        : "text-muted-foreground/40"
                    }`}
                  />
                </button>
              ))}
            </div>

            {rating > 0 && (
              <div className="flex flex-wrap gap-2 justify-center mb-3 animate-fade-in">
                {(rating >= 4
                  ? ["Great driver!", "On time", "Clean vehicle", "Friendly"]
                  : ["Late arrival", "Route issue", "Vehicle condition"]
                ).map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() =>
                      setFeedback((f) =>
                        f.includes(tag)
                          ? f.replace(tag, "").trim()
                          : `${f} ${tag}`.trim(),
                      )
                    }
                    className={`px-3 py-1 rounded-full text-xs border transition-colors ${
                      feedback.includes(tag)
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border bg-muted/20 text-muted-foreground"
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            )}

            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Share your experience (optional)..."
              className="w-full h-16 px-3 py-2 bg-background border border-border rounded-xl text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/40"
              data-ocid="customer_ride.feedback_textarea"
            />

            <div className="flex gap-2 mt-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => {
                  setRatingSubmitted(true);
                  setActiveRide(null);
                  navigate("/customer/home");
                }}
                data-ocid="customer_ride.skip_rating"
              >
                Skip
              </Button>
              <Button
                className="flex-1 font-bold"
                onClick={handleRatingSubmit}
                disabled={rating === 0}
                data-ocid="customer_ride.submit_rating"
              >
                {t("submitRating", language)}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
