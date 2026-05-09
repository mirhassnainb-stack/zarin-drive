import { u as useNavigate, a as useAppStore, r as reactExports, j as jsxRuntimeExports } from "./index-Dr4EORmf.js";
import { B as Badge } from "./badge-4I9EQ4oY.js";
import { B as Button } from "./button-CFqrBJtt.js";
import { c as createLucideIcon, t } from "./translations-DHB6j-_C.js";
import { A as ArrowLeft } from "./arrow-left-DqQelq-Q.js";
import { W as Wallet } from "./wallet-DFmxsiMN.js";
import { B as Bell } from "./bell-n4S9pQgo.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M18 6 7 17l-5-5", key: "116fxf" }],
  ["path", { d: "m22 10-7.5 7.5L13 16", key: "ke71qq" }]
];
const CheckCheck = createLucideIcon("check-check", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { x: "3", y: "8", width: "18", height: "4", rx: "1", key: "bkv52" }],
  ["path", { d: "M12 8v13", key: "1c76mn" }],
  ["path", { d: "M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7", key: "6wjy6b" }],
  [
    "path",
    {
      d: "M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5",
      key: "1ihvrl"
    }
  ]
];
const Gift = createLucideIcon("gift", __iconNode);
const ALL_NOTIFICATIONS = [
  {
    id: "notif_ride_01",
    type: "ride",
    title: "Ride Completed",
    message: "Your ride to Gwadar Port has been completed. Fare: Rs. 230.",
    read: false,
    createdAt: Date.now() - 2 * 60 * 60 * 1e3
  },
  {
    id: "notif_ride_02",
    type: "ride",
    title: "Driver is Arriving",
    message: "Ahmed Baloch is 3 mins away in a White Toyota Corolla (BAL-2024-001).",
    read: false,
    createdAt: Date.now() - 5 * 60 * 60 * 1e3
  },
  {
    id: "notif_ride_03",
    type: "ride",
    title: "Ride Cancelled",
    message: "Your ride from New Town to CPEC Hub was cancelled. No charge applied.",
    read: true,
    createdAt: Date.now() - 20 * 24 * 60 * 60 * 1e3
  },
  {
    id: "notif_promo_01",
    type: "promo",
    title: "20% Off Your Next Ride!",
    message: "Use code ZARIN20 to get 20% off your next booking. Valid till Sunday.",
    read: false,
    createdAt: Date.now() - 1 * 60 * 60 * 1e3
  },
  {
    id: "notif_promo_02",
    type: "promo",
    title: "Free Ride on Your Birthday! 🎂",
    message: "Zarin Drive offers one free ride up to Rs. 300 on your birthday. Check eligibility.",
    read: true,
    createdAt: Date.now() - 3 * 24 * 60 * 60 * 1e3
  },
  {
    id: "notif_promo_03",
    type: "promo",
    title: "Refer & Earn Rs. 150",
    message: "Invite a friend to Zarin Drive. You both get Rs. 150 wallet credit after their first ride.",
    read: true,
    createdAt: Date.now() - 7 * 24 * 60 * 60 * 1e3
  },
  {
    id: "notif_wallet_01",
    type: "wallet",
    title: "Wallet Credited — Rs. 500",
    message: "Rs. 500 has been added to your Zarin Drive wallet via Easypaisa.",
    read: false,
    createdAt: Date.now() - 4 * 24 * 60 * 60 * 1e3
  },
  {
    id: "notif_wallet_02",
    type: "wallet",
    title: "Wallet Credited — Rs. 1,000",
    message: "Rs. 1,000 has been added to your wallet via JazzCash. Balance: Rs. 1,500.",
    read: true,
    createdAt: Date.now() - 8 * 24 * 60 * 60 * 1e3
  },
  {
    id: "notif_wallet_03",
    type: "wallet",
    title: "Ride Deduction — Rs. 230",
    message: "Rs. 230 was deducted for your ride to Gwadar Port. Remaining balance: Rs. 1,270.",
    read: true,
    createdAt: Date.now() - 2 * 24 * 60 * 60 * 1e3
  }
];
function timeAgo(ts, lang) {
  const diffMs = Date.now() - ts;
  const mins = Math.floor(diffMs / 6e4);
  const hours = Math.floor(diffMs / 36e5);
  const days = Math.floor(diffMs / 864e5);
  if (mins < 60) return lang === "ur" ? `${mins} منٹ پہلے` : `${mins}m ago`;
  if (hours < 24)
    return lang === "ur" ? `${hours} گھنٹے پہلے` : `${hours}h ago`;
  return lang === "ur" ? `${days} دن پہلے` : `${days}d ago`;
}
const SECTION_META = {
  ride: {
    icon: Bell,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    label: "Ride Updates",
    labelUr: "سواری اپڈیٹس"
  },
  promo: {
    icon: Gift,
    color: "text-primary",
    bg: "bg-primary/10",
    label: "Promotions",
    labelUr: "پروموشنز"
  },
  wallet: {
    icon: Wallet,
    color: "text-green-400",
    bg: "bg-green-500/10",
    label: "Wallet Alerts",
    labelUr: "والیٹ الرٹس"
  }
};
function NotificationItem({
  notif,
  onRead,
  language,
  idx
}) {
  const meta = SECTION_META[notif.type] ?? SECTION_META.ride;
  const Icon = meta.icon;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      className: `w-full flex items-start gap-3 p-3 rounded-xl border text-left transition-smooth hover:border-primary/30 ${notif.read ? "bg-card border-border" : "bg-primary/5 border-primary/20"}`,
      onClick: () => onRead(notif.id),
      "data-ocid": `customer_notifications.item.${idx + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `w-9 h-9 rounded-full ${meta.bg} flex items-center justify-center shrink-0 mt-0.5`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `w-4 h-4 ${meta.color}` })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mb-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground truncate", children: notif.title }),
            !notif.read && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "w-2 h-2 rounded-full bg-blue-500 shrink-0",
                "aria-label": "Unread"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: notif.message }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground/60 mt-1", children: timeAgo(notif.createdAt, language) })
        ] })
      ]
    }
  );
}
function CustomerNotifications() {
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const [notifications, setNotifications] = reactExports.useState(ALL_NOTIFICATIONS);
  const unreadCount = notifications.filter((n) => !n.read).length;
  function markAllRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }
  function markOneRead(id) {
    setNotifications(
      (prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n)
    );
  }
  const SECTIONS = ["ride", "promo", "wallet"];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen bg-background",
      "data-ocid": "customer_notifications.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "bg-card border-b border-border px-4 py-3 flex items-center gap-3 sticky top-0 z-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              onClick: () => navigate("/customer/profile"),
              "data-ocid": "customer_notifications.back",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-5 h-5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-foreground flex-1", children: [
            t("notifications", language),
            unreadCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "ml-2 text-xs px-1.5 py-0.5 bg-blue-500 text-white", children: unreadCount })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "ghost",
              size: "sm",
              onClick: markAllRead,
              className: "gap-1 text-xs text-muted-foreground hover:text-foreground",
              disabled: unreadCount === 0,
              "data-ocid": "customer_notifications.mark_all_read",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CheckCheck, { className: "w-4 h-4" }),
                language === "ur" ? "سب پڑھیں" : "Mark all read"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-6", children: [
          SECTIONS.map((section) => {
            const sectionNotifs = notifications.filter((n) => n.type === section);
            const meta = SECTION_META[section];
            const Icon = meta.icon;
            const sectionUnread = sectionNotifs.filter((n) => !n.read).length;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                "data-ocid": `customer_notifications.${section}_section`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: `w-7 h-7 rounded-lg ${meta.bg} flex items-center justify-center`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `w-3.5 h-3.5 ${meta.color}` })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-bold text-foreground", children: language === "ur" ? meta.labelUr : meta.label }),
                    sectionUnread > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Badge,
                      {
                        variant: "outline",
                        className: "text-xs ml-auto border-blue-500/40 text-blue-400",
                        children: [
                          sectionUnread,
                          " ",
                          language === "ur" ? "نئی" : "new"
                        ]
                      }
                    ),
                    section === "promo" && sectionNotifs.some((n) => !n.read) && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "text-xs bg-primary text-primary-foreground ml-1", children: language === "ur" ? "آفر" : "OFFER" })
                  ] }),
                  sectionNotifs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "text-center py-6 text-muted-foreground text-sm",
                      "data-ocid": `customer_notifications.${section}.empty_state`,
                      children: language === "ur" ? "کوئی اطلاع نہیں" : "No notifications"
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: sectionNotifs.map((notif, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    NotificationItem,
                    {
                      notif,
                      onRead: markOneRead,
                      language,
                      idx
                    },
                    notif.id
                  )) })
                ]
              },
              section
            );
          }),
          notifications.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "text-center py-20",
              "data-ocid": "customer_notifications.empty_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-12 h-12 text-muted-foreground/40 mx-auto mb-4" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-bold text-foreground mb-2", children: language === "ur" ? "کوئی اطلاع نہیں" : "No notifications yet" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: language === "ur" ? "سواری بک کریں اور اپڈیٹس یہاں نظر آئیں گی" : "Book a ride and updates will appear here" })
              ]
            }
          )
        ] })
      ]
    }
  );
}
export {
  CustomerNotifications as default
};
