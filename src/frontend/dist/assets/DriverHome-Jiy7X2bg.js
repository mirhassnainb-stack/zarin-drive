import { u as useNavigate, a as useAppStore, r as reactExports, b as ue, j as jsxRuntimeExports } from "./index-Dr4EORmf.js";
import { B as Badge } from "./badge-4I9EQ4oY.js";
import { M as MapComponent } from "./MapComponent-M2nE0wJk.js";
import { c as createLucideIcon, t } from "./translations-DHB6j-_C.js";
import { u as updateDriverStatus } from "./api-DbWRpQvw.js";
import { G as GWADAR_LOCATIONS, i as MOCK_CUSTOMERS } from "./mockData-CdDI5pk5.js";
import { U as User } from "./user-s62PjtkO.js";
import { W as Wallet } from "./wallet-DFmxsiMN.js";
import { S as Star } from "./star-Cgfb6IQa.js";
import { Z as Zap } from "./zap-DOguwqS3.js";
import { T as TrendingUp } from "./trending-up-TbvSzdcx.js";
import { N as Navigation } from "./navigation-CwJpnIAI.js";
import { C as Clock } from "./clock-B4E3VI7M.js";
import { M as MapPin } from "./map-pin-Cn8I6e22.js";
import { X } from "./x-QCdM2dSA.js";
import { C as CircleCheckBig } from "./circle-check-big-C7yQ3S4F.js";
import "./LoadingSkeleton-BRIhp5Fb.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 2v10", key: "mnfbl" }],
  ["path", { d: "M18.4 6.6a9 9 0 1 1-12.77.04", key: "obofu9" }]
];
const Power = createLucideIcon("power", __iconNode);
const VEHICLE_ICONS = {
  Bike: "🏍️",
  Rickshaw: "🛺",
  Car: "🚗",
  PremiumCar: "🚙"
};
const RANK_CONFIG = {
  Gold: {
    color: "text-yellow-600",
    bg: "bg-yellow-500/10",
    border: "border-yellow-500/30",
    label: "Gold"
  },
  Diamond: {
    color: "text-cyan-500",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/30",
    label: "Diamond"
  },
  Platinum: {
    color: "text-violet-500",
    bg: "bg-violet-500/10",
    border: "border-violet-500/30",
    label: "Platinum"
  }
};
function generateRideRequest() {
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
      coords: pickup.coords
    },
    dropoff: {
      name: dropoff.name,
      address: `${dropoff.name}, Gwadar`,
      coords: dropoff.coords
    },
    vehicleType: "Car",
    estimatedFare: fare,
    distance: dist,
    expiresAt: Date.now() + 3e4
  };
}
function DriverHome() {
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const driver = useAppStore((s) => s.currentDriver);
  const setCurrentDriver = useAppStore((s) => s.setCurrentDriver);
  const setActiveRide = useAppStore((s) => s.setActiveRide);
  const updateDriverEarnings = useAppStore((s) => s.updateDriverEarnings);
  const [isOnline, setIsOnline] = reactExports.useState(driver.status === "Online");
  const [pendingRequest, setPendingRequest] = reactExports.useState(
    null
  );
  const [countdown, setCountdown] = reactExports.useState(30);
  const [rideStep, setRideStep] = reactExports.useState("idle");
  const [otpInput, setOtpInput] = reactExports.useState("");
  const [activeReqRef, setActiveReqRef] = reactExports.useState(null);
  const [activeTab, setActiveTab] = reactExports.useState(
    "home"
  );
  const requestTimerRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!isOnline || rideStep !== "idle" || pendingRequest) return;
    requestTimerRef.current = setTimeout(() => {
      setPendingRequest(generateRideRequest());
      setCountdown(30);
    }, 4e3);
    return () => {
      if (requestTimerRef.current) clearTimeout(requestTimerRef.current);
    };
  }, [isOnline, rideStep, pendingRequest]);
  reactExports.useEffect(() => {
    if (!pendingRequest) return;
    const interval = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) {
          setPendingRequest(null);
          return 30;
        }
        return c - 1;
      });
    }, 1e3);
    return () => clearInterval(interval);
  }, [pendingRequest]);
  const handleToggleOnline = reactExports.useCallback(async () => {
    const newStatus = isOnline ? "Offline" : "Online";
    await updateDriverStatus(driver.id, newStatus);
    setIsOnline(!isOnline);
    setCurrentDriver({ ...driver, status: newStatus });
    if (!isOnline) {
      ue.success("You're now Online! Incoming requests will appear.");
    } else {
      setPendingRequest(null);
      ue.info("You're now Offline.");
    }
  }, [isOnline, driver, setCurrentDriver]);
  const handleAccept = reactExports.useCallback(() => {
    if (!pendingRequest) return;
    setActiveReqRef(pendingRequest);
    setPendingRequest(null);
    setRideStep("accepted");
    ue.success(t("driverFound", language));
  }, [pendingRequest, language]);
  const handleReject = reactExports.useCallback(() => {
    setPendingRequest(null);
    setRideStep("idle");
    ue.info("Ride request rejected.");
  }, []);
  const handleArrived = () => {
    setRideStep("otpPrompt");
    ue.success("Arrived at pickup location.");
  };
  const handleStartRide = () => {
    if (otpInput.length !== 4) return ue.error("Enter valid 4-digit OTP");
    setRideStep("inRide");
    ue.success(t("rideStarted", language));
  };
  const handleEndRide = () => {
    if (!activeReqRef) return;
    const earnings = Math.round(activeReqRef.estimatedFare * 0.8);
    updateDriverEarnings(earnings);
    setCurrentDriver({
      ...driver,
      todayEarnings: driver.todayEarnings + earnings
    });
    setActiveRide(null);
    setRideStep("idle");
    setActiveReqRef(null);
    setOtpInput("");
    ue.success(`✅ Ride completed! Earned Rs. ${earnings}`);
  };
  const isPaused = driver.walletBalance >= driver.rankLimit;
  const rankCfg = RANK_CONFIG[driver.rank] ?? RANK_CONFIG.Gold;
  const progressPct = Math.min(
    driver.walletBalance / driver.rankLimit * 100,
    100
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen bg-background flex flex-col",
      "data-ocid": "driver_home.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "bg-card border-b border-border px-4 py-3 flex items-center justify-between shadow-subtle", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => navigate("/driver/profile"),
                "data-ocid": "driver_home.profile_link",
                "aria-label": "Profile",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full gradient-gold flex items-center justify-center shadow-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-5 h-5 text-black" }) })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground text-sm", children: driver.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `px-1.5 py-0.5 rounded text-xs font-bold ${rankCfg.bg} ${rankCfg.color} border ${rankCfg.border}`,
                    children: driver.rank
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mt-0.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `w-2 h-2 rounded-full ${isOnline ? "bg-green-500 shadow-[0_0_6px_rgba(34,197,94,0.6)]" : "bg-muted-foreground"}`
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `text-xs font-medium ${isOnline ? "text-green-500" : "text-muted-foreground"}`,
                    children: isOnline ? t("online", language) : t("offline", language)
                  }
                )
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-3.5 h-3.5 text-primary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-black text-primary", children: [
                  "Rs. ",
                  driver.walletBalance.toLocaleString()
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Star,
                  {
                    className: "w-3 h-3 text-muted-foreground",
                    fill: "currentColor"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: driver.rating })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-8 bg-border" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 bg-muted/30 rounded-lg p-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-3.5 h-3.5 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold text-foreground", children: "Zarin Pro" })
            ] })
          ] })
        ] }),
        isPaused && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "mx-4 mt-3 p-3 bg-destructive/10 border border-destructive/30 rounded-xl animate-fade-in",
            "data-ocid": "driver_home.paused_warning",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold text-destructive", children: [
                "⚠ ",
                t("accountPaused", language)
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                "Wallet limit Rs. ",
                driver.rankLimit.toLocaleString(),
                " reached. Please withdraw funds."
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-4 mt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: `w-full h-14 rounded-2xl font-black text-base flex items-center justify-center gap-3 transition-all duration-300 shadow-elevated ${isOnline ? "bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700" : "bg-muted/50 border border-border text-muted-foreground hover:bg-muted"} ${isPaused ? "opacity-50 cursor-not-allowed" : ""}`,
            onClick: handleToggleOnline,
            disabled: isPaused,
            "data-ocid": "driver_home.online_toggle",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Power, { className: "w-5 h-5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: isOnline ? "TAP TO GO OFFLINE" : "TAP TO GO ONLINE" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `w-3 h-3 rounded-full ${isOnline ? "bg-white/70 animate-pulse" : "bg-muted-foreground/50"}`
                }
              )
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          MapComponent,
          {
            userLocation: driver.coords,
            height: "220px",
            className: "mx-4 mt-3 rounded-2xl overflow-hidden border border-border"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-4 mt-3 grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-4 h-4 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium", children: t("todayEarnings", language) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xl font-black text-primary", children: [
              "Rs. ",
              driver.todayEarnings.toLocaleString()
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "After 20% commission" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "bg-card border border-border rounded-xl p-3 text-left hover:border-primary/40 transition-colors",
              onClick: () => {
                setActiveTab("earnings");
                navigate("/driver/earnings");
              },
              "data-ocid": "driver_home.earnings_link",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-4 h-4 text-muted-foreground" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium", children: t("weeklyEarnings", language) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xl font-black text-foreground", children: [
                  "Rs. ",
                  driver.weeklyEarnings.toLocaleString()
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "View breakdown →" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-4 mt-3 bg-card border border-border rounded-xl p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: `px-2 py-0.5 rounded-md text-xs font-black ${rankCfg.bg} ${rankCfg.color} border ${rankCfg.border}`,
                  children: [
                    driver.rank,
                    " Rank"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                "Wallet Limit: Rs. ",
                driver.rankLimit.toLocaleString()
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-bold text-foreground", children: [
              progressPct.toFixed(0),
              "%"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-2 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `h-full rounded-full transition-all duration-500 ${progressPct >= 80 ? "bg-destructive" : "bg-primary"}`,
              style: { width: `${progressPct}%` }
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [
            "Rs. ",
            driver.walletBalance.toLocaleString(),
            " of Rs.",
            " ",
            driver.rankLimit.toLocaleString(),
            " used"
          ] })
        ] }),
        rideStep === "idle" && isOnline && !pendingRequest && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex-1 flex items-center justify-center mx-4 mt-4 mb-4",
            "data-ocid": "driver_home.waiting_state",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-green-500/10 border-2 border-green-500/30 flex items-center justify-center mx-auto mb-3 animate-pulse", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Navigation, { className: "w-8 h-8 text-green-500" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-semibold", children: "Waiting for ride requests..." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "You'll be notified instantly" })
            ] })
          }
        ),
        !isOnline && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex-1 flex items-center justify-center mx-4 mt-4 mb-4",
            "data-ocid": "driver_home.offline_state",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted/50 border border-border flex items-center justify-center mx-auto mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-8 h-8 text-muted-foreground" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-semibold", children: "You're Offline" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Tap the button above to start accepting rides" })
            ] })
          }
        ),
        (rideStep === "accepted" || rideStep === "otpPrompt" || rideStep === "inRide") && activeReqRef && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-4 mt-3 mb-2 bg-card border border-primary/30 rounded-2xl p-4 space-y-3 shadow-card animate-fade-in", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `w-2 h-2 rounded-full ${rideStep === "inRide" ? "bg-green-500 animate-pulse" : "bg-primary"}`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold text-primary uppercase tracking-wider", children: rideStep === "accepted" ? "Navigate to Pickup" : rideStep === "otpPrompt" ? "Verify OTP" : "Ride In Progress" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full gradient-gold flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-5 h-5 text-black" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground text-sm", children: activeReqRef.customerName }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground truncate", children: [
                activeReqRef.pickup.name,
                " → ",
                activeReqRef.dropoff.name
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right flex-shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-base font-black text-primary", children: [
                "Rs. ",
                Math.round(activeReqRef.estimatedFare * 0.8)
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "your share" })
            ] })
          ] }),
          rideStep === "accepted" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "w-full h-12 rounded-xl font-bold text-black btn-gold",
              onClick: handleArrived,
              "data-ocid": "driver_home.arrived_button",
              children: [
                t("arrivedAtPickup", language),
                " ✓"
              ]
            }
          ),
          rideStep === "otpPrompt" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("enterOtpToStart", language) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  value: otpInput,
                  onChange: (e) => setOtpInput(e.target.value),
                  maxLength: 4,
                  placeholder: "0000",
                  className: "flex-1 px-3 py-2 bg-background border border-border rounded-xl text-center text-2xl font-black tracking-[0.5em] focus:outline-none focus:ring-2 focus:ring-primary/40 font-mono",
                  "data-ocid": "driver_home.otp_input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: "h-11 px-6 rounded-xl font-bold text-black btn-gold",
                  onClick: handleStartRide,
                  "data-ocid": "driver_home.start_ride_button",
                  children: t("startRide", language)
                }
              )
            ] })
          ] }),
          rideStep === "inRide" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "w-full h-12 rounded-xl font-bold bg-destructive hover:bg-destructive/90 text-destructive-foreground transition-colors",
              onClick: handleEndRide,
              "data-ocid": "driver_home.end_ride_button",
              children: [
                t("endRide", language),
                " · Rs.",
                " ",
                Math.round(activeReqRef.estimatedFare * 0.8)
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-auto bg-card border-t border-border px-2 py-3 grid grid-cols-3", children: [
          {
            key: "home",
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Navigation, { className: "w-5 h-5" }),
            label: t("home", language),
            path: void 0
          },
          {
            key: "earnings",
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-5 h-5" }),
            label: "Earnings",
            path: "/driver/earnings"
          },
          {
            key: "profile",
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-5 h-5" }),
            label: t("profile", language),
            path: "/driver/profile"
          }
        ].map(({ key, icon, label, path }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: `flex flex-col items-center gap-1 py-1 rounded-xl transition-colors ${activeTab === key ? "text-primary" : "text-muted-foreground hover:text-foreground"}`,
            onClick: () => {
              setActiveTab(key);
              if (path) navigate(path);
            },
            "data-ocid": `driver_home.nav_${key}`,
            children: [
              icon,
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium", children: label }),
              activeTab === key && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1 h-1 rounded-full bg-primary" })
            ]
          },
          key
        )) }),
        pendingRequest && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "fixed inset-0 bg-background/80 backdrop-blur-sm flex items-end z-50",
            "data-ocid": "driver_home.ride_request_dialog",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full bg-card border-t-2 border-primary/50 rounded-t-3xl p-5 animate-slide-up shadow-elevated", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-1.5 bg-muted rounded-full overflow-hidden mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "h-full bg-primary rounded-full transition-all duration-1000",
                  style: { width: `${countdown / 30 * 100}%` }
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-black text-foreground text-lg", children: "New Ride Request" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Respond before timer expires" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `w-12 h-12 rounded-full flex items-center justify-center font-black text-xl border-2 ${countdown <= 10 ? "border-destructive text-destructive bg-destructive/10" : "border-primary text-primary bg-primary/10"}`,
                    children: countdown
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: VEHICLE_ICONS[pendingRequest.vehicleType] ?? "🚗" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-xs font-medium", children: pendingRequest.vehicleType })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 mb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 p-3 bg-muted/30 rounded-xl", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-3 h-3 rounded-full bg-green-500 mt-0.5 flex-shrink-0 shadow-[0_0_6px_rgba(34,197,94,0.5)]" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("pickupLocation", language) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground truncate", children: pendingRequest.pickup.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: pendingRequest.pickup.address })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 p-3 bg-muted/30 rounded-xl", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-3 h-3 rounded-full bg-destructive mt-0.5 flex-shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("dropLocation", language) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground truncate", children: pendingRequest.dropoff.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: pendingRequest.dropoff.address })
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 p-3 rounded-xl bg-primary/5 border border-primary/20 mb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-5 h-5 text-primary flex-shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Distance" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-bold text-foreground", children: [
                    pendingRequest.distance,
                    " km"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("estimatedFare", language) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-2xl font-black text-primary", children: [
                    "Rs. ",
                    pendingRequest.estimatedFare
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-center text-muted-foreground mb-3", children: [
                "Your earnings:",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold text-primary", children: [
                  "Rs. ",
                  Math.round(pendingRequest.estimatedFare * 0.8)
                ] }),
                " ",
                "after 20% platform fee"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "h-14 rounded-xl font-bold text-destructive bg-destructive/10 border border-destructive/30 hover:bg-destructive/20 transition-colors flex items-center justify-center gap-2",
                    onClick: handleReject,
                    "data-ocid": "driver_home.reject_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5" }),
                      " ",
                      t("reject", language)
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "h-14 rounded-xl font-bold text-black btn-gold flex items-center justify-center gap-2",
                    onClick: handleAccept,
                    "data-ocid": "driver_home.accept_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-5 h-5" }),
                      " ",
                      t("accept", language)
                    ]
                  }
                )
              ] })
            ] })
          }
        )
      ]
    }
  );
}
export {
  DriverHome as default
};
