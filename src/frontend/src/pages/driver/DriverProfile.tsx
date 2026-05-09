import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  ArrowLeft,
  Car,
  ChevronRight,
  LogOut,
  Shield,
  Star,
  TrendingUp,
  Trophy,
  User,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { LanguageToggle } from "../../components/shared/LanguageToggle";
import { ThemeToggle } from "../../components/shared/ThemeToggle";
import { t } from "../../i18n/translations";
import { updateDriverStatus } from "../../lib/api";
import { useAppStore } from "../../stores/appStore";

const RANK_COLORS: Record<
  string,
  { text: string; bg: string; border: string; icon: string }
> = {
  Gold: {
    text: "text-yellow-400",
    bg: "bg-yellow-400/15",
    border: "border-yellow-400/40",
    icon: "🥇",
  },
  Diamond: {
    text: "text-blue-400",
    bg: "bg-blue-400/15",
    border: "border-blue-400/40",
    icon: "💎",
  },
  Platinum: {
    text: "text-purple-400",
    bg: "bg-purple-400/15",
    border: "border-purple-400/40",
    icon: "🏆",
  },
};

export default function DriverProfile() {
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const driver = useAppStore((s) => s.currentDriver)!;
  const setCurrentDriver = useAppStore((s) => s.setCurrentDriver);

  const [isOnline, setIsOnline] = useState(driver.status === "Online");
  const rankStyle = RANK_COLORS[driver.rank];

  const handleToggleOnline = async (checked: boolean) => {
    const newStatus = checked ? "Online" : "Offline";
    await updateDriverStatus(driver.id, newStatus);
    setIsOnline(checked);
    setCurrentDriver({ ...driver, status: newStatus });
    toast.success(checked ? t("goOnline", language) : t("goOffline", language));
  };

  const menuItems = [
    {
      icon: TrendingUp,
      label: "Earnings Dashboard",
      path: "/driver/earnings",
      ocid: "driver_profile.earnings",
    },
    {
      icon: Car,
      label: t("vehicleDetails", language),
      path: null,
      ocid: "driver_profile.vehicle",
    },
    {
      icon: Shield,
      label: "Documents & CNIC",
      path: null,
      ocid: "driver_profile.documents",
    },
    {
      icon: Star,
      label: t("rideHistory", language),
      path: null,
      ocid: "driver_profile.ride_history",
    },
  ];

  return (
    <div className="min-h-screen bg-background" data-ocid="driver_profile.page">
      {/* Header */}
      <header className="bg-card border-b border-border px-4 py-3 flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate("/driver/home")}
          data-ocid="driver_profile.back"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="font-display font-bold text-foreground flex-1">
          {t("profile", language)}
        </h1>
        <LanguageToggle />
        <ThemeToggle />
      </header>

      {/* Profile Hero Card */}
      <div className="bg-card border-b border-border p-6">
        <div className="flex items-center gap-4 mb-5">
          {/* Avatar with rank badge */}
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-muted border-2 border-border flex items-center justify-center">
              <User className="w-10 h-10 text-muted-foreground" />
            </div>
            <div
              className={`absolute -bottom-1 -right-1 w-8 h-8 rounded-full flex items-center justify-center text-sm ${rankStyle.bg} border-2 ${rankStyle.border}`}
            >
              {rankStyle.icon}
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <h2 className="text-xl font-black text-foreground truncate">
              {driver.name}
            </h2>
            <p className="text-sm text-muted-foreground">{driver.phone}</p>
            <div className="flex items-center gap-2 mt-1.5">
              <Trophy className={`w-4 h-4 ${rankStyle.text}`} />
              <span className={`text-sm font-bold ${rankStyle.text}`}>
                {rankStyle.icon} {driver.rank} Driver
              </span>
              <Badge
                variant="outline"
                className={`ml-1 text-xs ${rankStyle.text} ${rankStyle.border}`}
              >
                Limit Rs.{driver.rankLimit.toLocaleString()}
              </Badge>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center p-3 bg-muted/30 rounded-xl">
            <div className="flex items-center justify-center gap-1">
              <span className="text-xl font-black text-foreground">
                {driver.rating}
              </span>
              <Star className="w-4 h-4 fill-primary text-primary" />
            </div>
            <div className="text-xs text-muted-foreground mt-0.5">
              {t("rating", language)}
            </div>
          </div>
          <div className="text-center p-3 bg-muted/30 rounded-xl">
            <div className="text-xl font-black text-foreground">
              {driver.totalRides}
            </div>
            <div className="text-xs text-muted-foreground mt-0.5">
              {t("totalRides", language)}
            </div>
          </div>
          <div className="text-center p-3 bg-primary/10 rounded-xl">
            <div className="text-xl font-black text-primary">
              Rs.{driver.walletBalance.toLocaleString()}
            </div>
            <div className="text-xs text-muted-foreground mt-0.5">
              {t("walletBalance", language)}
            </div>
          </div>
        </div>
      </div>

      {/* Online Status Toggle */}
      <div className="bg-muted/30 border-b border-border px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`w-3 h-3 rounded-full ${
                isOnline ? "bg-green-500 animate-pulse" : "bg-muted-foreground"
              }`}
            />
            <div>
              <p className="text-sm font-semibold text-foreground">
                {isOnline ? t("online", language) : t("offline", language)}
              </p>
              <p className="text-xs text-muted-foreground">
                {isOnline
                  ? "You are available for rides"
                  : "You are not accepting rides"}
              </p>
            </div>
          </div>
          <Switch
            checked={isOnline}
            onCheckedChange={handleToggleOnline}
            data-ocid="driver_profile.online_toggle"
          />
        </div>
      </div>

      {/* Vehicle Details */}
      <div className="bg-background border-b border-border p-4">
        <p className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <Car className="w-4 h-4" /> {t("vehicleDetails", language)}
        </p>
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: "Model", value: driver.vehicleModel },
            { label: "Vehicle No.", value: driver.vehicleNumber },
            { label: "Color", value: driver.vehicleColor },
            { label: "Type", value: driver.vehicleType },
          ].map((item) => (
            <div
              key={item.label}
              className="p-3 bg-card border border-border rounded-xl"
            >
              <p className="text-xs text-muted-foreground">{item.label}</p>
              <p className="text-sm font-bold text-foreground mt-0.5">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CNIC */}
      <div className="bg-muted/30 border-b border-border p-4">
        <div className="flex items-center gap-3 p-3 bg-card border border-border rounded-xl">
          <Shield className="w-5 h-5 text-muted-foreground" />
          <div>
            <p className="text-xs text-muted-foreground">
              {t("cnic", language)}
            </p>
            <p className="text-sm font-bold text-foreground tracking-widest">
              {driver.cnic}
            </p>
          </div>
          <Badge variant="outline" className="ml-auto text-xs">
            Verified
          </Badge>
        </div>
      </div>

      {/* Menu */}
      <div className="bg-card border-t border-border p-4 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.ocid}
            type="button"
            className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-muted/40 transition-colors text-left"
            onClick={() => item.path && navigate(item.path)}
            data-ocid={item.ocid}
          >
            <item.icon className="w-5 h-5 text-muted-foreground shrink-0" />
            <span className="flex-1 text-sm text-foreground">{item.label}</span>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </button>
        ))}
      </div>

      {/* Settings Section */}
      <div className="bg-background border-t border-border p-4 space-y-1">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
          {t("settings", language)}
        </p>
        <div className="flex items-center justify-between p-3 rounded-lg bg-card border border-border">
          <span className="text-sm text-foreground">Language / زبان</span>
          <LanguageToggle />
        </div>
        <div className="flex items-center justify-between p-3 rounded-lg bg-card border border-border">
          <span className="text-sm text-foreground">Theme</span>
          <ThemeToggle />
        </div>
      </div>

      {/* Sign Out */}
      <div className="px-4 pb-8">
        <button
          type="button"
          className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-destructive/10 transition-colors text-left"
          onClick={() => {
            setCurrentDriver(null);
            navigate("/");
          }}
          data-ocid="driver_profile.logout"
        >
          <LogOut className="w-5 h-5 text-destructive" />
          <span className="text-sm text-destructive">
            {t("logout", language)}
          </span>
        </button>
      </div>
    </div>
  );
}
