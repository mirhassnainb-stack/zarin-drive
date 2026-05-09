import { u as useNavigate, a as useAppStore, r as reactExports, b as ue, j as jsxRuntimeExports } from "./index-Dr4EORmf.js";
import { B as Badge } from "./badge-4I9EQ4oY.js";
import { B as Button } from "./button-CFqrBJtt.js";
import { M as MapComponent } from "./MapComponent-M2nE0wJk.js";
import { c as createLucideIcon, t } from "./translations-DHB6j-_C.js";
import { g as getNearbyDrivers } from "./api-DbWRpQvw.js";
import { g as getSimulatedUserLocation, a as getNearestLocation, G as GWADAR_LOCATIONS, V as VEHICLE_CONFIGS_PRIMARY, R as RICKSHAW_VARIANTS, c as calculateDistance, b as calculateFare, d as getRandomDriver } from "./mockData-CdDI5pk5.js";
import { W as Wallet } from "./wallet-DFmxsiMN.js";
import { B as Bell } from "./bell-n4S9pQgo.js";
import { X } from "./x-QCdM2dSA.js";
import { N as Navigation } from "./navigation-CwJpnIAI.js";
import { S as Search } from "./search-xDAJw4dX.js";
import { M as MapPin } from "./map-pin-Cn8I6e22.js";
import { C as ChevronRight } from "./chevron-right-CLwLqhn6.js";
import { C as Clock } from "./clock-B4E3VI7M.js";
import { C as ChevronUp } from "./chevron-up-B-pA6jcz.js";
import { C as ChevronDown, P as Plus } from "./plus-DsbmzLgD.js";
import { U as Users } from "./users-DJM7hSuF.js";
import { S as Star } from "./star-Cgfb6IQa.js";
import "./LoadingSkeleton-BRIhp5Fb.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "M5 12h14", key: "1ays0h" }]];
const Minus = createLucideIcon("minus", __iconNode);
const SUGGESTED_PLACES = [
  "loc_01",
  "loc_03",
  "loc_05",
  "loc_11",
  "loc_07",
  "loc_12"
];
function CustomerHome() {
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const customer = useAppStore((s) => s.currentCustomer);
  const setCurrentCustomer = useAppStore((s) => s.setCurrentCustomer);
  const setActiveRide = useAppStore((s) => s.setActiveRide);
  const setIsSearchingDriver = useAppStore((s) => s.setIsSearchingDriver);
  const [userLoc, setUserLoc] = reactExports.useState(
    () => getSimulatedUserLocation()
  );
  const [nearbyDrivers, setNearbyDrivers] = reactExports.useState([]);
  const [searchQuery, setSearchQuery] = reactExports.useState("");
  const [selectedPickup, setSelectedPickup] = reactExports.useState(
    () => getNearestLocation(getSimulatedUserLocation())
  );
  const [selectedDropoff, setSelectedDropoff] = reactExports.useState(
    null
  );
  const [selectedVehicle, setSelectedVehicle] = reactExports.useState("Car");
  const [showVehicles, setShowVehicles] = reactExports.useState(false);
  const [showSearch, setShowSearch] = reactExports.useState(false);
  const [rickshawExpanded, setRickshawExpanded] = reactExports.useState(false);
  const [passengerCount, setPassengerCount] = reactExports.useState(1);
  const [bookingLoading, setBookingLoading] = reactExports.useState(false);
  const [notifOpen, setNotifOpen] = reactExports.useState(false);
  const searchRef = reactExports.useRef(null);
  const filteredLocations = GWADAR_LOCATIONS.filter(
    (l) => l.name.toLowerCase().includes(searchQuery.toLowerCase()) || l.nameUr.includes(searchQuery)
  );
  const suggestedLocs = GWADAR_LOCATIONS.filter(
    (l) => SUGGESTED_PLACES.includes(l.id)
  );
  const vehicleConfig = [...VEHICLE_CONFIGS_PRIMARY, ...RICKSHAW_VARIANTS].find(
    (v) => v.type === selectedVehicle
  );
  const maxPassengers = (vehicleConfig == null ? void 0 : vehicleConfig.maxPassengers) ?? 1;
  const isRickshawBase = selectedVehicle === "Rickshaw";
  const estDist = selectedDropoff ? calculateDistance(selectedPickup.coords, selectedDropoff.coords) : 0;
  const estFare = selectedDropoff ? calculateFare(selectedVehicle, estDist) : 0;
  reactExports.useEffect(() => {
    const loc = getSimulatedUserLocation();
    setUserLoc(loc);
    setSelectedPickup(getNearestLocation(loc));
    getNearbyDrivers(loc.lat, loc.lng).then(setNearbyDrivers);
  }, []);
  reactExports.useEffect(() => {
    if (showSearch && searchRef.current) searchRef.current.focus();
  }, [showSearch]);
  reactExports.useEffect(() => {
    setPassengerCount((p) => Math.min(p, maxPassengers));
  }, [maxPassengers]);
  const handleSelectLocation = reactExports.useCallback(
    (loc) => {
      setSelectedDropoff(loc);
      setShowSearch(false);
      setShowVehicles(true);
      setSearchQuery("");
      const existing = customer.recentSearches.filter((s) => s !== loc.name);
      setCurrentCustomer({
        ...customer,
        recentSearches: [loc.name, ...existing].slice(0, 5)
      });
    },
    [customer, setCurrentCustomer]
  );
  const handleSelectVehicle = reactExports.useCallback((type) => {
    setSelectedVehicle(type);
    if (type === "Rickshaw") {
      setRickshawExpanded((e) => !e);
    } else {
      setRickshawExpanded(false);
    }
  }, []);
  const handleConfirmRide = reactExports.useCallback(async () => {
    if (!selectedDropoff) return ue.error("Select a destination");
    if (isRickshawBase) {
      setRickshawExpanded(true);
      return ue.info("Please select a rickshaw seat type");
    }
    setBookingLoading(true);
    setIsSearchingDriver(true);
    ue.loading(t("searchingDriver", language), { id: "search" });
    try {
      await new Promise((r) => setTimeout(r, 2500));
      const driver = getRandomDriver(selectedVehicle);
      const dist = calculateDistance(
        selectedPickup.coords,
        selectedDropoff.coords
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
          coords: selectedPickup.coords
        },
        dropoff: {
          name: selectedDropoff.name,
          address: `${selectedDropoff.name}, Gwadar`,
          coords: selectedDropoff.coords
        },
        status: "Searching",
        fare,
        distance: dist,
        paymentMethod: "Cash",
        otp: String(Math.floor(1e3 + Math.random() * 9e3)),
        createdAt: Date.now(),
        eta: Math.round(dist * 3 + 2),
        passengerCount
      };
      setActiveRide(ride);
      setCurrentCustomer({ ...customer, totalRides: customer.totalRides + 1 });
      ue.dismiss("search");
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
    setIsSearchingDriver
  ]);
  const categoryIcon = (cat) => {
    if (cat === "port") return "⚓";
    if (cat === "hotel") return "🏨";
    if (cat === "market") return "🛒";
    if (cat === "landmark") return "🏗️";
    return "📍";
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen bg-background flex flex-col",
      "data-ocid": "customer_home.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "bg-card border-b border-border px-4 py-3 flex items-center justify-between z-20 shadow-subtle", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-primary/20 border-2 border-primary/40 flex items-center justify-center text-sm font-bold text-primary", children: customer.name.charAt(0).toUpperCase() }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                t("hello", language),
                ","
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-foreground text-base leading-tight", children: customer.name })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 bg-primary/10 border border-primary/30 rounded-full px-3 py-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-3.5 h-3.5 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-bold text-primary", children: [
                "Rs. ",
                customer.walletBalance.toLocaleString()
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "ghost",
                size: "icon",
                className: "relative",
                onClick: () => setNotifOpen((v) => !v),
                "data-ocid": "customer_home.notifications",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-5 h-5" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" })
                ]
              }
            )
          ] })
        ] }),
        notifOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "absolute top-16 right-3 z-50 w-80 bg-card border border-border rounded-2xl shadow-elevated animate-slide-up",
            "data-ocid": "customer_home.notifications_panel",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 border-b border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground", children: t("notifications", language) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "ghost",
                    size: "icon",
                    onClick: () => setNotifOpen(false),
                    "data-ocid": "customer_home.notifications_close",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
                  }
                )
              ] }),
              [
                {
                  id: "n1",
                  icon: "🎁",
                  title: "20% Off Your Next Ride!",
                  sub: "Use code ZARIN20 — valid till Sunday",
                  time: "1h ago"
                },
                {
                  id: "n2",
                  icon: "💛",
                  title: "Wallet Credited",
                  sub: "Rs. 500 added to your wallet",
                  time: "4d ago"
                },
                {
                  id: "n3",
                  icon: "✅",
                  title: "Ride Completed",
                  sub: "Ride to Gwadar Port — Rs. 230",
                  time: "2d ago"
                }
              ].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex gap-3 px-4 py-3 hover:bg-muted/30 transition-colors",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: n.icon }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: n.title }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: n.sub })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground whitespace-nowrap", children: n.time })
                  ]
                },
                n.id
              ))
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", style: { height: "340px", minHeight: "300px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            MapComponent,
            {
              userLocation: userLoc,
              nearbyDrivers,
              pickupLocation: selectedPickup.coords,
              dropoffLocation: (selectedDropoff == null ? void 0 : selectedDropoff.coords) ?? null,
              showRoute: !!selectedDropoff,
              height: "340px",
              className: "h-full rounded-none"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 left-3 flex gap-1.5 flex-wrap max-w-[calc(100%-72px)] z-10", children: ["Bike", "Rickshaw", "Car", "PremiumCar"].map((type) => {
            const count = nearbyDrivers.filter(
              (d) => d.vehicleType === type
            ).length;
            const cfg = VEHICLE_CONFIGS_PRIMARY.find((v) => v.type === type);
            return count > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "secondary",
                className: "text-xs bg-card/90 backdrop-blur-sm border border-border shadow-subtle",
                children: [
                  cfg == null ? void 0 : cfg.icon,
                  " ",
                  count
                ]
              },
              type
            ) : null;
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "absolute bottom-4 right-4 w-10 h-10 bg-card rounded-full shadow-elevated flex items-center justify-center border border-border hover:bg-muted transition-colors z-10",
              onClick: () => {
                const loc = getSimulatedUserLocation();
                setUserLoc(loc);
                ue.info("Centering on your location");
              },
              "data-ocid": "customer_home.recenter",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Navigation, { className: "w-4 h-4 text-primary" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border-t border-border rounded-t-2xl shadow-elevated p-4 space-y-3 animate-slide-up flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 p-3 bg-muted/30 rounded-xl border border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2.5 h-2.5 rounded-full bg-green-500 ring-4 ring-green-500/20 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground uppercase tracking-wide", children: t("pickupLocation", language) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: language === "ur" ? selectedPickup.nameUr : selectedPickup.name })
            ] })
          ] }),
          showSearch ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  ref: searchRef,
                  value: searchQuery,
                  onChange: (e) => setSearchQuery(e.target.value),
                  placeholder: t("searchDestination", language),
                  className: "w-full pl-9 pr-3 py-2.5 bg-background border border-primary/40 rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40",
                  "data-ocid": "customer_home.search_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-h-52 overflow-y-auto space-y-0.5", children: filteredLocations.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center py-4", children: "No places found" }) : filteredLocations.map((loc) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: "w-full flex items-center gap-3 p-2.5 rounded-lg hover:bg-muted/50 transition-colors text-left",
                onClick: () => handleSelectLocation(loc),
                "data-ocid": `customer_home.location.${loc.id}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-muted-foreground shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: language === "ur" ? loc.nameUr : loc.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground capitalize", children: loc.category })
                  ] })
                ]
              },
              loc.id
            )) })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "w-full flex items-center gap-3 p-3 bg-background border border-border rounded-xl hover:border-primary/50 transition-colors",
              onClick: () => setShowSearch(true),
              "data-ocid": "customer_home.destination_input",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2.5 h-2.5 rounded-full bg-destructive ring-4 ring-destructive/20 shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-left text-sm truncate text-muted-foreground", children: selectedDropoff ? language === "ur" ? selectedDropoff.nameUr : selectedDropoff.name : t("whereToGo", language) }),
                selectedDropoff ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: (e) => {
                      e.stopPropagation();
                      setSelectedDropoff(null);
                      setShowVehicles(false);
                      setRickshawExpanded(false);
                    },
                    className: "p-0.5 rounded-full hover:bg-muted",
                    "data-ocid": "customer_home.clear_destination",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3.5 h-3.5 text-muted-foreground" })
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 text-muted-foreground" })
              ]
            }
          ),
          !showSearch && !showVehicles && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
            customer.recentSearches.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-medium text-muted-foreground uppercase tracking-wide mb-2", children: t("recentSearches", language) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 flex-wrap", children: customer.recentSearches.slice(0, 3).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  className: "flex items-center gap-1.5 px-3 py-1.5 bg-muted/40 border border-border rounded-full text-xs text-foreground hover:bg-muted hover:border-primary/30 transition-colors",
                  onClick: () => {
                    const loc = GWADAR_LOCATIONS.find(
                      (l) => l.name.toLowerCase().includes(s.toLowerCase())
                    );
                    if (loc) handleSelectLocation(loc);
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3 text-muted-foreground" }),
                    s
                  ]
                },
                s
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-medium text-muted-foreground uppercase tracking-wide mb-2", children: t("suggestedPlaces", language) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2", children: suggestedLocs.map((loc) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  className: "flex flex-col items-center gap-1 p-2.5 bg-muted/30 border border-border rounded-xl hover:bg-muted/60 hover:border-primary/30 transition-colors",
                  onClick: () => handleSelectLocation(loc),
                  "data-ocid": `customer_home.suggested.${loc.id}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: categoryIcon(loc.category) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-medium text-foreground text-center leading-tight line-clamp-2", children: language === "ur" ? loc.nameUr : loc.name })
                  ]
                },
                loc.id
              )) })
            ] })
          ] }),
          showVehicles && selectedDropoff && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2.5 animate-fade-in", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-medium text-muted-foreground uppercase tracking-wide", children: t("selectVehicle", language) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                estDist,
                " km to",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: selectedDropoff.name })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2", children: VEHICLE_CONFIGS_PRIMARY.map((v) => {
              const fare = calculateFare(v.type, estDist);
              const eta = Math.round(estDist * 3 + 2);
              const count = nearbyDrivers.filter(
                (d) => d.vehicleType === v.type
              ).length;
              const isSelected = v.type === "Rickshaw" ? selectedVehicle === "Rickshaw" || selectedVehicle === "RickshawSingle" || selectedVehicle === "RickshawDouble" || selectedVehicle === "RickshawTriple" : selectedVehicle === v.type;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => handleSelectVehicle(v.type),
                  className: `p-3 rounded-xl border-2 text-left transition-all ${isSelected ? "border-primary bg-primary/10 shadow-gold" : "border-border bg-muted/20 hover:border-primary/40"}`,
                  "data-ocid": `customer_home.vehicle.${v.type.toLowerCase()}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: v.icon }),
                      v.type === "Rickshaw" ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: isSelected && rickshawExpanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-3.5 h-3.5" }) }) : isSelected ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 rounded-full bg-primary" }) : null
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-bold text-foreground", children: language === "ur" ? v.labelUr : v.label }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm font-black text-primary", children: [
                      "Rs. ",
                      fare
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-muted-foreground", children: [
                        "~",
                        eta,
                        " min"
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-muted-foreground", children: [
                        count,
                        " nearby"
                      ] })
                    ] }),
                    v.type === "Rickshaw" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] text-primary/70 mt-0.5 font-medium", children: "Tap to expand seats ↓" })
                  ]
                },
                v.type
              );
            }) }),
            rickshawExpanded && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-primary/30 bg-primary/5 p-3 space-y-2 animate-fade-in", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-bold text-primary uppercase tracking-wide flex items-center gap-1.5", children: "🛺 Choose Rickshaw Type" }),
              RICKSHAW_VARIANTS.map((rv) => {
                const rFare = calculateFare(rv.type, estDist);
                const isRvSelected = selectedVehicle === rv.type;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => setSelectedVehicle(rv.type),
                    className: `w-full flex items-center gap-3 p-2.5 rounded-lg border-2 transition-all ${isRvSelected ? "border-primary bg-primary/15" : "border-border/50 bg-background hover:border-primary/30"}`,
                    "data-ocid": `customer_home.rickshaw.${rv.type.toLowerCase()}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: rv.icon }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 text-left", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-foreground", children: language === "ur" ? rv.labelUr : rv.label }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: rv.description })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right shrink-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-black text-primary", children: [
                          "Rs. ",
                          rFare
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-0.5 text-[10px] text-muted-foreground justify-end", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-3 h-3" }),
                          "Max ",
                          rv.maxPassengers
                        ] })
                      ] }),
                      isRvSelected && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 rounded-full bg-primary shrink-0" })
                    ]
                  },
                  rv.type
                );
              })
            ] }),
            !isRickshawBase && vehicleConfig && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-3 py-2 bg-muted/30 border border-border rounded-lg", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-4 h-4 text-muted-foreground" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground", children: "Passengers" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] text-muted-foreground", children: [
                  "(max ",
                  maxPassengers,
                  ")"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setPassengerCount((p) => Math.max(1, p - 1)),
                    className: "w-7 h-7 rounded-full bg-muted border border-border flex items-center justify-center hover:bg-muted/80 transition-colors",
                    "data-ocid": "customer_home.passengers_minus",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "w-3.5 h-3.5" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base font-bold text-foreground w-5 text-center", children: passengerCount }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setPassengerCount((p) => Math.min(maxPassengers, p + 1)),
                    className: "w-7 h-7 rounded-full bg-muted border border-border flex items-center justify-center hover:bg-muted/80 transition-colors",
                    "data-ocid": "customer_home.passengers_plus",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5" })
                  }
                )
              ] })
            ] }),
            vehicleConfig && !isRickshawBase && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-3 py-2 bg-primary/5 border border-primary/20 rounded-lg", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-muted-foreground", children: [
                vehicleConfig.baseFare,
                " base + ",
                estDist,
                "km ×",
                " ",
                vehicleConfig.perKmRate,
                "/km"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-base font-black text-primary", children: [
                "Rs. ",
                estFare
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                className: "w-full h-12 font-bold text-base shadow-gold",
                onClick: handleConfirmRide,
                disabled: bookingLoading || isRickshawBase,
                "data-ocid": "customer_home.confirm_ride_button",
                children: bookingLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 border-2 border-primary-foreground/40 border-t-primary-foreground rounded-full animate-spin" }),
                  t("searchingDriver", language)
                ] }) : isRickshawBase ? "Select a Rickshaw Type Above ↓" : `${t("confirmRide", language)} · Rs. ${estFare}`
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-around pt-2 border-t border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: "flex flex-col items-center gap-0.5 text-primary",
                "data-ocid": "customer_home.nav_home",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-5 h-5" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium", children: t("home", language) })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: "flex flex-col items-center gap-0.5 text-muted-foreground hover:text-foreground transition-colors",
                onClick: () => navigate("/customer/history"),
                "data-ocid": "customer_home.nav_history",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-5 h-5" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: t("myRides", language) })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: "flex flex-col items-center gap-0.5 text-muted-foreground hover:text-foreground transition-colors",
                onClick: () => navigate("/customer/profile"),
                "data-ocid": "customer_home.nav_profile",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-5 h-5" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: t("profile", language) })
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}
export {
  CustomerHome as default
};
