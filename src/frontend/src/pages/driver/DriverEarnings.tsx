import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  ChevronRight,
  ChevronUp,
  Star,
  TrendingUp,
  Trophy,
  Wallet,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { RideCardSkeleton } from "../../components/shared/LoadingSkeleton";
import { t } from "../../i18n/translations";
import { getDriverRides } from "../../lib/api";
import { useAppStore } from "../../stores/appStore";
import type { Ride } from "../../types";

const RANK_CONFIG = {
  Gold: {
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
    border: "border-yellow-400/30",
    icon: "🥇",
    limit: 3000,
    benefits: [
      "Priority ride assignments",
      "20% commission rate",
      "Instant payouts",
    ],
  },
  Diamond: {
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    border: "border-blue-400/30",
    icon: "💎",
    limit: 5000,
    benefits: [
      "Premium ride assignments",
      "18% commission rate",
      "Bonus on 10+ rides/day",
    ],
  },
  Platinum: {
    color: "text-purple-400",
    bg: "bg-purple-400/10",
    border: "border-purple-400/30",
    icon: "🏆",
    limit: 8000,
    benefits: [
      "VIP customer matching",
      "15% commission rate",
      "Weekly bonus Rs.500",
    ],
  },
};

const WEEKLY_BREAKDOWN = [
  { day: "Mon", amount: 1800 },
  { day: "Tue", amount: 2400 },
  { day: "Wed", amount: 1600 },
  { day: "Thu", amount: 3200 },
  { day: "Fri", amount: 2900 },
  { day: "Sat", amount: 4100 },
  { day: "Sun", amount: 1850 },
];

