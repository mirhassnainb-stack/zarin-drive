import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Bell, CheckCheck, Gift, Wallet } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { t } from "../../i18n/translations";
import { useAppStore } from "../../stores/appStore";
import type { AppNotification } from "../../types";

// Extended mock notifications for all three sections
const ALL_NOTIFICATIONS: AppNotification[] = [
  {
    id: "notif_ride_01",
    type: "ride",
    title: "Ride Completed",
    message: "Your ride to Gwadar Port has been completed. Fare: Rs. 230.",
    read: false,
    createdAt: Date.now() - 2 * 60 * 60 * 1000,
  },
  {
    id: "notif_ride_02",
    type: "ride",
    title: "Driver is Arriving",
    message:
      "Ahmed Baloch is 3 mins away in a White Toyota Corolla (BAL-2024-001).",
    read: false,
    createdAt: Date.now() - 5 * 60 * 60 * 1000,
  },
  {
    id: "notif_ride_03",
    type: "ride",
    title: "Ride Cancelled",
    message:
      "Your ride from New Town to CPEC Hub was cancelled. No charge applied.",
    read: true,
    createdAt: Date.now() - 20 * 24 * 60 * 60 * 1000,
  },
  {
    id: "notif_promo_01",
    type: "promo",
    title: "20% Off Your Next Ride!",
    message:
      "Use code ZARIN20 to get 20% off your next booking. Valid till Sunday.",
    read: false,
    createdAt: Date.now() - 1 * 60 * 60 * 1000,
  },
  {
    id: "notif_promo_02",
    type: "promo",
    title: "Free Ride on Your Birthday! 🎂",
    message:
      "Zarin Drive offers one free ride up to Rs. 300 on your birthday. Check eligibility.",
    read: true,
    createdAt: Date.now() - 3 * 24 * 60 * 60 * 1000,
  },
  {
    id: "notif_promo_03",
    type: "promo",
    title: "Refer & Earn Rs. 150",
    message:
      "Invite a friend to Zarin Drive. You both get Rs. 150 wallet credit after their first ride.",
    read: true,
    createdAt: Date.now() - 7 * 24 * 60 * 60 * 1000,
  },
  {
    id: "notif_wallet_01",
    type: "wallet",
    title: "Wallet Credited — Rs. 500",
    message: "Rs. 500 has been added to your Zarin Drive wallet via Easypaisa.",
    read: false,
    createdAt: Date.now() - 4 * 24 * 60 * 60 * 1000,
  },
  {
    id: "notif_wallet_02",
    type: "wallet",
    title: "Wallet Credited — Rs. 1,000",
    message:
      "Rs. 1,000 has been added to your wallet via JazzCash. Balance: Rs. 1,500.",
    read: true,
    createdAt: Date.now() - 8 * 24 * 60 * 60 * 1000,
  },
  {
    id: "notif_wallet_03",
    type: "wallet",
    title: "Ride Deduction — Rs. 230",
    message:
      "Rs. 230 was deducted for your ride to Gwadar Port. Remaining balance: Rs. 1,270.",
    read: true,
    createdAt: Date.now() - 2 * 24 * 60 * 60 * 1000,
  },
];

function timeAgo(ts: number, lang: "en" | "ur"): string {
  const diffMs = Date.now() - ts;
  const mins = Math.floor(diffMs / 60000);
  const hours = Math.floor(diffMs / 3600000);
  const days = Math.floor(diffMs / 86400000);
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
    labelUr: "سواری اپڈیٹس",
  },
  promo: {
    icon: Gift,
    color: "text-primary",
    bg: "bg-primary/10",
    label: "Promotions",
    labelUr: "پروموشنز",
  },
  wallet: {
    icon: Wallet,
    color: "text-green-400",
    bg: "bg-green-500/10",
    label: "Wallet Alerts",
    labelUr: "والیٹ الرٹس",
  },
} as const;

type SectionType = keyof typeof SECTION_META;

