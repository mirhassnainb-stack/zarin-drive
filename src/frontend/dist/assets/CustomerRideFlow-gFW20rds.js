import { u as useNavigate, a as useAppStore, r as reactExports, j as jsxRuntimeExports, b as ue } from "./index-Dr4EORmf.js";
import { B as Badge } from "./badge-4I9EQ4oY.js";
import { B as Button } from "./button-CFqrBJtt.js";
import { M as MapComponent } from "./MapComponent-M2nE0wJk.js";
import { c as createLucideIcon, t } from "./translations-DHB6j-_C.js";
import { M as MOCK_DRIVERS, e as VEHICLE_CONFIGS, f as buildFallbackRoute } from "./mockData-CdDI5pk5.js";
import { M as MapPin } from "./map-pin-Cn8I6e22.js";
import { S as Shield } from "./shield-GCQcgy3G.js";
import { C as Clock } from "./clock-B4E3VI7M.js";
import { S as Star } from "./star-Cgfb6IQa.js";
import { P as Phone } from "./phone-CKZp9l9X.js";
import { C as CircleCheckBig } from "./circle-check-big-C7yQ3S4F.js";
import { S as Search } from "./search-xDAJw4dX.js";
import { X } from "./x-QCdM2dSA.js";
import "./LoadingSkeleton-BRIhp5Fb.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
];
const CircleAlert = createLucideIcon("circle-alert", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z", key: "vv11sd" }]
];
const MessageCircle = createLucideIcon("message-circle", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }],
  ["circle", { cx: "6", cy: "12", r: "3", key: "w7nqdw" }],
  ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
  ["line", { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49", key: "47mynk" }],
  ["line", { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49", key: "1n3mei" }]
];
const Share2 = createLucideIcon("share-2", __iconNode);
const PAYMENT_METHODS = [
  { id: "Cash", label: "Cash", icon: "💵" },
  { id: "Wallet", label: "Wallet", icon: "💛" },
  { id: "Easypaisa", label: "Easypaisa", icon: "📱" },
  { id: "JazzCash", label: "JazzCash", icon: "🎵" }
];
const RIDE_STATUS_LABELS = {
  Searching: "Searching for driver...",
  Accepted: "Driver Found!",
  Arriving: "Driver is Arriving",
  Reached: "Driver has Arrived",
  Started: "Ride Started",
  InProgress: "On the Way",
  Completed: "Ride Completed"
};
const VEHICLE_EMOJIS = {
  Bike: "🏍️",
  Rickshaw: "🛺",
  RickshawSingle: "🛺",
  RickshawDouble: "🛺",
  RickshawTriple: "🛺",
  Car: "🚗",
  PremiumCar: "🚙"
};
function interpolatePosition(waypoints, progress) {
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
    lng: a.lng + (b.lng - a.lng) * frac
  };
}
function SearchingStep({ onCancel }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex-1 flex flex-col items-center justify-center px-6 py-12 bg-background",
      "data-ocid": "customer_ride.searching_step",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-40 h-40 flex items-center justify-center mb-8", children: [
          ["ring-1", "ring-2", "ring-3"].map((id, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "absolute rounded-full border-2 border-primary/50",
              style: {
                width: `${(i + 1) * 50}px`,
                height: `${(i + 1) * 50}px`,
                animation: `search-pulse ${1.5 + i * 0.4}s ease-in-out infinite`,
                animationDelay: `${i * 0.3}s`
              }
            },
            id
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-primary flex items-center justify-center shadow-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-6 h-6 text-primary-foreground" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold text-foreground mb-2", children: "Finding your driver" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-8 text-center", children: "Matching you with a nearby driver in Gwadar" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 mb-10", children: ["d1", "d2", "d3"].map((id, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "w-2.5 h-2.5 rounded-full bg-primary",
            style: {
              animation: "bounce-dot 1.4s ease-in-out infinite",
              animationDelay: `${i * 0.16}s`
            }
          },
          id
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            onClick: onCancel,
            className: "w-full max-w-xs",
            "data-ocid": "customer_ride.cancel_search",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4 mr-2" }),
              " Cancel Search"
            ]
          }
        )
      ]
    }
  );
}
function RideProgress({ status }) {
  const steps = [
    "Accepted",
    "Arriving",
    "Reached",
    "Started",
    "InProgress",
    "Completed"
  ];
  const currentIdx = steps.indexOf(status);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1 px-4 py-2", children: steps.map((step, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: `h-1.5 rounded-full transition-all duration-500 ${i <= currentIdx ? "bg-primary" : "bg-muted"}`
    }
  ) }, step)) });
}
function CustomerRideFlow() {
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const activeRide = useAppStore((s) => s.activeRide);
  const updateRideStatus = useAppStore((s) => s.updateRideStatus);
  const setActiveRide = useAppStore((s) => s.setActiveRide);
  const updateCustomerBalance = useAppStore((s) => s.updateCustomerBalance);
  const [payment, setPayment] = reactExports.useState("Cash");
  const [rating, setRating] = reactExports.useState(0);
  const [feedback, setFeedback] = reactExports.useState("");
  const [ratingSubmitted, setRatingSubmitted] = reactExports.useState(false);
  const [routeWaypoints, setRouteWaypoints] = reactExports.useState([]);
  const [driverPos, setDriverPos] = reactExports.useState(null);
  const [routeProgress, setRouteProgress] = reactExports.useState(0);
  const [liveEta, setLiveEta] = reactExports.useState(0);
  const animIntervalRef = reactExports.useRef(null);
  const driver = (activeRide == null ? void 0 : activeRide.driverId) ? MOCK_DRIVERS.find((d) => d.id === activeRide.driverId) ?? MOCK_DRIVERS[0] : MOCK_DRIVERS[0];
  const vehicleCfg = VEHICLE_CONFIGS.find(
    (v) => v.type === (activeRide == null ? void 0 : activeRide.vehicleType)
  );
  const vehicleEmoji = activeRide ? VEHICLE_EMOJIS[activeRide.vehicleType] ?? "🚗" : "🚗";
  reactExports.useEffect(() => {
    if (!activeRide || !activeRide.pickup || !activeRide.dropoff) return;
    async function loadRoute() {
      var _a, _b, _c;
      if (!activeRide) return;
      const { pickup, dropoff } = activeRide;
      let waypoints = [];
      try {
        const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${pickup.coords.lng},${pickup.coords.lat};${dropoff.coords.lng},${dropoff.coords.lat}?overview=full&geometries=geojson`;
        const res = await fetch(osrmUrl, { signal: AbortSignal.timeout(5e3) });
        if (res.ok) {
          const data = await res.json();
          const coords = (_c = (_b = (_a = data == null ? void 0 : data.routes) == null ? void 0 : _a[0]) == null ? void 0 : _b.geometry) == null ? void 0 : _c.coordinates;
          if (coords && coords.length > 1) {
            waypoints = coords.map(([lng, lat]) => ({ lat, lng }));
          }
        }
      } catch {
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
  }, [activeRide == null ? void 0 : activeRide.id]);
  reactExports.useEffect(() => {
    if (!activeRide || activeRide.status === "Completed" || activeRide.status === "Cancelled")
      return;
    if (activeRide.status === "Searching") {
      const t1 = setTimeout(() => updateRideStatus("Accepted"), 2500);
      return () => clearTimeout(t1);
    }
    const steps = [
      "Arriving",
      "Reached",
      "Started",
      "InProgress"
    ];
    let idx = 0;
    const interval = setInterval(() => {
      if (idx < steps.length) {
        updateRideStatus(steps[idx]);
        idx++;
      } else {
        clearInterval(interval);
      }
    }, 6e3);
    return () => clearInterval(interval);
  }, []);
  reactExports.useEffect(() => {
    const isMoving = (activeRide == null ? void 0 : activeRide.status) === "Arriving" || (activeRide == null ? void 0 : activeRide.status) === "Started" || (activeRide == null ? void 0 : activeRide.status) === "InProgress";
    if (!isMoving || routeWaypoints.length < 2) {
      if (animIntervalRef.current) {
        clearInterval(animIntervalRef.current);
        animIntervalRef.current = null;
      }
      return;
    }
    const TOTAL_STEPS = routeWaypoints.length * 5;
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
        clearInterval(animIntervalRef.current);
        animIntervalRef.current = null;
      }
    }, 2e3);
    return () => {
      if (animIntervalRef.current) {
        clearInterval(animIntervalRef.current);
        animIntervalRef.current = null;
      }
    };
  }, [activeRide == null ? void 0 : activeRide.status, routeWaypoints, liveEta]);
  const handleCancelSearch = () => {
    setActiveRide(null);
    navigate("/customer/home");
  };
  const handleCompleteRide = () => {
    updateRideStatus("Completed");
    if (payment === "Wallet" && activeRide) {
      updateCustomerBalance(-activeRide.fare);
    }
    ue.success(t("rideCompleted", language));
  };
  const handleRatingSubmit = () => {
    setRatingSubmitted(true);
    ue.success("Thank you for your feedback!");
    setTimeout(() => {
      setActiveRide(null);
      navigate("/customer/home");
    }, 1500);
  };
  if (!activeRide) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "min-h-screen bg-background flex items-center justify-center",
        "data-ocid": "customer_ride.empty",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center px-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-8 h-8 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground mb-1", children: "No active ride" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-6", children: "Book a ride from the home screen" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: () => navigate("/customer/home"),
              "data-ocid": "customer_ride.back_button",
              children: "Book a Ride"
            }
          )
        ] })
      }
    );
  }
  if (activeRide.status === "Searching") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "min-h-screen bg-background flex flex-col",
        "data-ocid": "customer_ride.page",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "bg-card border-b border-border px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-foreground text-base", children: "Zarin Drive" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SearchingStep, { onCancel: handleCancelSearch })
        ]
      }
    );
  }
  const isMovingPhase = activeRide.status === "Arriving" || activeRide.status === "Started" || activeRide.status === "InProgress";
  const isCompletedOrInProgress = activeRide.status === "InProgress";
  const isFullyCompleted = activeRide.status === "Completed";
  const statusLabel = RIDE_STATUS_LABELS[activeRide.status] ?? activeRide.status;
  const baseFare = (vehicleCfg == null ? void 0 : vehicleCfg.baseFare) ?? 0;
  const distCharge = activeRide.fare - baseFare;
  const routeColorValue = activeRide.status === "Arriving" || activeRide.status === "Accepted" ? "blue" : "green";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen bg-background flex flex-col",
      "data-ocid": "customer_ride.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "bg-card border-b border-border px-4 py-3 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: isFullyCompleted ? "default" : "secondary",
                className: "text-xs",
                children: statusLabel
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-muted-foreground mt-0.5", children: [
              activeRide.pickup.name,
              " \\u2192 ",
              activeRide.dropoff.name
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "destructive",
                size: "sm",
                onClick: () => ue.warning("SOS sent! Emergency services notified."),
                "data-ocid": "customer_ride.sos_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3.5 h-3.5 mr-1" }),
                  " ",
                  t("sosButton", language)
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                onClick: () => ue.info("Trip link copied!"),
                "data-ocid": "customer_ride.share_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "w-4 h-4" })
              }
            )
          ] })
        ] }),
        !isFullyCompleted && /* @__PURE__ */ jsxRuntimeExports.jsx(RideProgress, { status: activeRide.status }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          MapComponent,
          {
            pickupLocation: activeRide.pickup.coords,
            dropoffLocation: activeRide.dropoff.coords,
            showRoute: true,
            routeColor: routeColorValue,
            animatedDriverPos: isMovingPhase ? driverPos : null,
            vehicleEmoji,
            height: "240px",
            className: "mx-3 mt-2 rounded-xl"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-3 mt-3 flex items-center gap-3 p-3 bg-primary/10 border border-primary/30 rounded-xl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-5 h-5 text-primary shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: "Ride OTP — share with driver to start" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-black text-primary tracking-[0.3em]", children: activeRide.otp })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: "ETA" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold text-foreground", children: [
                liveEta || activeRide.eta,
                " min"
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-3 mt-3 p-4 bg-card border border-border rounded-xl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center text-2xl shrink-0", children: vehicleEmoji }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground", children: driver.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                driver.vehicleModel,
                " ·",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-medium text-foreground", children: driver.vehicleNumber })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mt-0.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5 fill-primary text-primary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold", children: driver.rating }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                  "(",
                  driver.totalRides,
                  " rides)"
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  size: "icon",
                  onClick: () => ue.info("Calling driver..."),
                  "data-ocid": "customer_ride.call_driver",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  size: "icon",
                  onClick: () => ue.info("Chat feature coming soon"),
                  "data-ocid": "customer_ride.chat_driver",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4" })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 grid grid-cols-3 gap-2 pt-3 border-t border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: t("distance", language) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold", children: [
                activeRide.distance,
                " km"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: t("eta", language) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold", children: [
                liveEta || activeRide.eta,
                " min"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: t("estimatedFare", language) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold text-primary", children: [
                "Rs. ",
                activeRide.fare
              ] })
            ] })
          ] }),
          isMovingPhase && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 pt-2 border-t border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-[10px] text-muted-foreground mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: activeRide.status === "Arriving" ? activeRide.pickup.name : activeRide.dropoff.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                Math.round(routeProgress * 100),
                "%"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "h-full bg-primary rounded-full transition-all duration-1000",
                style: { width: `${routeProgress * 100}%` }
              }
            ) })
          ] })
        ] }),
        isCompletedOrInProgress && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-3 mt-3 space-y-3 animate-fade-in", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 bg-card border border-border rounded-xl", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-medium text-muted-foreground uppercase tracking-wide mb-3", children: t("fareBreakdown", language) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("baseFare", language) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium", children: [
                  "Rs. ",
                  baseFare
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                  t("distanceCharge", language),
                  " (",
                  activeRide.distance,
                  " km)"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium", children: [
                  "Rs. ",
                  Math.max(0, distCharge)
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-base font-bold pt-2 border-t border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("totalFare", language) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary", children: [
                  "Rs. ",
                  activeRide.fare
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-medium text-muted-foreground uppercase tracking-wide mb-2", children: t("paymentMethod", language) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-2", children: PAYMENT_METHODS.map((pm) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setPayment(pm.id),
                className: `p-2.5 rounded-xl border-2 text-center transition-all ${payment === pm.id ? "border-primary bg-primary/10" : "border-border bg-muted/20 hover:border-primary/30"}`,
                "data-ocid": `customer_ride.payment.${pm.id.toLowerCase()}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xl", children: pm.icon }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] mt-0.5 text-foreground font-medium", children: pm.label })
                ]
              },
              pm.id
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              className: "w-full h-12 font-bold shadow-gold",
              onClick: handleCompleteRide,
              "data-ocid": "customer_ride.complete_button",
              children: [
                t("endRide", language),
                " · Rs. ",
                activeRide.fare
              ]
            }
          )
        ] }),
        !isCompletedOrInProgress && !isFullyCompleted && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-3 mt-3 mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            className: "w-full border-dashed border-border text-muted-foreground",
            onClick: () => updateRideStatus("InProgress"),
            "data-ocid": "customer_ride.simulate_button",
            children: "Simulate Ride Progress →"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-6" }),
        isFullyCompleted && !ratingSubmitted && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "fixed inset-0 bg-background/80 backdrop-blur-sm flex items-end z-50",
            "data-ocid": "customer_ride.rating_dialog",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full bg-card border-t border-border rounded-t-2xl p-6 animate-slide-up", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center mb-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-green-500/10 border-2 border-green-500/30 flex items-center justify-center mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-8 h-8 text-green-500" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-bold text-foreground", children: t("rideCompleted", language) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-1", children: [
                  "You paid",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold text-primary", children: [
                    "Rs. ",
                    activeRide.fare
                  ] }),
                  " ",
                  "via ",
                  payment
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-center font-medium text-foreground mb-3", children: t("ratYourRide", language) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "flex justify-center gap-3 mb-4",
                  "data-ocid": "customer_ride.rating_stars",
                  children: [1, 2, 3, 4, 5].map((star) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setRating(star),
                      className: "transition-transform hover:scale-110",
                      "data-ocid": `customer_ride.star.${star}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Star,
                        {
                          className: `w-10 h-10 transition-colors ${star <= rating ? "fill-primary text-primary" : "text-muted-foreground/40"}`
                        }
                      )
                    },
                    star
                  ))
                }
              ),
              rating > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 justify-center mb-3 animate-fade-in", children: (rating >= 4 ? ["Great driver!", "On time", "Clean vehicle", "Friendly"] : ["Late arrival", "Route issue", "Vehicle condition"]).map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setFeedback(
                    (f) => f.includes(tag) ? f.replace(tag, "").trim() : `${f} ${tag}`.trim()
                  ),
                  className: `px-3 py-1 rounded-full text-xs border transition-colors ${feedback.includes(tag) ? "border-primary bg-primary/10 text-primary" : "border-border bg-muted/20 text-muted-foreground"}`,
                  children: tag
                },
                tag
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "textarea",
                {
                  value: feedback,
                  onChange: (e) => setFeedback(e.target.value),
                  placeholder: "Share your experience (optional)...",
                  className: "w-full h-16 px-3 py-2 bg-background border border-border rounded-xl text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/40",
                  "data-ocid": "customer_ride.feedback_textarea"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mt-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    className: "flex-1",
                    onClick: () => {
                      setRatingSubmitted(true);
                      setActiveRide(null);
                      navigate("/customer/home");
                    },
                    "data-ocid": "customer_ride.skip_rating",
                    children: "Skip"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    className: "flex-1 font-bold",
                    onClick: handleRatingSubmit,
                    disabled: rating === 0,
                    "data-ocid": "customer_ride.submit_rating",
                    children: t("submitRating", language)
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
  CustomerRideFlow as default
};
