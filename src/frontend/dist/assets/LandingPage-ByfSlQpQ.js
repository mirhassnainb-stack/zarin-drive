import { u as useNavigate, a as useAppStore, r as reactExports, j as jsxRuntimeExports } from "./index-Dr4EORmf.js";
import { B as Badge } from "./badge-4I9EQ4oY.js";
import { B as Button } from "./button-CFqrBJtt.js";
import { L as LanguageToggle, T as ThemeToggle } from "./ThemeToggle-D0ba2nmm.js";
import { c as createLucideIcon, t } from "./translations-DHB6j-_C.js";
import { C as Car } from "./car-Br5ideDy.js";
import { M as MapPin } from "./map-pin-Cn8I6e22.js";
import { Z as Zap } from "./zap-DOguwqS3.js";
import { S as Shield } from "./shield-GCQcgy3G.js";
import { S as Star } from "./star-Cgfb6IQa.js";
import { U as Users } from "./users-DJM7hSuF.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M2 20h.01", key: "4haj6o" }],
  ["path", { d: "M7 20v-4", key: "j294jx" }],
  ["path", { d: "M12 20v-8", key: "i3yub9" }],
  ["path", { d: "M17 20V8", key: "1tkaf5" }],
  ["path", { d: "M22 4v16", key: "sih9yq" }]
];
const Signal = createLucideIcon("signal", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 5.17-2.69", key: "1dl1wf" }],
  ["path", { d: "M19 12.859a10 10 0 0 0-2.007-1.523", key: "4k23kn" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 4.177-2.643", key: "1grhjp" }],
  ["path", { d: "M22 8.82a15 15 0 0 0-11.288-3.764", key: "z3jwby" }],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
];
const WifiOff = createLucideIcon("wifi-off", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
];
const Wifi = createLucideIcon("wifi", __iconNode);
const FEATURES = [
  {
    icon: Zap,
    title: "Instant Booking",
    titleUr: "فوری بکنگ",
    desc: "Book a ride in seconds",
    descUr: "سیکنڈوں میں سواری بک کریں"
  },
  {
    icon: Shield,
    title: "Safe & Secure",
    titleUr: "محفوظ",
    desc: "SOS, trip sharing, OTP verification",
    descUr: "ایس او ایس، سفر شیئرنگ، OTP تصدیق"
  },
  {
    icon: Star,
    title: "Top Rated Drivers",
    titleUr: "اعلی درجہ بند ڈرائیور",
    desc: "Verified, rated professionals",
    descUr: "تصدیق شدہ، درجہ بند پیشہ ور"
  },
  {
    icon: Users,
    title: "4 Vehicle Types",
    titleUr: "4 گاڑی کی اقسام",
    desc: "Bike, Rickshaw, Car, Premium",
    descUr: "موٹرسائیکل، رکشہ، کار، پریمیم"
  }
];
const STATS = [
  { value: "5,000+", label: "Happy Riders", labelUr: "خوش سواریاں" },
  { value: "200+", label: "Active Drivers", labelUr: "فعال ڈرائیور" },
  { value: "4.8★", label: "Average Rating", labelUr: "اوسط درجہ بندی" },
  { value: "15+", label: "Gwadar Zones", labelUr: "گوادر زون" }
];
function SplashScreen({ onDone }) {
  const [progress, setProgress] = reactExports.useState(0);
  reactExports.useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(onDone, 200);
          return 100;
        }
        return p + 5;
      });
    }, 90);
    return () => clearInterval(interval);
  }, [onDone]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "fixed inset-0 bg-[#0a0a0a] z-50 flex flex-col items-center justify-center",
      "data-ocid": "splash.screen",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "animate-spin-slow w-24 h-24 rounded-full border-4 border-[#FFD700]/20 border-t-[#FFD700]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Car, { className: "w-10 h-10 text-[#FFD700]" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative overflow-hidden mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h1",
          {
            className: "font-display text-5xl font-black text-[#FFD700] tracking-tight",
            style: {
              backgroundImage: "linear-gradient(90deg, #b8860b 0%, #FFD700 40%, #fffacd 60%, #FFD700 80%, #b8860b 100%)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              animation: "shimmer-text 2s linear infinite"
            },
            children: "Zarin Drive"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#FFD700]/60 text-sm mb-10 font-medium", children: "Fast, Safe & Reliable Rides in Gwadar" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-48 h-1.5 bg-[#1a1a1a] rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "h-full bg-[#FFD700] rounded-full transition-all duration-100",
            style: { width: `${progress}%` }
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
        @keyframes shimmer-text {
          0% { background-position: 200% center; }
          100% { background-position: -200% center; }
        }
      ` })
      ]
    }
  );
}
function StatusBar() {
  const [isOnline, setIsOnline] = reactExports.useState(navigator.onLine);
  const [gpsAvailable, setGpsAvailable] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        () => setGpsAvailable(true),
        () => setGpsAvailable(false),
        { timeout: 3e3 }
      );
    }
    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-3 text-xs",
      "data-ocid": "landing.status_bar",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: `flex items-center gap-1 ${isOnline ? "text-green-500" : "text-red-400"}`,
            children: [
              isOnline ? /* @__PURE__ */ jsxRuntimeExports.jsx(Wifi, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(WifiOff, { className: "w-3.5 h-3.5" }),
              isOnline ? "Online" : "Offline"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-border", children: "|" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: `flex items-center gap-1 ${gpsAvailable ? "text-green-500" : "text-muted-foreground"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Signal, { className: "w-3.5 h-3.5" }),
              "GPS ",
              gpsAvailable ? "Active" : "Inactive"
            ]
          }
        )
      ]
    }
  );
}
function LandingPage() {
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const [showSplash, setShowSplash] = reactExports.useState(true);
  const [visible, setVisible] = reactExports.useState(false);
  const handleSplashDone = () => {
    setShowSplash(false);
    setTimeout(() => setVisible(true), 50);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    showSplash && /* @__PURE__ */ jsxRuntimeExports.jsx(SplashScreen, { onDone: handleSplashDone }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "min-h-screen bg-background flex flex-col",
        "data-ocid": "landing.page",
        style: {
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(12px)",
          transition: "opacity 0.6s ease, transform 0.6s ease"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "bg-card border-b border-border sticky top-0 z-40 shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4 py-3 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Car, { className: "w-4 h-4 text-primary-foreground" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-lg text-foreground", children: "Zarin Drive" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden sm:block", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBar, {}) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(LanguageToggle, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ThemeToggle, {})
            ] })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "flex-1 flex flex-col items-center justify-center text-center px-4 py-20 bg-background relative overflow-hidden", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,215,0,0.1),transparent_65%)]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(255,165,0,0.06),transparent_60%)]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "outline",
                className: "mb-6 border-primary/40 text-primary bg-primary/10 px-4 py-1.5 animate-float-up",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3 h-3 mr-1" }),
                  "Gwadar, Balochistan"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h1",
              {
                className: "font-display text-5xl md:text-7xl font-black mb-4 leading-tight animate-float-up",
                style: {
                  backgroundImage: "linear-gradient(135deg, #b8860b 0%, #FFD700 40%, #fffacd 65%, #FFD700 85%, #b8860b 100%)",
                  backgroundSize: "200% auto",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  animationDelay: "0.1s"
                },
                children: language === "ur" ? "زرین ڈرائیو" : "Zarin Drive"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-xl md:text-2xl text-muted-foreground mb-2 max-w-2xl animate-float-up",
                style: { animationDelay: "0.15s" },
                children: t("appTagline", language)
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-sm text-primary font-semibold mb-12 animate-float-up",
                style: { animationDelay: "0.2s" },
                children: language === "ur" ? "گوادر کی پریمیم رائیڈ سروس" : "Gwadar's Premium Ride-Hailing Service"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "sm:hidden mb-6 animate-float-up",
                style: { animationDelay: "0.22s" },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBar, {})
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex flex-col sm:flex-row gap-4 w-full max-w-md animate-float-up",
                style: { animationDelay: "0.25s" },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => navigate("/customer/login"),
                      "data-ocid": "landing.customer_button",
                      className: "flex-1 h-16 flex items-center justify-center gap-3 rounded-xl font-bold text-[#0a0a0a] text-base transition-smooth hover:scale-[1.03] active:scale-[0.98] shadow-gold",
                      style: { background: "#FFD700" },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Car, { className: "w-5 h-5" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex flex-col text-left leading-tight", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base font-black", children: language === "ur" ? "سواری بک کریں" : "Book a Ride" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium opacity-70", children: language === "ur" ? "زرین ڈرائیو" : "Zarin Drive — Customer" })
                        ] })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => navigate("/driver/login"),
                      "data-ocid": "landing.driver_button",
                      className: "flex-1 h-16 flex items-center justify-center gap-3 rounded-xl font-bold text-[#FFD700] text-base border-2 border-[#FFD700] transition-smooth hover:scale-[1.03] hover:bg-[#FFD700]/5 active:scale-[0.98]",
                      style: { background: "#0a0a0a" },
                      children: [
                        "🚗",
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex flex-col text-left leading-tight", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base font-black", children: language === "ur" ? "ڈرائیور پورٹل" : "Driver Portal" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium opacity-70", children: language === "ur" ? "زرین پرو" : "Zarin Pro — Driver" })
                        ] })
                      ]
                    }
                  )
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-y border-border py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-4xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center", children: STATS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-3xl font-black text-primary mb-1", children: s.value }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground", children: language === "ur" ? s.labelUr : s.label })
          ] }, s.value)) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/30 py-16 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl font-display font-bold text-center text-foreground mb-10", children: language === "ur" ? "کیوں زرین ڈرائیو؟" : "Why Zarin Drive?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-6", children: FEATURES.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "bg-card rounded-xl p-6 border border-border flex items-start gap-4 hover:border-primary/30 transition-smooth",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(f.icon, { className: "w-5 h-5 text-primary" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-foreground mb-1", children: language === "ur" ? f.titleUr : f.title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground", children: language === "ur" ? f.descUr : f.desc })
                  ] })
                ]
              },
              f.title
            )) })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-16 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-display font-bold text-foreground mb-3", children: language === "ur" ? "ڈرائیور ہیں؟ زرین پرو جوائن کریں" : "Are you a Driver? Join Zarin Pro" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6", children: language === "ur" ? "زیادہ کمائیں، سمارٹ چلائیں" : "Earn more with flexible working hours in Gwadar" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                size: "lg",
                className: "border-primary text-primary hover:bg-primary hover:text-primary-foreground",
                onClick: () => navigate("/driver/login"),
                "data-ocid": "landing.driver_cta",
                children: language === "ur" ? "زرین پرو پورٹل" : "Zarin Pro Portal"
              }
            )
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "bg-card border-t border-border py-6 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            "© ",
            (/* @__PURE__ */ new Date()).getFullYear(),
            ". Built with love using",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`,
                target: "_blank",
                rel: "noreferrer",
                className: "text-primary underline",
                children: "caffeine.ai"
              }
            )
          ] }) })
        ]
      }
    )
  ] });
}
export {
  LandingPage as default
};
