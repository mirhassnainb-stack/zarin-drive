import { u as useNavigate, a as useAppStore, r as reactExports, b as ue, j as jsxRuntimeExports } from "./index-Dr4EORmf.js";
import { B as Badge } from "./badge-4I9EQ4oY.js";
import { B as Button } from "./button-CFqrBJtt.js";
import { M as MapComponent } from "./MapComponent-M2nE0wJk.js";
import { t } from "./translations-DHB6j-_C.js";
import { G as GWADAR_LOCATIONS } from "./mockData-CdDI5pk5.js";
import { A as ArrowLeft } from "./arrow-left-DqQelq-Q.js";
import { C as CircleCheckBig } from "./circle-check-big-C7yQ3S4F.js";
import { U as User } from "./user-s62PjtkO.js";
import { C as Clock } from "./clock-B4E3VI7M.js";
import { M as MapPin } from "./map-pin-Cn8I6e22.js";
import { N as Navigation } from "./navigation-CwJpnIAI.js";
import { T as TrendingUp } from "./trending-up-TbvSzdcx.js";
import { S as Star } from "./star-Cgfb6IQa.js";
import "./LoadingSkeleton-BRIhp5Fb.js";
const MOCK_OTP = "4829";
function generateMockRequest(_driverCoords) {
  const pickup = GWADAR_LOCATIONS[2];
  const dropoff = GWADAR_LOCATIONS[10];
  return {
    id: `req_${Date.now()}`,
    customerId: "cust_01",
    customerName: "Tariq Hussain",
    pickup: {
      name: pickup.name,
      address: `${pickup.name}, Gwadar`,
      coords: pickup.coords
    },
    dropoff: {
      name: dropoff.name,
      address: `${dropoff.name}, Gwadar`,
      coords: dropoff.coords
    },
    vehicleType: "Car",
    estimatedFare: 890,
    distance: 12.6,
    expiresAt: Date.now() + 3e4
  };
}
function DriverRideFlow() {
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const driver = useAppStore((s) => s.currentDriver);
  const updateDriverEarnings = useAppStore((s) => s.updateDriverEarnings);
  const setCurrentDriver = useAppStore((s) => s.setCurrentDriver);
  const [step, setStep] = reactExports.useState("navigating");
  const [otpInput, setOtpInput] = reactExports.useState("");
  const [otpError, setOtpError] = reactExports.useState("");
  const [otpVerified, setOtpVerified] = reactExports.useState(false);
  const [eta, setEta] = reactExports.useState(8);
  const [distRemaining, setDistRemaining] = reactExports.useState(12.6);
  const [rideRequest] = reactExports.useState(
    () => generateMockRequest(driver.coords)
  );
  const fare = rideRequest.estimatedFare;
  const commission = Math.round(fare * 0.2);
  const netEarnings = fare - commission;
  reactExports.useEffect(() => {
    if (step !== "navigating" && step !== "inRide") return;
    if (eta <= 0) return;
    const interval = setInterval(() => {
      setEta((e) => Math.max(0, e - 1));
      if (step === "inRide") {
        setDistRemaining((d) => Math.max(0, Math.round((d - 0.2) * 10) / 10));
      }
    }, 3e3);
    return () => clearInterval(interval);
  }, [step, eta]);
  const handleArrived = reactExports.useCallback(() => {
    setStep("arrived");
    setEta(0);
    ue.success("You've arrived at the pickup point!");
  }, []);
  const handleVerifyOtp = reactExports.useCallback(() => {
    if (otpInput !== MOCK_OTP) {
      setOtpError(
        "Incorrect OTP. Please ask the customer for the correct code."
      );
      return;
    }
    setOtpError("");
    setOtpVerified(true);
    ue.success("OTP verified!");
  }, [otpInput]);
  const handleStartRide = reactExports.useCallback(() => {
    if (!otpVerified) return;
    setStep("inRide");
    setEta(18);
    setDistRemaining(12.6);
    ue.success(t("rideStarted", language));
  }, [otpVerified, language]);
  const handleEndRide = reactExports.useCallback(() => {
    updateDriverEarnings(netEarnings);
    setCurrentDriver({
      ...driver,
      todayEarnings: driver.todayEarnings + netEarnings
    });
    setStep("completed");
    ue.success("Ride completed! 🎉");
  }, [driver, netEarnings, updateDriverEarnings, setCurrentDriver]);
  const STEP_LABELS = {
    navigating: "Navigating to Customer",
    arrived: "Arrived · Enter OTP",
    inRide: "Ride in Progress",
    completed: "Ride Completed"
  };
  const STEP_INDEX = {
    navigating: 0,
    arrived: 1,
    inRide: 2,
    completed: 3
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen bg-background flex flex-col",
      "data-ocid": "driver_ride_flow.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "bg-card border-b border-border px-4 py-3 flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              onClick: () => navigate("/driver/home"),
              "data-ocid": "driver_ride_flow.back",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-5 h-5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-foreground text-sm", children: STEP_LABELS[step] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              rideRequest.customerName,
              " · ",
              rideRequest.distance,
              " km"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Badge,
            {
              variant: "outline",
              className: "border-primary/40 text-primary text-xs",
              children: [
                "Rs. ",
                fare
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1", children: ["navigating", "arrived", "inRide", "completed"].map(
          (s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center flex-1 last:flex-none", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${STEP_INDEX[step] > i ? "bg-primary text-primary-foreground" : STEP_INDEX[step] === i ? "bg-primary/20 border-2 border-primary text-primary" : "bg-muted text-muted-foreground"}`,
                children: STEP_INDEX[step] > i ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-4 h-4" }) : i + 1
              }
            ),
            i < 3 && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `flex-1 h-0.5 mx-1 rounded ${STEP_INDEX[step] > i ? "bg-primary" : "bg-muted"}`
              }
            )
          ] }, s)
        ) }) }),
        step !== "completed" && /* @__PURE__ */ jsxRuntimeExports.jsx(
          MapComponent,
          {
            userLocation: driver.coords,
            pickupLocation: rideRequest.pickup.coords,
            dropoffLocation: step === "inRide" ? rideRequest.dropoff.coords : null,
            showRoute: step === "inRide",
            height: "280px",
            className: "mx-4 mt-3 rounded-xl"
          }
        ),
        step === "navigating" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col px-4 mt-3 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-5 h-5 text-muted-foreground" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground text-sm", children: rideRequest.customerName }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Customer" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto text-right", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-black text-primary", children: [
                  "Rs. ",
                  netEarnings
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "your cut" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2 p-2.5 bg-green-500/10 rounded-lg", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 rounded-full bg-green-500 mt-1 shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("pickupLocation", language) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: rideRequest.pickup.name })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2 p-2.5 bg-destructive/5 rounded-lg", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 rounded-full bg-destructive mt-1 shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("dropLocation", language) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: rideRequest.dropoff.name })
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 bg-card border border-border rounded-xl p-3 flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("eta", language) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-lg font-black text-foreground", children: [
                  eta,
                  " min"
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 bg-card border border-border rounded-xl p-3 flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("distance", language) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-lg font-black text-foreground", children: [
                  rideRequest.distance,
                  " km"
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              className: "w-full h-14 text-base font-bold",
              onClick: handleArrived,
              "data-ocid": "driver_ride_flow.arrived_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Navigation, { className: "w-5 h-5 mr-2" }),
                t("arrivedAtPickup", language)
              ]
            }
          )
        ] }),
        step === "arrived" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col px-4 mt-3 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-green-500/10 border border-green-500/30 rounded-xl p-4 flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-8 h-8 text-green-500 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground", children: "Arrived at Pickup" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: rideRequest.pickup.address })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-4 space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: t("enterOtpToStart", language) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground -mt-2", children: [
              "Demo OTP:",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-primary", children: MOCK_OTP })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "text",
                inputMode: "numeric",
                maxLength: 4,
                value: otpInput,
                onChange: (e) => {
                  setOtpInput(e.target.value.replace(/\D/g, ""));
                  setOtpError("");
                },
                placeholder: "_ _ _ _",
                className: "w-full px-4 py-4 bg-background border border-border rounded-xl text-center text-3xl font-black tracking-[0.5em] focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow",
                "data-ocid": "driver_ride_flow.otp_input"
              }
            ),
            otpError && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-xs text-destructive",
                "data-ocid": "driver_ride_flow.otp_error",
                children: otpError
              }
            ),
            otpVerified ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-green-500 text-sm font-medium", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-4 h-4" }),
              " OTP Verified!"
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                className: "w-full border-primary/40 text-primary hover:bg-primary/10",
                onClick: handleVerifyOtp,
                disabled: otpInput.length !== 4,
                "data-ocid": "driver_ride_flow.verify_otp_button",
                children: "Verify OTP"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              className: "w-full h-14 text-base font-bold",
              disabled: !otpVerified,
              onClick: handleStartRide,
              "data-ocid": "driver_ride_flow.start_ride_button",
              children: t("startRide", language)
            }
          )
        ] }),
        step === "inRide" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col px-4 mt-3 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-2", children: "En route to" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 rounded-full bg-destructive" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-foreground", children: rideRequest.dropoff.name })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 bg-card border border-border rounded-xl p-3 flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("eta", language) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xl font-black text-foreground", children: [
                  eta,
                  " min"
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 bg-card border border-border rounded-xl p-3 flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Remaining" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xl font-black text-foreground", children: [
                  distRemaining,
                  " km"
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 mt-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 bg-primary/10 border border-primary/30 rounded-xl p-3 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Fare" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-lg font-black text-primary", children: [
                "Rs. ",
                fare
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 bg-muted/30 border border-border rounded-xl p-3 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Your Earnings" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-lg font-black text-green-500", children: [
                "Rs. ",
                netEarnings
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "destructive",
              className: "w-full h-14 text-base font-bold mt-1",
              onClick: handleEndRide,
              "data-ocid": "driver_ride_flow.end_ride_button",
              children: t("endRide", language)
            }
          )
        ] }),
        step === "completed" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col items-center justify-center px-4 py-8 gap-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-green-500/15 border-4 border-green-500/40 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-10 h-10 text-green-500" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-black text-foreground", children: t("rideCompleted", language) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-1", children: [
              rideRequest.pickup.name,
              " → ",
              rideRequest.dropoff.name
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "w-full bg-card border border-border rounded-2xl p-5 space-y-3",
              "data-ocid": "driver_ride_flow.earnings_card",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-foreground flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-4 h-4" }),
                  " Earnings Summary"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center py-2 border-b border-border", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "Ride Fare" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-bold text-foreground", children: [
                      "Rs. ",
                      fare.toLocaleString()
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center py-2 border-b border-border", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: t("commission", language) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-bold text-destructive", children: [
                      "− Rs. ",
                      commission.toLocaleString()
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center pt-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base font-bold text-foreground", children: t("netEarnings", language) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-2xl font-black text-primary", children: [
                      "Rs. ",
                      netEarnings.toLocaleString()
                    ] })
                  ] })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
            ["s1", "s2", "s3", "s4", "s5"].map((key) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-6 h-6 fill-primary text-primary" }, key)),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2 text-sm font-bold text-foreground", children: "5.0" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              className: "w-full h-12 font-bold text-base",
              onClick: () => navigate("/driver/home"),
              "data-ocid": "driver_ride_flow.back_home_button",
              children: "Back to Home"
            }
          )
        ] })
      ]
    }
  );
}
export {
  DriverRideFlow as default
};
