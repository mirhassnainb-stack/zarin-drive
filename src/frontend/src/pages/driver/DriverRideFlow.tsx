import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  CheckCircle,
  Clock,
  MapPin,
  Navigation,
  Star,
  TrendingUp,
  User,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { MapComponent } from "../../components/shared/MapComponent";
import { t } from "../../i18n/translations";
import { GWADAR_LOCATIONS } from "../../lib/mockData";
import { useAppStore } from "../../stores/appStore";
import type { LatLng, RideRequest } from "../../types";

type RideStep = "navigating" | "arrived" | "inRide" | "completed";

const MOCK_OTP = "4829";

function generateMockRequest(_driverCoords: LatLng): RideRequest {
  const pickup = GWADAR_LOCATIONS[2]; // Airport
  const dropoff = GWADAR_LOCATIONS[10]; // PC Hotel
  return {
    id: `req_${Date.now()}`,
    customerId: "cust_01",
    customerName: "Tariq Hussain",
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
    estimatedFare: 890,
    distance: 12.6,
    expiresAt: Date.now() + 30000,
  };
}

export default function DriverRideFlow() {
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const driver = useAppStore((s) => s.currentDriver)!;
  const updateDriverEarnings = useAppStore((s) => s.updateDriverEarnings);
  const setCurrentDriver = useAppStore((s) => s.setCurrentDriver);

  const [step, setStep] = useState<RideStep>("navigating");
  const [otpInput, setOtpInput] = useState("");
  const [otpError, setOtpError] = useState("");
  const [otpVerified, setOtpVerified] = useState(false);
  const [eta, setEta] = useState(8);
  const [distRemaining, setDistRemaining] = useState(12.6);

  const [rideRequest] = useState<RideRequest>(() =>
    generateMockRequest(driver.coords),
  );

  const fare = rideRequest.estimatedFare;
  const commission = Math.round(fare * 0.2);
  const netEarnings = fare - commission;

  // Simulate ETA countdown during navigation and ride
  useEffect(() => {
    if (step !== "navigating" && step !== "inRide") return;
    if (eta <= 0) return;
    const interval = setInterval(() => {
      setEta((e) => Math.max(0, e - 1));
      if (step === "inRide") {
        setDistRemaining((d) => Math.max(0, Math.round((d - 0.2) * 10) / 10));
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [step, eta]);

  const handleArrived = useCallback(() => {
    setStep("arrived");
    setEta(0);
    toast.success("You've arrived at the pickup point!");
  }, []);

  const handleVerifyOtp = useCallback(() => {
    if (otpInput !== MOCK_OTP) {
      setOtpError(
        "Incorrect OTP. Please ask the customer for the correct code.",
      );
      return;
    }
    setOtpError("");
    setOtpVerified(true);
    toast.success("OTP verified!");
  }, [otpInput]);

  const handleStartRide = useCallback(() => {
    if (!otpVerified) return;
    setStep("inRide");
    setEta(18);
    setDistRemaining(12.6);
    toast.success(t("rideStarted", language));
  }, [otpVerified, language]);

  const handleEndRide = useCallback(() => {
    updateDriverEarnings(netEarnings);
    setCurrentDriver({
      ...driver,
      todayEarnings: driver.todayEarnings + netEarnings,
    });
    setStep("completed");
    toast.success("Ride completed! 🎉");
  }, [driver, netEarnings, updateDriverEarnings, setCurrentDriver]);

  const STEP_LABELS: Record<RideStep, string> = {
    navigating: "Navigating to Customer",
    arrived: "Arrived · Enter OTP",
    inRide: "Ride in Progress",
    completed: "Ride Completed",
  };

  const STEP_INDEX: Record<RideStep, number> = {
    navigating: 0,
    arrived: 1,
    inRide: 2,
    completed: 3,
  };

  return (
    <div
      className="min-h-screen bg-background flex flex-col"
      data-ocid="driver_ride_flow.page"
    >
      {/* Header */}
      <header className="bg-card border-b border-border px-4 py-3 flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate("/driver/home")}
          data-ocid="driver_ride_flow.back"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-foreground text-sm">
            {STEP_LABELS[step]}
          </h1>
          <p className="text-xs text-muted-foreground">
            {rideRequest.customerName} · {rideRequest.distance} km
          </p>
        </div>
        <Badge
          variant="outline"
          className="border-primary/40 text-primary text-xs"
        >
          Rs. {fare}
        </Badge>
      </header>

      {/* Progress Steps */}
      <div className="bg-card border-b border-border px-4 py-3">
        <div className="flex items-center gap-1">
          {(["navigating", "arrived", "inRide", "completed"] as RideStep[]).map(
            (s, i) => (
              <div key={s} className="flex items-center flex-1 last:flex-none">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                    STEP_INDEX[step] > i
                      ? "bg-primary text-primary-foreground"
                      : STEP_INDEX[step] === i
                        ? "bg-primary/20 border-2 border-primary text-primary"
                        : "bg-muted text-muted-foreground"
                  }`}
                >
                  {STEP_INDEX[step] > i ? (
                    <CheckCircle className="w-4 h-4" />
                  ) : (
                    i + 1
                  )}
                </div>
                {i < 3 && (
                  <div
                    className={`flex-1 h-0.5 mx-1 rounded ${
                      STEP_INDEX[step] > i ? "bg-primary" : "bg-muted"
                    }`}
                  />
                )}
              </div>
            ),
          )}
        </div>
      </div>

      {/* Map */}
      {step !== "completed" && (
        <MapComponent
          userLocation={driver.coords}
          pickupLocation={rideRequest.pickup.coords}
          dropoffLocation={
            step === "inRide" ? rideRequest.dropoff.coords : null
          }
          showRoute={step === "inRide"}
          height="280px"
          className="mx-4 mt-3 rounded-xl"
        />
      )}

      {/* ── STEP 1: Navigating to customer ── */}
      {step === "navigating" && (
        <div className="flex-1 flex flex-col px-4 mt-3 gap-3">
          <div className="bg-card border border-border rounded-xl p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                <User className="w-5 h-5 text-muted-foreground" />
              </div>
              <div>
                <p className="font-bold text-foreground text-sm">
                  {rideRequest.customerName}
                </p>
                <p className="text-xs text-muted-foreground">Customer</p>
              </div>
              <div className="ml-auto text-right">
                <p className="text-sm font-black text-primary">
                  Rs. {netEarnings}
                </p>
                <p className="text-xs text-muted-foreground">your cut</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-start gap-2 p-2.5 bg-green-500/10 rounded-lg">
                <div className="w-2 h-2 rounded-full bg-green-500 mt-1 shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">
                    {t("pickupLocation", language)}
                  </p>
                  <p className="text-sm font-medium text-foreground">
                    {rideRequest.pickup.name}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2 p-2.5 bg-destructive/5 rounded-lg">
                <div className="w-2 h-2 rounded-full bg-destructive mt-1 shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">
                    {t("dropLocation", language)}
                  </p>
                  <p className="text-sm font-medium text-foreground">
                    {rideRequest.dropoff.name}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="flex-1 bg-card border border-border rounded-xl p-3 flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">
                  {t("eta", language)}
                </p>
                <p className="text-lg font-black text-foreground">{eta} min</p>
              </div>
            </div>
            <div className="flex-1 bg-card border border-border rounded-xl p-3 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">
                  {t("distance", language)}
                </p>
                <p className="text-lg font-black text-foreground">
                  {rideRequest.distance} km
                </p>
              </div>
            </div>
          </div>

          <Button
            className="w-full h-14 text-base font-bold"
            onClick={handleArrived}
            data-ocid="driver_ride_flow.arrived_button"
          >
            <Navigation className="w-5 h-5 mr-2" />
            {t("arrivedAtPickup", language)}
          </Button>
        </div>
      )}

      {/* ── STEP 2: Arrived — OTP entry ── */}
      {step === "arrived" && (
        <div className="flex-1 flex flex-col px-4 mt-3 gap-3">
          <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-green-500 shrink-0" />
            <div>
              <p className="font-bold text-foreground">Arrived at Pickup</p>
              <p className="text-xs text-muted-foreground">
                {rideRequest.pickup.address}
              </p>
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-4 space-y-4">
            <p className="text-sm font-semibold text-foreground">
              {t("enterOtpToStart", language)}
            </p>
            <p className="text-xs text-muted-foreground -mt-2">
              Demo OTP:{" "}
              <span className="font-bold text-primary">{MOCK_OTP}</span>
            </p>
            <input
              type="text"
              inputMode="numeric"
              maxLength={4}
              value={otpInput}
              onChange={(e) => {
                setOtpInput(e.target.value.replace(/\D/g, ""));
                setOtpError("");
              }}
              placeholder="_ _ _ _"
              className="w-full px-4 py-4 bg-background border border-border rounded-xl text-center text-3xl font-black tracking-[0.5em] focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
              data-ocid="driver_ride_flow.otp_input"
            />
            {otpError && (
              <p
                className="text-xs text-destructive"
                data-ocid="driver_ride_flow.otp_error"
              >
                {otpError}
              </p>
            )}
            {otpVerified ? (
              <div className="flex items-center gap-2 text-green-500 text-sm font-medium">
                <CheckCircle className="w-4 h-4" /> OTP Verified!
              </div>
            ) : (
              <Button
                variant="outline"
                className="w-full border-primary/40 text-primary hover:bg-primary/10"
                onClick={handleVerifyOtp}
                disabled={otpInput.length !== 4}
                data-ocid="driver_ride_flow.verify_otp_button"
              >
                Verify OTP
              </Button>
            )}
          </div>

          <Button
            className="w-full h-14 text-base font-bold"
            disabled={!otpVerified}
            onClick={handleStartRide}
            data-ocid="driver_ride_flow.start_ride_button"
          >
            {t("startRide", language)}
          </Button>
        </div>
      )}

      {/* ── STEP 3: Ride in progress ── */}
      {step === "inRide" && (
        <div className="flex-1 flex flex-col px-4 mt-3 gap-3">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="text-xs text-muted-foreground mb-2">En route to</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-destructive" />
              <p className="text-sm font-bold text-foreground">
                {rideRequest.dropoff.name}
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="flex-1 bg-card border border-border rounded-xl p-3 flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">
                  {t("eta", language)}
                </p>
                <p className="text-xl font-black text-foreground">{eta} min</p>
              </div>
            </div>
            <div className="flex-1 bg-card border border-border rounded-xl p-3 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Remaining</p>
                <p className="text-xl font-black text-foreground">
                  {distRemaining} km
                </p>
              </div>
            </div>
          </div>

          <div className="flex gap-3 mt-auto">
            <div className="flex-1 bg-primary/10 border border-primary/30 rounded-xl p-3 text-center">
              <p className="text-xs text-muted-foreground">Fare</p>
              <p className="text-lg font-black text-primary">Rs. {fare}</p>
            </div>
            <div className="flex-1 bg-muted/30 border border-border rounded-xl p-3 text-center">
              <p className="text-xs text-muted-foreground">Your Earnings</p>
              <p className="text-lg font-black text-green-500">
                Rs. {netEarnings}
              </p>
            </div>
          </div>

          <Button
            variant="destructive"
            className="w-full h-14 text-base font-bold mt-1"
            onClick={handleEndRide}
            data-ocid="driver_ride_flow.end_ride_button"
          >
            {t("endRide", language)}
          </Button>
        </div>
      )}

      {/* ── STEP 4: Completed ── */}
      {step === "completed" && (
        <div className="flex-1 flex flex-col items-center justify-center px-4 py-8 gap-5">
          <div className="w-20 h-20 rounded-full bg-green-500/15 border-4 border-green-500/40 flex items-center justify-center">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
          <div className="text-center">
            <h2 className="text-2xl font-black text-foreground">
              {t("rideCompleted", language)}
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              {rideRequest.pickup.name} → {rideRequest.dropoff.name}
            </p>
          </div>

          {/* Earnings Card */}
          <div
            className="w-full bg-card border border-border rounded-2xl p-5 space-y-3"
            data-ocid="driver_ride_flow.earnings_card"
          >
            <p className="text-sm font-semibold text-foreground flex items-center gap-2">
              <TrendingUp className="w-4 h-4" /> Earnings Summary
            </p>
            <div className="space-y-2">
              <div className="flex justify-between items-center py-2 border-b border-border">
                <span className="text-sm text-muted-foreground">Ride Fare</span>
                <span className="text-sm font-bold text-foreground">
                  Rs. {fare.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-border">
                <span className="text-sm text-muted-foreground">
                  {t("commission", language)}
                </span>
                <span className="text-sm font-bold text-destructive">
                  − Rs. {commission.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between items-center pt-1">
                <span className="text-base font-bold text-foreground">
                  {t("netEarnings", language)}
                </span>
                <span className="text-2xl font-black text-primary">
                  Rs. {netEarnings.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* Star Rating */}
          <div className="flex items-center gap-1">
            {["s1", "s2", "s3", "s4", "s5"].map((key) => (
              <Star key={key} className="w-6 h-6 fill-primary text-primary" />
            ))}
            <span className="ml-2 text-sm font-bold text-foreground">5.0</span>
          </div>

          <Button
            className="w-full h-12 font-bold text-base"
            onClick={() => navigate("/driver/home")}
            data-ocid="driver_ride_flow.back_home_button"
          >
            Back to Home
          </Button>
        </div>
      )}
    </div>
  );
}
