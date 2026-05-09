import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Car,
  MapPin,
  Shield,
  Signal,
  Star,
  Users,
  Wifi,
  WifiOff,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LanguageToggle } from "../components/shared/LanguageToggle";
import { ThemeToggle } from "../components/shared/ThemeToggle";
import { t } from "../i18n/translations";
import { useAppStore } from "../stores/appStore";

const FEATURES = [
  {
    icon: Zap,
    title: "Instant Booking",
    titleUr: "فوری بکنگ",
    desc: "Book a ride in seconds",
    descUr: "سیکنڈوں میں سواری بک کریں",
  },
  {
    icon: Shield,
    title: "Safe & Secure",
    titleUr: "محفوظ",
    desc: "SOS, trip sharing, OTP verification",
    descUr: "ایس او ایس، سفر شیئرنگ، OTP تصدیق",
  },
  {
    icon: Star,
    title: "Top Rated Drivers",
    titleUr: "اعلی درجہ بند ڈرائیور",
    desc: "Verified, rated professionals",
    descUr: "تصدیق شدہ، درجہ بند پیشہ ور",
  },
  {
    icon: Users,
    title: "4 Vehicle Types",
    titleUr: "4 گاڑی کی اقسام",
    desc: "Bike, Rickshaw, Car, Premium",
    descUr: "موٹرسائیکل، رکشہ، کار، پریمیم",
  },
];

const STATS = [
  { value: "5,000+", label: "Happy Riders", labelUr: "خوش سواریاں" },
  { value: "200+", label: "Active Drivers", labelUr: "فعال ڈرائیور" },
  { value: "4.8★", label: "Average Rating", labelUr: "اوسط درجہ بندی" },
  { value: "15+", label: "Gwadar Zones", labelUr: "گوادر زون" },
];

function SplashScreen({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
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

  return (
    <div
      className="fixed inset-0 bg-[#0a0a0a] z-50 flex flex-col items-center justify-center"
      data-ocid="splash.screen"
    >
      {/* Animated logo */}
      <div className="relative mb-8">
        <div className="animate-spin-slow w-24 h-24 rounded-full border-4 border-[#FFD700]/20 border-t-[#FFD700]" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Car className="w-10 h-10 text-[#FFD700]" />
        </div>
      </div>

      {/* Gold shimmer text */}
      <div className="relative overflow-hidden mb-2">
        <h1
          className="font-display text-5xl font-black text-[#FFD700] tracking-tight"
          style={{
            backgroundImage:
              "linear-gradient(90deg, #b8860b 0%, #FFD700 40%, #fffacd 60%, #FFD700 80%, #b8860b 100%)",
            backgroundSize: "200% auto",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            animation: "shimmer-text 2s linear infinite",
          }}
        >
          Zarin Drive
        </h1>
      </div>
      <p className="text-[#FFD700]/60 text-sm mb-10 font-medium">
        Fast, Safe &amp; Reliable Rides in Gwadar
      </p>

      {/* Progress bar */}
      <div className="w-48 h-1.5 bg-[#1a1a1a] rounded-full overflow-hidden">
        <div
          className="h-full bg-[#FFD700] rounded-full transition-all duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>

      <style>{`
        @keyframes shimmer-text {
          0% { background-position: 200% center; }
          100% { background-position: -200% center; }
        }
      `}</style>
    </div>
  );
}

function StatusBar() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [gpsAvailable, setGpsAvailable] = useState(false);

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        () => setGpsAvailable(true),
        () => setGpsAvailable(false),
        { timeout: 3000 },
      );
    }

    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, []);

  return (
    <div
      className="flex items-center gap-3 text-xs"
      data-ocid="landing.status_bar"
    >
      <span
        className={`flex items-center gap-1 ${
          isOnline ? "text-green-500" : "text-red-400"
        }`}
      >
        {isOnline ? (
          <Wifi className="w-3.5 h-3.5" />
        ) : (
          <WifiOff className="w-3.5 h-3.5" />
        )}
        {isOnline ? "Online" : "Offline"}
      </span>
      <span className="text-border">|</span>
      <span
        className={`flex items-center gap-1 ${
          gpsAvailable ? "text-green-500" : "text-muted-foreground"
        }`}
      >
        <Signal className="w-3.5 h-3.5" />
        GPS {gpsAvailable ? "Active" : "Inactive"}
      </span>
    </div>
  );
}

