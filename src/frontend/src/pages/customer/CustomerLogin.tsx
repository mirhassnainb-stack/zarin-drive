import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Car, Eye, EyeOff, Mail, Phone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { LanguageToggle } from "../../components/shared/LanguageToggle";
import { ThemeToggle } from "../../components/shared/ThemeToggle";
import { t } from "../../i18n/translations";
import { loginCustomer, signupCustomer } from "../../lib/api";
import { useAppStore } from "../../stores/appStore";

type Step = "form" | "otp";

const DEMO_OTP = "123456";

const TERMS_TEXT = `Zarin Drive Terms & Conditions

1. Service: Zarin Drive provides ride-hailing services in Gwadar, Balochistan.
2. Eligibility: Users must be 16+ years old and provide accurate information.
3. Payments: Cash, wallet, Easypaisa, and JazzCash accepted. No refunds once trip starts.
4. Safety: Users must wear seatbelts. SOS is available at all times during rides.
5. Conduct: Any harassment or misconduct results in immediate account suspension.
6. Privacy: Your location data is used only for ride matching and safety purposes.
7. Commission: Platform takes 20% commission from driver earnings per ride.
8. Cancellation: Repeated cancellations may incur fees or account restrictions.
9. Disputes: All disputes are resolved by Zarin Drive support team.
10. Updates: We may update these terms; continued use implies acceptance.`;

