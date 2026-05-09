import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Eye, EyeOff, Lock, Phone, Zap } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { t } from "../../i18n/translations";
import { loginDriver } from "../../lib/api";
import { useAppStore } from "../../stores/appStore";

export default function DriverLogin() {
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const setCurrentDriver = useAppStore((s) => s.setCurrentDriver);

  const [phone, setPhone] = useState("+923360001001");
  const [code, setCode] = useState("ZARIN001");
  const [loading, setLoading] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");
    if (!phone.trim()) return setError("Phone number is required.");
    if (!code.trim()) return setError("Activation code is required.");
    setLoading(true);
    try {
      const driver = await loginDriver(phone.trim(), code.trim());
      if (driver) {
        setCurrentDriver(driver);
        toast.success(`Welcome back, ${driver.name}!`);
        navigate("/driver/home");
      } else {
        setError("Invalid credentials. Contact Zarin Drive support.");
      }
    } catch {
      setError("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const DEMO_CREDS = [
    {
      phone: "+923360001001",
      code: "ZARIN001",
      name: "Ahmed Baloch",
      vehicle: "Car",
    },
    {
      phone: "+923360001002",
      code: "ZARIN002",
      name: "Naseer Khan",
      vehicle: "Bike",
    },
    {
      phone: "+923360001004",
      code: "ZARIN004",
      name: "Riaz Gichki",
      vehicle: "Premium",
    },
  ];

  return (
    <div
      className="min-h-screen bg-background flex flex-col"
      data-ocid="driver_login.page"
    >
      {/* Header */}
      <header className="bg-card border-b border-border px-4 py-3 flex items-center gap-3 shadow-subtle">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate("/")}
          data-ocid="driver_login.back"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 gradient-gold rounded-md flex items-center justify-center shadow-gold">
            <Zap className="w-4 h-4 text-black" fill="currentColor" />
          </div>
          <span className="font-display font-bold text-foreground">
            Zarin Pro
          </span>
        </div>
      </header>

      {/* Hero Banner */}
      <div className="gradient-gold px-6 py-10 text-center relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, #fff 0%, transparent 60%), radial-gradient(circle at 80% 20%, #fff 0%, transparent 60%)",
          }}
        />
        <div className="relative z-10">
          <div className="w-20 h-20 bg-black/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-elevated">
            <Zap className="w-11 h-11 text-black" fill="currentColor" />
          </div>
          <h1 className="text-3xl font-display font-black text-black mb-1">
            Zarin Pro
          </h1>
          <p className="text-black/70 font-medium text-sm">
            Driver Partner Login
          </p>
          <div className="mt-3 flex items-center justify-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-black/50" />
            <span className="text-xs font-medium text-black/60">
              Authorized Partners Only
            </span>
            <div className="w-1.5 h-1.5 rounded-full bg-black/50" />
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="flex-1 px-6 py-8 flex flex-col max-w-sm mx-auto w-full">
        <div className="space-y-5">
          {/* Phone */}
          <div className="space-y-1.5">
            <Label htmlFor="phone" className="text-sm font-semibold">
              {t("phone", language)}
            </Label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="phone"
                className="pl-9 h-12 text-base"
                placeholder="+92 336 000 1001"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setError("");
                }}
                data-ocid="driver_login.phone_input"
              />
            </div>
          </div>

          {/* Activation Code */}
          <div className="space-y-1.5">
            <Label htmlFor="code" className="text-sm font-semibold">
              {t("activationCode", language)}
            </Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="code"
                type={showCode ? "text" : "password"}
                className="pl-9 pr-10 h-12 text-base tracking-widest font-mono"
                placeholder="ZARINXXX"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value.toUpperCase());
                  setError("");
                }}
                data-ocid="driver_login.code_input"
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setShowCode(!showCode)}
                aria-label={showCode ? "Hide code" : "Show code"}
              >
                {showCode ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
            <p className="text-xs text-muted-foreground">
              {t("enterActivationCode", language)}
            </p>
          </div>

          {/* Error */}
          {error && (
            <div
              className="p-3 bg-destructive/10 border border-destructive/30 rounded-lg"
              data-ocid="driver_login.error_state"
            >
              <p className="text-sm text-destructive font-medium">{error}</p>
            </div>
          )}

          {/* Login Button */}
          <button
            type="button"
            className="w-full h-13 rounded-xl font-black text-black text-base transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed btn-gold"
            style={{ height: "52px" }}
            onClick={handleLogin}
            disabled={loading}
            data-ocid="driver_login.submit_button"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                {t("loading", language)}
              </span>
            ) : (
              `${t("login", language)} →`
            )}
          </button>
        </div>

        {/* Notice */}
        <div className="mt-6 p-4 bg-muted/30 border border-border rounded-xl">
          <p className="text-xs font-semibold text-foreground mb-1">
            ⚠ Driver Access Only
          </p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            No self-registration. Contact Zarin Drive to get your activation
            code.
          </p>
        </div>

        {/* Demo Credentials */}
        <div className="mt-4 p-4 bg-primary/5 border border-primary/20 rounded-xl space-y-2">
          <p className="text-xs font-semibold text-primary mb-2">
            Demo Credentials
          </p>
          {DEMO_CREDS.map((cred) => (
            <button
              key={cred.phone}
              type="button"
              className="w-full text-left flex items-center justify-between p-2 rounded-lg hover:bg-primary/10 transition-colors"
              onClick={() => {
                setPhone(cred.phone);
                setCode(cred.code);
                setError("");
              }}
            >
              <div>
                <p className="text-xs font-medium text-foreground">
                  {cred.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {cred.phone} · {cred.code}
                </p>
              </div>
              <span className="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded-full font-medium">
                {cred.vehicle}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