export default function LandingPage() {
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const [showSplash, setShowSplash] = useState(true);
  const [visible, setVisible] = useState(false);

  const handleSplashDone = () => {
    setShowSplash(false);
    setTimeout(() => setVisible(true), 50);
  };

  return (
    <>
      {showSplash && <SplashScreen onDone={handleSplashDone} />}
      <div
        className="min-h-screen bg-background flex flex-col"
        data-ocid="landing.page"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(12px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
        }}
      >
        {/* Header */}
        <header className="bg-card border-b border-border sticky top-0 z-40 shadow-subtle">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-gold">
                <Car className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-lg text-foreground">
                Zarin Drive
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="hidden sm:block">
                <StatusBar />
              </div>
              <LanguageToggle />
              <ThemeToggle />
            </div>
          </div>
        </header>

        {/* Hero */}
        <section className="flex-1 flex flex-col items-center justify-center text-center px-4 py-20 bg-background relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,215,0,0.1),transparent_65%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(255,165,0,0.06),transparent_60%)]" />

          <Badge
            variant="outline"
            className="mb-6 border-primary/40 text-primary bg-primary/10 px-4 py-1.5 animate-float-up"
          >
            <MapPin className="w-3 h-3 mr-1" />
            Gwadar, Balochistan
          </Badge>

          <h1
            className="font-display text-5xl md:text-7xl font-black mb-4 leading-tight animate-float-up"
            style={{
              backgroundImage:
                "linear-gradient(135deg, #b8860b 0%, #FFD700 40%, #fffacd 65%, #FFD700 85%, #b8860b 100%)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              animationDelay: "0.1s",
            }}
          >
            {language === "ur" ? "زرین ڈرائیو" : "Zarin Drive"}
          </h1>

          <p
            className="text-xl md:text-2xl text-muted-foreground mb-2 max-w-2xl animate-float-up"
            style={{ animationDelay: "0.15s" }}
          >
            {t("appTagline", language)}
          </p>
          <p
            className="text-sm text-primary font-semibold mb-12 animate-float-up"
            style={{ animationDelay: "0.2s" }}
          >
            {language === "ur"
              ? "گوادر کی پریمیم رائیڈ سروس"
              : "Gwadar's Premium Ride-Hailing Service"}
          </p>

          {/* Mobile status bar */}
          <div
            className="sm:hidden mb-6 animate-float-up"
            style={{ animationDelay: "0.22s" }}
          >
            <StatusBar />
          </div>

          {/* CTAs */}
          <div
            className="flex flex-col sm:flex-row gap-4 w-full max-w-md animate-float-up"
            style={{ animationDelay: "0.25s" }}
          >
            {/* Gold CTA — Customer */}
            <button
              type="button"
              onClick={() => navigate("/customer/login")}
              data-ocid="landing.customer_button"
              className="flex-1 h-16 flex items-center justify-center gap-3 rounded-xl font-bold text-[#0a0a0a] text-base transition-smooth hover:scale-[1.03] active:scale-[0.98] shadow-gold"
              style={{ background: "#FFD700" }}
            >
              <Car className="w-5 h-5" />
              <span className="flex flex-col text-left leading-tight">
                <span className="text-base font-black">
                  {language === "ur" ? "سواری بک کریں" : "Book a Ride"}
                </span>
                <span className="text-xs font-medium opacity-70">
                  {language === "ur" ? "زرین ڈرائیو" : "Zarin Drive — Customer"}
                </span>
              </span>
            </button>

            {/* Black CTA — Driver */}
            <button
              type="button"
              onClick={() => navigate("/driver/login")}
              data-ocid="landing.driver_button"
              className="flex-1 h-16 flex items-center justify-center gap-3 rounded-xl font-bold text-[#FFD700] text-base border-2 border-[#FFD700] transition-smooth hover:scale-[1.03] hover:bg-[#FFD700]/5 active:scale-[0.98]"
              style={{ background: "#0a0a0a" }}
            >
              🚗
              <span className="flex flex-col text-left leading-tight">
                <span className="text-base font-black">
                  {language === "ur" ? "ڈرائیور پورٹل" : "Driver Portal"}
                </span>
                <span className="text-xs font-medium opacity-70">
                  {language === "ur" ? "زرین پرو" : "Zarin Pro — Driver"}
                </span>
              </span>
            </button>
          </div>
        </section>

        {/* Stats */}
        <section className="bg-card border-y border-border py-10">
          <div className="max-w-4xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {STATS.map((s) => (
              <div key={s.value}>
                <div className="text-3xl font-black text-primary mb-1">
                  {s.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {language === "ur" ? s.labelUr : s.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="bg-muted/30 py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-display font-bold text-center text-foreground mb-10">
              {language === "ur" ? "کیوں زرین ڈرائیو؟" : "Why Zarin Drive?"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {FEATURES.map((f) => (
                <div
                  key={f.title}
                  className="bg-card rounded-xl p-6 border border-border flex items-start gap-4 hover:border-primary/30 transition-smooth"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <f.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground mb-1">
                      {language === "ur" ? f.titleUr : f.title}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {language === "ur" ? f.descUr : f.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Driver CTA */}
        <section className="bg-background py-16 px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-display font-bold text-foreground mb-3">
              {language === "ur"
                ? "ڈرائیور ہیں؟ زرین پرو جوائن کریں"
                : "Are you a Driver? Join Zarin Pro"}
            </h2>
            <p className="text-muted-foreground mb-6">
              {language === "ur"
                ? "زیادہ کمائیں، سمارٹ چلائیں"
                : "Earn more with flexible working hours in Gwadar"}
            </p>
            <Button
              variant="outline"
              size="lg"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              onClick={() => navigate("/driver/login")}
              data-ocid="landing.driver_cta"
            >
              {language === "ur" ? "زرین پرو پورٹل" : "Zarin Pro Portal"}
            </Button>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-card border-t border-border py-6 text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noreferrer"
              className="text-primary underline"
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </div>
    </>
  );
}
