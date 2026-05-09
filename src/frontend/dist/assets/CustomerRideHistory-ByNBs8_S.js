import { u as useNavigate, a as useAppStore, r as reactExports, j as jsxRuntimeExports } from "./index-Dr4EORmf.js";
import { B as Badge } from "./badge-4I9EQ4oY.js";
import { B as Button } from "./button-CFqrBJtt.js";
import { D as Dialog, b as DialogContent, c as DialogHeader, d as DialogTitle } from "./dialog-fuZqtZyU.js";
import { R as RideCardSkeleton } from "./LoadingSkeleton-BRIhp5Fb.js";
import { c as createLucideIcon, t } from "./translations-DHB6j-_C.js";
import { a as getCustomerRides } from "./api-DbWRpQvw.js";
import { M as MOCK_DRIVERS, e as VEHICLE_CONFIGS } from "./mockData-CdDI5pk5.js";
import { A as ArrowLeft } from "./arrow-left-DqQelq-Q.js";
import { C as Car } from "./car-Br5ideDy.js";
import { M as MapPin } from "./map-pin-Cn8I6e22.js";
import { C as Clock } from "./clock-B4E3VI7M.js";
import { S as Star } from "./star-Cgfb6IQa.js";
import { U as User } from "./user-s62PjtkO.js";
import "./index-tgstXCHj.js";
import "./x-QCdM2dSA.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode);
const STATUS_VARIANT = {
  Completed: "default",
  Cancelled: "destructive",
  InProgress: "secondary"
};
function StatusBadge({ status }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Badge,
    {
      variant: STATUS_VARIANT[status] ?? "outline",
      className: `text-xs ${status === "Completed" ? "bg-green-500/20 text-green-400 border-green-500/30" : ""}`,
      children: status
    }
  );
}
function RideDetailModal({
  ride,
  open,
  onClose,
  language
}) {
  if (!ride) return null;
  const driver = MOCK_DRIVERS.find((d) => d.id === ride.driverId);
  const vehicleCfg = VEHICLE_CONFIGS.find((v) => v.type === ride.vehicleType);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "max-w-sm",
      "data-ocid": "customer_history.detail_dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "flex items-center gap-2 text-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: (vehicleCfg == null ? void 0 : vehicleCfg.icon) ?? "🚗" }),
          (vehicleCfg == null ? void 0 : vehicleCfg.label) ?? ride.vehicleType,
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: ride.status })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2.5 h-2.5 rounded-full bg-green-500 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("pickupLocation", language) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: ride.pickup.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: ride.pickup.address })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ml-1 border-l-2 border-dashed border-border h-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2.5 h-2.5 rounded-full bg-destructive shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("dropLocation", language) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: ride.dropoff.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: ride.dropoff.address })
              ] })
            ] })
          ] }),
          driver && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 p-3 bg-muted/30 rounded-lg", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-primary/20 border border-primary flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-4 h-4 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: driver.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: driver.vehicleNumber })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5 fill-primary text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold text-foreground", children: driver.rating })
            ] })
          ] }),
          ride.fare > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 bg-primary/5 border border-primary/20 rounded-lg", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground mb-2", children: t("fareBreakdown", language) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("distance", language) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground", children: [
                  ride.distance,
                  " km"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("paymentMethod", language) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: ride.paymentMethod })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm font-bold pt-1 border-t border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: t("totalFare", language) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary", children: [
                  "Rs. ",
                  ride.fare
                ] })
              ] })
            ] })
          ] }),
          ride.customerRating && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              language === "ur" ? "آپ کی ریٹنگ" : "Your Rating",
              ":"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5", children: ["1", "2", "3", "4", "5"].slice(0, ride.customerRating).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Star,
              {
                className: "w-4 h-4 fill-primary text-primary"
              },
              k
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5" }),
            new Date(ride.createdAt).toLocaleString()
          ] })
        ] })
      ]
    }
  ) });
}
function CustomerRideHistory() {
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const customer = useAppStore((s) => s.currentCustomer);
  const [rides, setRides] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(true);
  const [activeFilter, setActiveFilter] = reactExports.useState("All");
  const [selectedRide, setSelectedRide] = reactExports.useState(null);
  reactExports.useEffect(() => {
    getCustomerRides(customer.id).then((r) => {
      setRides(r);
      setLoading(false);
    });
  }, [customer.id]);
  const filteredRides = activeFilter === "All" ? rides : rides.filter((r) => r.status === activeFilter);
  const completedCount = rides.filter((r) => r.status === "Completed").length;
  const totalSpent = rides.filter((r) => r.status === "Completed").reduce((a, r) => a + r.fare, 0);
  const TABS = ["All", "Completed", "Cancelled"];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen bg-background",
      "data-ocid": "customer_history.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "bg-card border-b border-border px-4 py-3 flex items-center gap-3 sticky top-0 z-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              onClick: () => navigate("/customer/profile"),
              "data-ocid": "customer_history.back",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-5 h-5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-foreground flex-1", children: t("rideHistory", language) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", children: [
            rides.length,
            " ",
            language === "ur" ? "سواریاں" : "rides"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border-b border-border p-4 grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 bg-green-500/10 rounded-xl text-center border border-green-500/20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl font-black text-green-400", children: completedCount }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground flex items-center justify-center gap-1 mt-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Car, { className: "w-3 h-3" }),
              " ",
              language === "ur" ? "مکمل" : "Completed"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 bg-primary/10 rounded-xl text-center border border-primary/20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-2xl font-black text-primary", children: [
              "Rs. ",
              totalSpent
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground flex items-center justify-center gap-1 mt-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-3 h-3" }),
              " ",
              language === "ur" ? "کل خرچ" : "Total Spent"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border px-4 flex gap-1 pt-2 pb-0", children: TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setActiveFilter(tab),
            className: `px-4 py-2 text-sm font-medium border-b-2 transition-smooth ${activeFilter === tab ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`,
            "data-ocid": `customer_history.filter.${tab.toLowerCase()}`,
            children: [
              tab === "All" && (language === "ur" ? "سب" : "All"),
              tab === "Completed" && (language === "ur" ? "مکمل" : "Completed"),
              tab === "Cancelled" && (language === "ur" ? "منسوخ" : "Cancelled"),
              tab !== "All" && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-1.5 text-xs opacity-60", children: [
                "(",
                rides.filter((r) => r.status === tab).length,
                ")"
              ] })
            ]
          },
          tab
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 space-y-3", children: loading ? ["a", "b", "c", "d"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(RideCardSkeleton, {}, k)) : filteredRides.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "text-center py-16",
            "data-ocid": "customer_history.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-5xl mb-4", children: "🚗" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-bold text-foreground mb-2", children: t("noRidesYet", language) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6", children: language === "ur" ? "گوادر میں اپنی پہلی سواری بک کریں" : "Book your first ride in Gwadar" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  onClick: () => navigate("/customer/home"),
                  "data-ocid": "customer_history.book_cta",
                  children: language === "ur" ? "سواری بک کریں" : "Book a Ride"
                }
              )
            ]
          }
        ) : filteredRides.map((ride, idx) => {
          const driver = MOCK_DRIVERS.find((d) => d.id === ride.driverId);
          const vehicleCfg = VEHICLE_CONFIGS.find(
            (v) => v.type === ride.vehicleType
          );
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "w-full text-left bg-card border border-border rounded-xl p-4 hover:border-primary/40 transition-smooth animate-float-up",
              style: { animationDelay: `${idx * 0.05}s` },
              onClick: () => setSelectedRide(ride),
              "data-ocid": `customer_history.item.${idx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: (vehicleCfg == null ? void 0 : vehicleCfg.icon) ?? "🚗" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-foreground", children: (vehicleCfg == null ? void 0 : vehicleCfg.label) ?? ride.vehicleType }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: (driver == null ? void 0 : driver.name) ?? (language === "ur" ? "نامعلوم ڈرائیور" : "Unknown driver") })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: ride.status }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-primary block mt-1", children: ride.fare > 0 ? `Rs. ${ride.fare}` : "—" })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 rounded-full bg-green-500 shrink-0" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-foreground truncate", children: ride.pickup.name })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 rounded-full bg-destructive shrink-0" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-foreground truncate", children: ride.dropoff.name })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-3 pt-3 border-t border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-xs text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3 h-3" }),
                    " ",
                    ride.distance,
                    " km",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3 ml-2" }),
                    new Date(ride.createdAt).toLocaleDateString()
                  ] }),
                  ride.customerRating && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-0.5", children: ["1", "2", "3", "4", "5"].slice(0, ride.customerRating).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Star,
                    {
                      className: "w-3 h-3 fill-primary text-primary"
                    },
                    k
                  )) })
                ] })
              ]
            },
            ride.id
          );
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          RideDetailModal,
          {
            ride: selectedRide,
            open: !!selectedRide,
            onClose: () => setSelectedRide(null),
            language
          }
        )
      ]
    }
  );
}
export {
  CustomerRideHistory as default
};