function ForgotPasswordModal({
  open,
  onClose,
  language,
}: { open: boolean; onClose: () => void; language: "en" | "ur" }) {
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);

  const handleReset = () => {
    if (!phone) return;
    setSent(true);
    toast.success(
      language === "ur"
        ? "ری سیٹ کوڈ بھیج دیا گیا"
        : "Reset code sent to your number",
    );
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-sm" data-ocid="forgot_password.dialog">
        <DialogHeader>
          <DialogTitle>
            {language === "ur" ? "پاس ورڈ ری سیٹ" : "Reset Password"}
          </DialogTitle>
        </DialogHeader>
        {!sent ? (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              {language === "ur"
                ? "اپنا فون نمبر درج کریں، ہم ری سیٹ کوڈ بھیجیں گے"
                : "Enter your registered phone number and we'll send a reset code."}
            </p>
            <div className="space-y-1.5">
              <Label>{t("phone", language)}</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  className="pl-9"
                  placeholder="+923360002001"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  data-ocid="forgot_password.phone_input"
                />
              </div>
            </div>
            <Button
              className="w-full"
              onClick={handleReset}
              data-ocid="forgot_password.submit_button"
            >
              {language === "ur" ? "کوڈ بھیجیں" : "Send Reset Code"}
            </Button>
            <Button
              variant="ghost"
              className="w-full"
              onClick={onClose}
              data-ocid="forgot_password.cancel_button"
            >
              {t("cancel", language)}
            </Button>
          </div>
        ) : (
          <div className="space-y-4 text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
              <Phone className="w-8 h-8 text-primary" />
            </div>
            <p className="text-sm text-muted-foreground">
              {language === "ur"
                ? `${phone} پر کوڈ بھیج دیا گیا (ڈیمو)`
                : `Reset code sent to ${phone} (Demo)`}
            </p>
            <Button
              className="w-full"
              onClick={onClose}
              data-ocid="forgot_password.close_button"
            >
              {t("confirm", language)}
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function TermsModal({
  open,
  onClose,
  language,
}: { open: boolean; onClose: () => void; language: "en" | "ur" }) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md" data-ocid="terms.dialog">
        <DialogHeader>
          <DialogTitle>{t("termsAndConditions", language)}</DialogTitle>
        </DialogHeader>
        <div className="max-h-64 overflow-y-auto text-sm text-muted-foreground whitespace-pre-line leading-relaxed">
          {TERMS_TEXT}
        </div>
        <Button
          className="w-full mt-2"
          onClick={onClose}
          data-ocid="terms.close_button"
        >
          {language === "ur" ? "سمجھ گیا" : "Got it"}
        </Button>
      </DialogContent>
    </Dialog>
  );
}

function OtpStep({
  phone,
  language,
  onBack,
  onVerified,
}: {
  phone: string;
  language: "en" | "ur";
  onBack: () => void;
  onVerified: () => void;
}) {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendCount, setResendCount] = useState(0);
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, val: string) => {
    if (!/^[0-9]?$/.test(val)) return;
    const digits = otp.split("");
    digits[index] = val;
    while (digits.length < 6) digits.push("");
    const newOtp = digits.join("");
    setOtp(newOtp.slice(0, 6));
    if (val && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const entered = otp.replace(/\s/g, "");
    if (entered !== DEMO_OTP && entered !== "1234") {
      toast.error(
        language === "ur"
          ? `غلط OTP۔ ڈیمو کوڈ: ${DEMO_OTP}`
          : `Invalid OTP. Demo code: ${DEMO_OTP}`,
      );
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);
    onVerified();
  };

  return (
    <div className="space-y-6" data-ocid="customer_login.otp_step">
      <div>
        <h2 className="text-2xl font-display font-bold text-foreground mb-1">
          {t("otpVerification", language)}
        </h2>
        <p className="text-sm text-muted-foreground">
          {language === "ur"
            ? "6 ہندسوں کا کوڈ بھیجا گیا"
            : "6-digit code sent to"}{" "}
          <span className="text-foreground font-medium">{phone}</span>
        </p>
      </div>

      {/* Demo hint */}
      <div className="p-3 bg-primary/10 rounded-lg border border-primary/20">
        <p className="text-xs text-primary font-medium text-center">
          {language === "ur"
            ? `ڈیمو OTP کوڈ: ${DEMO_OTP}`
            : `Demo OTP Code: ${DEMO_OTP}`}
        </p>
      </div>

      {/* 6-box OTP input */}
      <div className="flex gap-2 justify-center">
        {(["d0", "d1", "d2", "d3", "d4", "d5"] as const).map((key, i) => (
          <input
            key={key}
            ref={(el) => {
              inputsRef.current[i] = el;
            }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={otp[i] ?? ""}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            data-ocid={`customer_login.otp_digit.${i + 1}`}
            className="w-11 h-14 text-center text-xl font-bold rounded-lg border-2 border-input bg-background text-foreground focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none transition-smooth"
          />
        ))}
      </div>

      <Button
        className="w-full h-12 font-bold"
        onClick={handleVerify}
        disabled={loading || otp.replace(/\s/g, "").length < 6}
        data-ocid="customer_login.verify_button"
      >
        {loading ? t("loading", language) : t("verifyOtp", language)}
      </Button>

      <div className="flex items-center justify-between">
        <button
          type="button"
          className="text-sm text-muted-foreground hover:text-primary transition-colors"
          onClick={onBack}
          data-ocid="customer_login.back_to_form"
        >
          ← {t("back", language)}
        </button>
        <button
          type="button"
          className="text-sm text-primary hover:underline"
          onClick={() => {
            setResendCount((c) => c + 1);
            toast.success(
              language === "ur"
                ? `OTP دوبارہ بھیجا گیا (ڈیمو: ${DEMO_OTP})`
                : `OTP resent (Demo: ${DEMO_OTP})`,
            );
          }}
          data-ocid="customer_login.resend_otp"
        >
          {t("resendOtp", language)} {resendCount > 0 ? `(${resendCount})` : ""}
        </button>
      </div>
    </div>
  );
}

export default function CustomerLogin() {
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const setCurrentCustomer = useAppStore((s) => s.setCurrentCustomer);
  const currentCustomer = useAppStore((s) => s.currentCustomer);

  const [step, setStep] = useState<Step>("form");
  const [loading, setLoading] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const [loginForm, setLoginForm] = useState({
    phone: "+923360002001",
    password: "demo1234",
  });
  const [signupForm, setSignupForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [activeTab, setActiveTab] = useState<"login" | "signup">("login");

  // Auto-login if session found
  useEffect(() => {
    if (currentCustomer) {
      navigate("/customer/home", { replace: true });
    }
  }, [currentCustomer, navigate]);

  const activePhone =
    activeTab === "login" ? loginForm.phone : signupForm.phone;

  const handleSendOtp = async () => {
    if (activeTab === "login") {
      if (!loginForm.phone || !loginForm.password) {
        toast.error(
          language === "ur"
            ? "فون اور پاس ورڈ درج کریں"
            : "Enter phone and password",
        );
        return;
      }
    } else {
      if (!signupForm.name || !signupForm.phone) {
        toast.error(
          language === "ur" ? "نام اور فون درج کریں" : "Enter name and phone",
        );
        return;
      }
      if (signupForm.password !== signupForm.confirmPassword) {
        toast.error(
          language === "ur"
            ? "پاس ورڈ میل نہیں کھاتا"
            : "Passwords do not match",
        );
        return;
      }
      if (!agreedToTerms) {
        toast.error(
          language === "ur"
            ? "شرائط و ضوابط سے اتفاق کریں"
            : "Please agree to Terms & Conditions",
        );
        return;
      }
    }
    setStep("otp");
    toast.success(
      language === "ur"
        ? `OTP بھیج دیا گیا: ${DEMO_OTP}`
        : `OTP sent to ${activePhone}. Demo: ${DEMO_OTP}`,
    );
  };

  const handleGmailLogin = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    const customer = await loginCustomer("+923360002001", "gmail");
    if (customer) {
      setCurrentCustomer(customer);
      toast.success(`Welcome back, ${customer.name}!`);
      navigate("/customer/home");
    }
    setLoading(false);
  };

  const handleVerified = async () => {
    setLoading(true);
    try {
      let customer: Awaited<ReturnType<typeof signupCustomer>> | null = null;
      if (activeTab === "signup") {
        customer = await signupCustomer(
          signupForm.name,
          signupForm.phone,
          signupForm.email || undefined,
        );
      } else {
        customer = await loginCustomer(loginForm.phone, loginForm.password);
      }
      if (customer) {
        setCurrentCustomer(customer);
        if (rememberMe) {
          localStorage.setItem("zarin_remember", "true");
        }
        toast.success(
          `Welcome${activeTab === "login" ? " back" : ""}, ${customer.name}!`,
        );
        navigate("/customer/home");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen bg-background flex flex-col"
      data-ocid="customer_login.page"
    >
      {/* Header */}
      <header className="bg-card border-b border-border p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/")}
            data-ocid="customer_login.back"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-primary rounded-md flex items-center justify-center">
              <Car className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-foreground">
              {t("appName", language)}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </header>

      <div className="flex-1 flex items-start justify-center p-6 pt-10">
        <div className="w-full max-w-sm">
          {step === "otp" ? (
            <OtpStep
              phone={activePhone}
              language={language}
              onBack={() => setStep("form")}
              onVerified={handleVerified}
            />
          ) : (
            <>
              {/* Logo / brand */}
              <div className="text-center mb-8">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-3 shadow-gold">
                  <Car className="w-8 h-8 text-primary" />
                </div>
                <h1 className="text-2xl font-display font-bold text-foreground">
                  {language === "ur" ? "زرین ڈرائیو" : "Zarin Drive"}
                </h1>
                <p className="text-sm text-muted-foreground mt-1">
                  {language === "ur"
                    ? "گوادر کی پریمیم سواری"
                    : "Gwadar's Premium Ride Service"}
                </p>
              </div>

              <Tabs
                value={activeTab}
                onValueChange={(v) => setActiveTab(v as "login" | "signup")}
                data-ocid="customer_login.tabs"
              >
                <TabsList className="w-full mb-6">
                  <TabsTrigger
                    value="login"
                    className="flex-1"
                    data-ocid="customer_login.login_tab"
                  >
                    {t("login", language)}
                  </TabsTrigger>
                  <TabsTrigger
                    value="signup"
                    className="flex-1"
                    data-ocid="customer_login.signup_tab"
                  >
                    {t("signup", language)}
                  </TabsTrigger>
                </TabsList>

                {/* ── LOGIN TAB ── */}
                <TabsContent value="login">
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="login-phone">
                        {t("phone", language)}
                      </Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="login-phone"
                          className="pl-9"
                          placeholder="+923360002001"
                          value={loginForm.phone}
                          onChange={(e) =>
                            setLoginForm({
                              ...loginForm,
                              phone: e.target.value,
                            })
                          }
                          data-ocid="customer_login.phone_input"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="login-password">
                          {t("password", language)}
                        </Label>
                        <button
                          type="button"
                          className="text-xs text-primary hover:underline"
                          onClick={() => setShowForgot(true)}
                          data-ocid="customer_login.forgot_password"
                        >
                          {t("forgotPassword", language)}
                        </button>
                      </div>
                      <div className="relative">
                        <Input
                          id="login-password"
                          type={showPassword ? "text" : "password"}
                          className="pr-10"
                          placeholder="••••••••"
                          value={loginForm.password}
                          onChange={(e) =>
                            setLoginForm({
                              ...loginForm,
                              password: e.target.value,
                            })
                          }
                          data-ocid="customer_login.password_input"
                        />
                        <button
                          type="button"
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                          onClick={() => setShowPassword(!showPassword)}
                          aria-label="Toggle password visibility"
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Checkbox
                        id="remember"
                        checked={rememberMe}
                        onCheckedChange={(v) => setRememberMe(!!v)}
                        data-ocid="customer_login.remember_me"
                      />
                      <Label
                        htmlFor="remember"
                        className="text-sm font-normal cursor-pointer"
                      >
                        {t("rememberMe", language)}
                      </Label>
                    </div>

                    <Button
                      className="w-full h-12 font-bold"
                      onClick={handleSendOtp}
                      disabled={loading}
                      data-ocid="customer_login.send_otp_button"
                    >
                      {loading
                        ? t("loading", language)
                        : `${t("login", language)} →`}
                    </Button>

                    {/* Divider */}
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-px bg-border" />
                      <span className="text-xs text-muted-foreground">
                        {t("orContinueWith", language)}
                      </span>
                      <div className="flex-1 h-px bg-border" />
                    </div>

                    {/* Gmail */}
                    <Button
                      variant="outline"
                      className="w-full h-11 gap-2"
                      onClick={handleGmailLogin}
                      disabled={loading}
                      data-ocid="customer_login.gmail_button"
                    >
                      <Mail className="w-4 h-4" />
                      {t("loginWithGoogle", language)}
                    </Button>
                  </div>
                </TabsContent>

                {/* ── SIGNUP TAB ── */}
                <TabsContent value="signup">
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="signup-name">
                        {t("fullName", language)}
                      </Label>
                      <Input
                        id="signup-name"
                        placeholder="Ahmed Baloch"
                        value={signupForm.name}
                        onChange={(e) =>
                          setSignupForm({ ...signupForm, name: e.target.value })
                        }
                        data-ocid="customer_login.name_input"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="signup-phone">
                        {t("phone", language)}
                      </Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="signup-phone"
                          className="pl-9"
                          placeholder="+92336..."
                          value={signupForm.phone}
                          onChange={(e) =>
                            setSignupForm({
                              ...signupForm,
                              phone: e.target.value,
                            })
                          }
                          data-ocid="customer_login.signup_phone_input"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="signup-email">
                        {t("email", language)}{" "}
                        <span className="text-muted-foreground font-normal text-xs">
                          ({language === "ur" ? "اختیاری" : "optional"})
                        </span>
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="signup-email"
                          type="email"
                          className="pl-9"
                          placeholder="you@email.com"
                          value={signupForm.email}
                          onChange={(e) =>
                            setSignupForm({
                              ...signupForm,
                              email: e.target.value,
                            })
                          }
                          data-ocid="customer_login.email_input"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="signup-password">
                        {t("password", language)}
                      </Label>
                      <div className="relative">
                        <Input
                          id="signup-password"
                          type={showPassword ? "text" : "password"}
                          className="pr-10"
                          placeholder="Min. 8 characters"
                          value={signupForm.password}
                          onChange={(e) =>
                            setSignupForm({
                              ...signupForm,
                              password: e.target.value,
                            })
                          }
                          data-ocid="customer_login.signup_password_input"
                        />
                        <button
                          type="button"
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                          onClick={() => setShowPassword(!showPassword)}
                          aria-label="Toggle password visibility"
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="signup-confirm-password">
                        {t("confirmPassword", language)}
                      </Label>
                      <div className="relative">
                        <Input
                          id="signup-confirm-password"
                          type={showConfirmPassword ? "text" : "password"}
                          className="pr-10"
                          placeholder="Re-enter password"
                          value={signupForm.confirmPassword}
                          onChange={(e) =>
                            setSignupForm({
                              ...signupForm,
                              confirmPassword: e.target.value,
                            })
                          }
                          data-ocid="customer_login.confirm_password_input"
                        />
                        <button
                          type="button"
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                          onClick={() =>
                            setShowConfirmPassword(!showConfirmPassword)
                          }
                          aria-label="Toggle confirm password visibility"
                        >
                          {showConfirmPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Terms agreement */}
                    <div className="flex items-start gap-2">
                      <Checkbox
                        id="terms"
                        checked={agreedToTerms}
                        onCheckedChange={(v) => setAgreedToTerms(!!v)}
                        data-ocid="customer_login.terms_checkbox"
                        className="mt-0.5"
                      />
                      <Label
                        htmlFor="terms"
                        className="text-sm font-normal leading-snug cursor-pointer"
                      >
                        {language === "ur" ? "میں " : "I agree to "}
                        <button
                          type="button"
                          className="text-primary underline font-medium"
                          onClick={() => setShowTerms(true)}
                          data-ocid="customer_login.terms_link"
                        >
                          {t("termsAndConditions", language)}
                        </button>
                        {language === "ur" ? " سے اتفاق کرتا/کرتی ہوں" : ""}
                      </Label>
                    </div>

                    <Button
                      className="w-full h-12 font-bold"
                      onClick={handleSendOtp}
                      disabled={loading || !agreedToTerms}
                      data-ocid="customer_login.signup_submit_button"
                    >
                      {loading
                        ? t("loading", language)
                        : `${t("signup", language)} →`}
                    </Button>

                    {/* Divider */}
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-px bg-border" />
                      <span className="text-xs text-muted-foreground">
                        {t("orContinueWith", language)}
                      </span>
                      <div className="flex-1 h-px bg-border" />
                    </div>

                    {/* Gmail */}
                    <Button
                      variant="outline"
                      className="w-full h-11 gap-2"
                      onClick={handleGmailLogin}
                      disabled={loading}
                      data-ocid="customer_login.gmail_signup_button"
                    >
                      <Mail className="w-4 h-4" />
                      {t("loginWithGoogle", language)}
                    </Button>
                  </div>
                </TabsContent>
              </Tabs>

              {/* Demo hint */}
              <div className="mt-6 p-3 bg-primary/10 rounded-lg border border-primary/20">
                <p className="text-xs text-primary text-center">
                  {language === "ur"
                    ? `ڈیمو: فون +923360002001، OTP: ${DEMO_OTP}`
                    : `Demo: phone +923360002001, password demo1234, OTP ${DEMO_OTP}`}
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Modals */}
      <ForgotPasswordModal
        open={showForgot}
        onClose={() => setShowForgot(false)}
        language={language}
      />
      <TermsModal
        open={showTerms}
        onClose={() => setShowTerms(false)}
        language={language}
      />
    </div>
  );
}
