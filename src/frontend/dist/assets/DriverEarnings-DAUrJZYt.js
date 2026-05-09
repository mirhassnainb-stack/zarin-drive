import { u as useNavigate, a as useAppStore, r as reactExports, j as jsxRuntimeExports } from "./index-Dr4EORmf.js";
import { B as Badge } from "./badge-4I9EQ4oY.js";
import { B as Button } from "./button-CFqrBJtt.js";
import { R as RideCardSkeleton } from "./LoadingSkeleton-BRIhp5Fb.js";
import { t } from "./translations-DHB6j-_C.js";
import { c as getDriverRides } from "./api-DbWRpQvw.js";
import { A as ArrowLeft } from "./arrow-left-DqQelq-Q.js";
import { T as TrendingUp } from "./trending-up-TbvSzdcx.js";
import { W as Wallet } from "./wallet-DFmxsiMN.js";
import { T as Trophy } from "./trophy-BZEOqrKe.js";
import { C as ChevronUp } from "./chevron-up-B-pA6jcz.js";
import { S as Star } from "./star-Cgfb6IQa.js";
import { C as ChevronRight } from "./chevron-right-CLwLqhn6.js";
import "./mockData-CdDI5pk5.js";
const RANK_CONFIG = {
  Gold: {
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
    border: "border-yellow-400/30",
    icon: "🥇",
    limit: 3e3,
    benefits: [
      "Priority ride assignments",
      "20% commission rate",
      "Instant payouts"
    ]
  },
  Diamond: {
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    border: "border-blue-400/30",
    icon: "💎",
    limit: 5e3,
    benefits: [
      "Premium ride assignments",
      "18% commission rate",
      "Bonus on 10+ rides/day"
    ]
  },
  Platinum: {
    color: "text-purple-400",
    bg: "bg-purple-400/10",
    border: "border-purple-400/30",
    icon: "🏆",
    limit: 8e3,
    benefits: [
      "VIP customer matching",
      "15% commission rate",
      "Weekly bonus Rs.500"
    ]
  }
};
const WEEKLY_BREAKDOWN = [
  { day: "Mon", amount: 1800 },
  { day: "Tue", amount: 2400 },
  { day: "Wed", amount: 1600 },
  { day: "Thu", amount: 3200 },
  { day: "Fri", amount: 2900 },
  { day: "Sat", amount: 4100 },
  { day: "Sun", amount: 1850 }
];
function DriverEarnings() {
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const driver = useAppStore((s) => s.currentDriver);
  const [rides, setRides] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(true);
  reactExports.useEffect(() => {
    getDriverRides(driver.id).then((r) => {
      setRides(r);
      setLoading(false);
    });
  }, [driver.id]);
  const rankCfg = RANK_CONFIG[driver.rank];
  const rankProgress = Math.min(
    driver.walletBalance / driver.rankLimit * 100,
    100
  );
  const commission = Math.round(driver.todayEarnings * 0.2);
  const net = driver.todayEarnings - commission;
  const maxWeekly = Math.max(...WEEKLY_BREAKDOWN.map((d) => d.amount));
  const nextRank = driver.rank === "Gold" ? "Diamond" : driver.rank === "Diamond" ? "Platinum" : null;
  const nextRankLimit = driver.rank === "Gold" ? 5e3 : driver.rank === "Diamond" ? 8e3 : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen bg-background pb-6",
      "data-ocid": "driver_earnings.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "bg-card border-b border-border px-4 py-3 flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              onClick: () => navigate("/driver/home"),
              "data-ocid": "driver_earnings.back",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-5 h-5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-foreground flex-1", children: "Earnings Dashboard" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Badge,
            {
              variant: "outline",
              className: `${rankCfg.color} ${rankCfg.border}`,
              children: [
                rankCfg.icon,
                " ",
                driver.rank
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border-b border-border p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: t("todayEarnings", language) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-4xl font-black text-primary mb-4", children: [
            "Rs. ",
            driver.todayEarnings.toLocaleString()
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center p-3 bg-muted/30 rounded-xl", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold text-foreground", children: [
                "Rs. ",
                driver.todayEarnings.toLocaleString()
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Gross" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center p-3 bg-destructive/5 rounded-xl border border-destructive/20", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold text-destructive", children: [
                "− Rs. ",
                commission.toLocaleString()
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "20% Commission" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center p-3 bg-green-500/10 rounded-xl border border-green-500/20", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold text-green-500", children: [
                "Rs. ",
                net.toLocaleString()
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("netEarnings", language) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/30 border-b border-border p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-foreground mb-1 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-4 h-4" }),
            " ",
            t("weeklyEarnings", language)
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-2xl font-black text-foreground mb-4", children: [
            "Rs. ",
            driver.weeklyEarnings.toLocaleString()
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end gap-2 h-32", children: WEEKLY_BREAKDOWN.map((day) => {
            const height = Math.round(day.amount / maxWeekly * 100);
            const isSat = day.day === "Sat";
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex-1 flex flex-col items-center gap-1",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground mb-0.5", children: day.amount >= 1e3 ? `${(day.amount / 1e3).toFixed(1)}k` : day.amount }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: `w-full rounded-t-md transition-all ${isSat ? "bg-primary" : "bg-primary/50 hover:bg-primary/70"}`,
                      style: { height: `${height}%`, minHeight: "4px" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: day.day })
                ]
              },
              day.day
            );
          }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 p-4 bg-card border border-border rounded-xl mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-9 h-9 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("walletBalance", language) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-2xl font-black text-primary", children: [
                "Rs. ",
                driver.walletBalance.toLocaleString()
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "outline",
                className: "border-primary/30 text-primary text-xs",
                children: [
                  t("walletLimit", language),
                  ": Rs.",
                  driver.rankLimit.toLocaleString()
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: `p-4 rounded-xl border-2 ${rankCfg.bg} ${rankCfg.border} mb-4`,
              "data-ocid": "driver_earnings.rank_card",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: `w-5 h-5 ${rankCfg.color}` }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `font-black text-lg ${rankCfg.color}`, children: [
                      rankCfg.icon,
                      " ",
                      driver.rank,
                      " Rank"
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Badge,
                    {
                      variant: "outline",
                      className: `${rankCfg.color} ${rankCfg.border}`,
                      children: [
                        "Limit: Rs. ",
                        driver.rankLimit.toLocaleString()
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1 mb-3", children: rankCfg.benefits.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "li",
                  {
                    className: `text-xs flex items-center gap-1.5 ${rankCfg.color}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-60", children: "✓" }),
                      " ",
                      b
                    ]
                  },
                  b
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Wallet Progress" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium text-foreground", children: [
                      "Rs. ",
                      driver.walletBalance.toLocaleString(),
                      " /",
                      " ",
                      driver.rankLimit.toLocaleString()
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-2.5 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: `h-full rounded-full transition-all ${rankProgress >= 90 ? "bg-destructive" : "bg-primary"}`,
                      style: { width: `${rankProgress}%` }
                    }
                  ) }),
                  rankProgress >= 90 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-destructive font-medium", children: [
                    "⚠️ ",
                    t("accountPaused", language)
                  ] }),
                  nextRank && nextRankLimit && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-3 h-3" }),
                    " Upgrade to ",
                    nextRank,
                    " at Rs.",
                    nextRankLimit.toLocaleString(),
                    " wallet limit"
                  ] })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-foreground mb-3 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-4 h-4" }),
            " Ride History"
          ] }),
          loading ? ["a", "b", "c"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(RideCardSkeleton, {}, k)) : rides.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "text-center py-8 text-muted-foreground",
              "data-ocid": "driver_earnings.empty_state",
              children: "No rides yet"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: rides.slice(0, 8).map((ride, idx) => {
            const rideNet = Math.round(ride.fare * 0.8);
            const rideComm = ride.fare - rideNet;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "bg-card border border-border rounded-xl p-4",
                "data-ocid": `driver_earnings.item.${idx + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-start", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-foreground truncate", children: [
                        ride.pickup.name,
                        " → ",
                        ride.dropoff.name
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                        new Date(ride.createdAt).toLocaleDateString("en-PK", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric"
                        }),
                        " ",
                        "· ",
                        ride.distance,
                        " km · #",
                        ride.id.slice(-5)
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right ml-3 shrink-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground line-through", children: [
                        "Rs. ",
                        ride.fare
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-destructive", children: [
                        "−Rs.",
                        rideComm
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold text-primary", children: [
                        "Rs. ",
                        rideNet
                      ] })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Badge,
                      {
                        variant: "outline",
                        className: "text-xs border-green-500/30 text-green-600",
                        children: ride.paymentMethod
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3 h-3 text-muted-foreground ml-auto" })
                  ] })
                ]
              },
              ride.id
            );
          }) })
        ] })
      ]
    }
  );
}
export {
  DriverEarnings as default
};