export default function DriverEarnings() {
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const driver = useAppStore((s) => s.currentDriver)!;
  const [rides, setRides] = useState<Ride[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDriverRides(driver.id).then((r) => {
      setRides(r);
      setLoading(false);
    });
  }, [driver.id]);

  const rankCfg = RANK_CONFIG[driver.rank];
  const rankProgress = Math.min(
    (driver.walletBalance / driver.rankLimit) * 100,
    100,
  );
  const commission = Math.round(driver.todayEarnings * 0.2);
  const net = driver.todayEarnings - commission;
  const maxWeekly = Math.max(...WEEKLY_BREAKDOWN.map((d) => d.amount));
  const nextRank =
    driver.rank === "Gold"
      ? "Diamond"
      : driver.rank === "Diamond"
        ? "Platinum"
        : null;
  const nextRankLimit =
    driver.rank === "Gold" ? 5000 : driver.rank === "Diamond" ? 8000 : null;

  return (
    <div
      className="min-h-screen bg-background pb-6"
      data-ocid="driver_earnings.page"
    >
      {/* Header */}
      <header className="bg-card border-b border-border px-4 py-3 flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate("/driver/home")}
          data-ocid="driver_earnings.back"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="font-display font-bold text-foreground flex-1">
          Earnings Dashboard
        </h1>
        <Badge
          variant="outline"
          className={`${rankCfg.color} ${rankCfg.border}`}
        >
          {rankCfg.icon} {driver.rank}
        </Badge>
      </header>

      {/* Today Summary */}
      <div className="bg-card border-b border-border p-5">
        <p className="text-xs text-muted-foreground mb-1">
          {t("todayEarnings", language)}
        </p>
        <p className="text-4xl font-black text-primary mb-4">
          Rs. {driver.todayEarnings.toLocaleString()}
        </p>
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center p-3 bg-muted/30 rounded-xl">
            <p className="text-sm font-bold text-foreground">
              Rs. {driver.todayEarnings.toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground">Gross</p>
          </div>
          <div className="text-center p-3 bg-destructive/5 rounded-xl border border-destructive/20">
            <p className="text-sm font-bold text-destructive">
              − Rs. {commission.toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground">20% Commission</p>
          </div>
          <div className="text-center p-3 bg-green-500/10 rounded-xl border border-green-500/20">
            <p className="text-sm font-bold text-green-500">
              Rs. {net.toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground">
              {t("netEarnings", language)}
            </p>
          </div>
        </div>
      </div>

      {/* Weekly Bar Chart */}
      <div className="bg-muted/30 border-b border-border p-5">
        <p className="text-sm font-semibold text-foreground mb-1 flex items-center gap-2">
          <TrendingUp className="w-4 h-4" /> {t("weeklyEarnings", language)}
        </p>
        <p className="text-2xl font-black text-foreground mb-4">
          Rs. {driver.weeklyEarnings.toLocaleString()}
        </p>
        <div className="flex items-end gap-2 h-32">
          {WEEKLY_BREAKDOWN.map((day) => {
            const height = Math.round((day.amount / maxWeekly) * 100);
            const isSat = day.day === "Sat";
            return (
              <div
                key={day.day}
                className="flex-1 flex flex-col items-center gap-1"
              >
                <span className="text-xs text-muted-foreground mb-0.5">
                  {day.amount >= 1000
                    ? `${(day.amount / 1000).toFixed(1)}k`
                    : day.amount}
                </span>
                <div
                  className={`w-full rounded-t-md transition-all ${
                    isSat ? "bg-primary" : "bg-primary/50 hover:bg-primary/70"
                  }`}
                  style={{ height: `${height}%`, minHeight: "4px" }}
                />
                <span className="text-xs text-muted-foreground">{day.day}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Wallet Section */}
      <div className="px-4 pt-4">
        <div className="flex items-center gap-3 p-4 bg-card border border-border rounded-xl mb-4">
          <Wallet className="w-9 h-9 text-primary" />
          <div className="flex-1">
            <p className="text-xs text-muted-foreground">
              {t("walletBalance", language)}
            </p>
            <p className="text-2xl font-black text-primary">
              Rs. {driver.walletBalance.toLocaleString()}
            </p>
          </div>
          <Badge
            variant="outline"
            className="border-primary/30 text-primary text-xs"
          >
            {t("walletLimit", language)}: Rs.{driver.rankLimit.toLocaleString()}
          </Badge>
        </div>

        {/* Rank Badge */}
        <div
          className={`p-4 rounded-xl border-2 ${rankCfg.bg} ${rankCfg.border} mb-4`}
          data-ocid="driver_earnings.rank_card"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Trophy className={`w-5 h-5 ${rankCfg.color}`} />
              <span className={`font-black text-lg ${rankCfg.color}`}>
                {rankCfg.icon} {driver.rank} Rank
              </span>
            </div>
            <Badge
              variant="outline"
              className={`${rankCfg.color} ${rankCfg.border}`}
            >
              Limit: Rs. {driver.rankLimit.toLocaleString()}
            </Badge>
          </div>

          {/* Benefits */}
          <ul className="space-y-1 mb-3">
            {rankCfg.benefits.map((b) => (
              <li
                key={b}
                className={`text-xs flex items-center gap-1.5 ${rankCfg.color}`}
              >
                <span className="opacity-60">✓</span> {b}
              </li>
            ))}
          </ul>

          {/* Progress Bar */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Wallet Progress</span>
              <span className="font-medium text-foreground">
                Rs. {driver.walletBalance.toLocaleString()} /{" "}
                {driver.rankLimit.toLocaleString()}
              </span>
            </div>
            <div className="w-full h-2.5 bg-muted rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  rankProgress >= 90 ? "bg-destructive" : "bg-primary"
                }`}
                style={{ width: `${rankProgress}%` }}
              />
            </div>
            {rankProgress >= 90 && (
              <p className="text-xs text-destructive font-medium">
                ⚠️ {t("accountPaused", language)}
              </p>
            )}
            {nextRank && nextRankLimit && (
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <ChevronUp className="w-3 h-3" /> Upgrade to {nextRank} at Rs.
                {nextRankLimit.toLocaleString()} wallet limit
              </p>
            )}
          </div>
        </div>

        {/* Transaction History */}
        <p className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <Star className="w-4 h-4" /> Ride History
        </p>
        {loading ? (
          ["a", "b", "c"].map((k) => <RideCardSkeleton key={k} />)
        ) : rides.length === 0 ? (
          <div
            className="text-center py-8 text-muted-foreground"
            data-ocid="driver_earnings.empty_state"
          >
            No rides yet
          </div>
        ) : (
          <div className="space-y-3">
            {rides.slice(0, 8).map((ride, idx) => {
              const rideNet = Math.round(ride.fare * 0.8);
              const rideComm = ride.fare - rideNet;
              return (
                <div
                  key={ride.id}
                  className="bg-card border border-border rounded-xl p-4"
                  data-ocid={`driver_earnings.item.${idx + 1}`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {ride.pickup.name} → {ride.dropoff.name}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {new Date(ride.createdAt).toLocaleDateString("en-PK", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}{" "}
                        · {ride.distance} km · #{ride.id.slice(-5)}
                      </p>
                    </div>
                    <div className="text-right ml-3 shrink-0">
                      <p className="text-xs text-muted-foreground line-through">
                        Rs. {ride.fare}
                      </p>
                      <p className="text-xs text-destructive">−Rs.{rideComm}</p>
                      <p className="text-sm font-bold text-primary">
                        Rs. {rideNet}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge
                      variant="outline"
                      className="text-xs border-green-500/30 text-green-600"
                    >
                      {ride.paymentMethod}
                    </Badge>
                    <ChevronRight className="w-3 h-3 text-muted-foreground ml-auto" />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