function NotificationItem({
  notif,
  onRead,
  language,
  idx,
}: {
  notif: AppNotification;
  onRead: (id: string) => void;
  language: "en" | "ur";
  idx: number;
}) {
  const meta = SECTION_META[notif.type as SectionType] ?? SECTION_META.ride;
  const Icon = meta.icon;
  return (
    <button
      type="button"
      className={`w-full flex items-start gap-3 p-3 rounded-xl border text-left transition-smooth hover:border-primary/30 ${
        notif.read ? "bg-card border-border" : "bg-primary/5 border-primary/20"
      }`}
      onClick={() => onRead(notif.id)}
      data-ocid={`customer_notifications.item.${idx + 1}`}
    >
      <div
        className={`w-9 h-9 rounded-full ${meta.bg} flex items-center justify-center shrink-0 mt-0.5`}
      >
        <Icon className={`w-4 h-4 ${meta.color}`} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 mb-0.5">
          <p className="text-sm font-semibold text-foreground truncate">
            {notif.title}
          </p>
          {!notif.read && (
            <span
              className="w-2 h-2 rounded-full bg-blue-500 shrink-0"
              aria-label="Unread"
            />
          )}
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">
          {notif.message}
        </p>
        <p className="text-xs text-muted-foreground/60 mt-1">
          {timeAgo(notif.createdAt, language)}
        </p>
      </div>
    </button>
  );
}

export default function CustomerNotifications() {
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const [notifications, setNotifications] =
    useState<AppNotification[]>(ALL_NOTIFICATIONS);

  const unreadCount = notifications.filter((n) => !n.read).length;

  function markAllRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }

  function markOneRead(id: string) {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
  }

  const SECTIONS: SectionType[] = ["ride", "promo", "wallet"];

  return (
    <div
      className="min-h-screen bg-background"
      data-ocid="customer_notifications.page"
    >
      {/* Header */}
      <header className="bg-card border-b border-border px-4 py-3 flex items-center gap-3 sticky top-0 z-10">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate("/customer/profile")}
          data-ocid="customer_notifications.back"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="font-display font-bold text-foreground flex-1">
          {t("notifications", language)}
          {unreadCount > 0 && (
            <Badge className="ml-2 text-xs px-1.5 py-0.5 bg-blue-500 text-white">
              {unreadCount}
            </Badge>
          )}
        </h1>
        <Button
          variant="ghost"
          size="sm"
          onClick={markAllRead}
          className="gap-1 text-xs text-muted-foreground hover:text-foreground"
          disabled={unreadCount === 0}
          data-ocid="customer_notifications.mark_all_read"
        >
          <CheckCheck className="w-4 h-4" />
          {language === "ur" ? "سب پڑھیں" : "Mark all read"}
        </Button>
      </header>

      {/* Sections */}
      <div className="p-4 space-y-6">
        {SECTIONS.map((section) => {
          const sectionNotifs = notifications.filter((n) => n.type === section);
          const meta = SECTION_META[section];
          const Icon = meta.icon;
          const sectionUnread = sectionNotifs.filter((n) => !n.read).length;

          return (
            <div
              key={section}
              data-ocid={`customer_notifications.${section}_section`}
            >
              {/* Section header */}
              <div className="flex items-center gap-2 mb-3">
                <div
                  className={`w-7 h-7 rounded-lg ${meta.bg} flex items-center justify-center`}
                >
                  <Icon className={`w-3.5 h-3.5 ${meta.color}`} />
                </div>
                <h2 className="text-sm font-bold text-foreground">
                  {language === "ur" ? meta.labelUr : meta.label}
                </h2>
                {sectionUnread > 0 && (
                  <Badge
                    variant="outline"
                    className="text-xs ml-auto border-blue-500/40 text-blue-400"
                  >
                    {sectionUnread} {language === "ur" ? "نئی" : "new"}
                  </Badge>
                )}
                {section === "promo" && sectionNotifs.some((n) => !n.read) && (
                  <Badge className="text-xs bg-primary text-primary-foreground ml-1">
                    {language === "ur" ? "آفر" : "OFFER"}
                  </Badge>
                )}
              </div>

              {/* Notification items */}
              {sectionNotifs.length === 0 ? (
                <div
                  className="text-center py-6 text-muted-foreground text-sm"
                  data-ocid={`customer_notifications.${section}.empty_state`}
                >
                  {language === "ur" ? "کوئی اطلاع نہیں" : "No notifications"}
                </div>
              ) : (
                <div className="space-y-2">
                  {sectionNotifs.map((notif, idx) => (
                    <NotificationItem
                      key={notif.id}
                      notif={notif}
                      onRead={markOneRead}
                      language={language}
                      idx={idx}
                    />
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {notifications.length === 0 && (
          <div
            className="text-center py-20"
            data-ocid="customer_notifications.empty_state"
          >
            <Bell className="w-12 h-12 text-muted-foreground/40 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-foreground mb-2">
              {language === "ur" ? "کوئی اطلاع نہیں" : "No notifications yet"}
            </h3>
            <p className="text-sm text-muted-foreground">
              {language === "ur"
                ? "سواری بک کریں اور اپڈیٹس یہاں نظر آئیں گی"
                : "Book a ride and updates will appear here"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
