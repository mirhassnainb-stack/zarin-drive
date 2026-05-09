import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  ArrowLeft,
  Bell,
  Building2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Clock,
  HelpCircle,
  Home,
  LogOut,
  MapPin,
  Moon,
  Plus,
  Settings,
  Smartphone,
  Sun,
  Wallet,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LanguageToggle } from "../../components/shared/LanguageToggle";
import { ThemeToggle } from "../../components/shared/ThemeToggle";
import { t } from "../../i18n/translations";
import { MOCK_NOTIFICATIONS } from "../../lib/mockData";
import { useAppStore } from "../../stores/appStore";

const SAVED_PLACES = [
  {
    id: "sp_home",
    label: "Home",
    labelUr: "گھر",
    address: "New Town, Gwadar",
    addressUr: "نیو ٹاؤن، گوادر",
    icon: Home,
    color: "text-blue-400",
  },
  {
    id: "sp_work",
    label: "Office",
    labelUr: "دفتر",
    address: "CPEC Trade Hub, Gwadar",
    addressUr: "سی پیک تجارتی مرکز، گوادر",
    icon: Building2,
    color: "text-purple-400",
  },
  {
    id: "sp_other",
    label: "Pearl Continental",
    labelUr: "پرل کانٹی نینٹل",
    address: "PC Hotel Road, Gwadar",
    addressUr: "پی سی ہوٹل روڈ، گوادر",
    icon: MapPin,
    color: "text-primary",
  },
];

const FAQ_ITEMS = [
  {
    q: "How do I cancel a ride?",
    qUr: "میں سواری منسوخ کیسے کروں؟",
    a: "Open the active ride screen and tap 'Cancel Ride'. Cancellation is free within 2 minutes of booking.",
    aUr: "فعال سواری اسکرین کھولیں اور 'سواری منسوخ کریں' پر ٹیپ کریں۔ بکنگ کے 2 منٹ کے اندر منسوخی مفت ہے۔",
  },
  {
    q: "How does wallet top-up work?",
    qUr: "والیٹ ٹاپ اپ کیسے کام کرتا ہے؟",
    a: "Add money via Easypaisa, JazzCash, or bank transfer. Funds are credited instantly.",
    aUr: "ایزی پیسہ، جیز کیش، یا بینک ٹرانسفر کے ذریعے رقم شامل کریں۔ فنڈز فوری طور پر جمع ہو جاتے ہیں۔",
  },
  {
    q: "What is the SOS feature?",
    qUr: "SOS فیچر کیا ہے؟",
    a: "During a ride, tap SOS to alert emergency contacts and share your live location with authorities.",
    aUr: "سواری کے دوران، ایمرجنسی کانٹیکٹس کو الرٹ کرنے اور حکام کے ساتھ اپنی لائیو لوکیشن شیئر کرنے کے لیے SOS ٹیپ کریں۔",
  },
  {
    q: "How are fares calculated?",
    qUr: "کرایہ کیسے حساب لگایا جاتا ہے؟",
    a: "Fares = Base fare + (Rs/km × distance). Each vehicle type has its own base fare and per-km rate.",
    aUr: "کرایہ = بنیادی کرایہ + (Rs/km × فاصلہ)۔ ہر گاڑی کی قسم کا اپنا بنیادی کرایہ اور فی کلومیٹر ریٹ ہے۔",
  },
];

const ADD_MONEY_OPTIONS = [
  {
    id: "easypaisa",
    label: "Easypaisa",
    labelUr: "ایزی پیسہ",
    color: "bg-green-500",
  },
  {
    id: "jazzcash",
    label: "JazzCash",
    labelUr: "جیز کیش",
    color: "bg-red-500",
  },
  {
    id: "bank",
    label: "Bank Transfer",
    labelUr: "بینک ٹرانسفر",
    color: "bg-blue-500",
  },
];

export default function CustomerProfile() {
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const theme = useAppStore((s) => s.theme);
  const customer = useAppStore((s) => s.currentCustomer)!;
  const setCurrentCustomer = useAppStore((s) => s.setCurrentCustomer);
  const toggleTheme = useAppStore((s) => s.toggleTheme);
  const toggleLanguage = useAppStore((s) => s.toggleLanguage);
  const updateCustomerBalance = useAppStore((s) => s.updateCustomerBalance);

  const [addMoneyOpen, setAddMoneyOpen] = useState(false);
  const [addAmount, setAddAmount] = useState("500");
  const [addMethod, setAddMethod] = useState("easypaisa");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const unreadCount = MOCK_NOTIFICATIONS.filter((n) => !n.read).length;

  const initials = customer.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  function handleAddMoney() {
    const amount = Number.parseInt(addAmount, 10);
    if (amount > 0) {
      updateCustomerBalance(amount);
      setAddMoneyOpen(false);
      setAddAmount("500");
    }
  }

  const toggleSection = (key: string) =>
    setExpandedSection(expandedSection === key ? null : key);

  return (
    <div
      className="min-h-screen bg-background"
      data-ocid="customer_profile.page"
    >
      {/* Header */}
      <header className="bg-card border-b border-border px-4 py-3 flex items-center gap-3 sticky top-0 z-10">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate("/customer/home")}
          data-ocid="customer_profile.back"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="font-display font-bold text-foreground flex-1">
          {t("profile", language)}
        </h1>
        <LanguageToggle />
        <ThemeToggle />
      </header>

      {/* Avatar + Info */}
      <div className="bg-card border-b border-border p-6">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center shadow-gold shrink-0">
            <span className="text-2xl font-black text-primary">{initials}</span>
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-xl font-black text-foreground truncate">
              {customer.name}
            </h2>
            <p className="text-sm text-muted-foreground">{customer.phone}</p>
            {customer.email && (
              <p className="text-xs text-muted-foreground truncate">
                {customer.email}
              </p>
            )}
          </div>
          <Button
            variant="outline"
            size="sm"
            data-ocid="customer_profile.edit_button"
          >
            {t("edit", language)}
          </Button>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3 mt-5">
          <div className="text-center p-3 bg-muted/30 rounded-xl">
            <div className="text-2xl font-black text-primary">
              {customer.totalRides}
            </div>
            <div className="text-xs text-muted-foreground mt-0.5">
              {t("totalRides", language)}
            </div>
          </div>
          <div className="text-center p-3 bg-muted/30 rounded-xl">
            <div className="text-2xl font-black text-foreground">
              {customer.rating}⭐
            </div>
            <div className="text-xs text-muted-foreground mt-0.5">
              {t("rating", language)}
            </div>
          </div>
          <div className="text-center p-3 bg-muted/30 rounded-xl">
            <div className="text-lg font-black text-primary">
              Rs.{customer.walletBalance}
            </div>
            <div className="text-xs text-muted-foreground mt-0.5">
              {t("walletBalance", language)}
            </div>
          </div>
        </div>
      </div>

      {/* Wallet section */}
      <div
        className="bg-muted/20 border-b border-border p-4"
        data-ocid="customer_profile.wallet_section"
      >
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <Wallet className="w-5 h-5 text-primary" />
            <span className="font-semibold text-foreground">
              {t("walletBalance", language)}
            </span>
          </div>
          <Button
            size="sm"
            className="btn-gold gap-1"
            onClick={() => setAddMoneyOpen(true)}
            data-ocid="customer_profile.add_money_button"
          >
            <Plus className="w-3.5 h-3.5" />
            {language === "ur" ? "رقم شامل" : "Add Money"}
          </Button>
        </div>
        <p className="text-3xl font-black text-primary pl-7">
          Rs. {customer.walletBalance}
        </p>
      </div>

      {/* Navigation */}
      <div className="bg-background p-4 space-y-1">
        {/* Ride History */}
        <button
          type="button"
          className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-muted/40 transition-smooth text-left"
          onClick={() => navigate("/customer/history")}
          data-ocid="customer_profile.ride_history"
        >
          <div className="w-9 h-9 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0">
            <Clock className="w-4 h-4 text-blue-400" />
          </div>
          <span className="flex-1 text-sm font-medium text-foreground">
            {t("rideHistory", language)}
          </span>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        </button>

        {/* Notifications */}
        <button
          type="button"
          className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-muted/40 transition-smooth text-left"
          onClick={() => navigate("/customer/notifications")}
          data-ocid="customer_profile.notifications_link"
        >
          <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
            <Bell className="w-4 h-4 text-primary" />
          </div>
          <span className="flex-1 text-sm font-medium text-foreground">
            {t("notifications", language)}
          </span>
          {unreadCount > 0 && (
            <Badge className="text-xs px-1.5 py-0.5 bg-primary text-primary-foreground">
              {unreadCount}
            </Badge>
          )}
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        </button>

        {/* Saved Places expandable */}
        <button
          type="button"
          className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-muted/40 transition-smooth text-left"
          onClick={() => toggleSection("savedPlaces")}
          data-ocid="customer_profile.saved_places"
        >
          <div className="w-9 h-9 rounded-lg bg-purple-500/10 flex items-center justify-center shrink-0">
            <MapPin className="w-4 h-4 text-purple-400" />
          </div>
          <span className="flex-1 text-sm font-medium text-foreground">
            {t("savedPlaces", language)}
          </span>
          {expandedSection === "savedPlaces" ? (
            <ChevronUp className="w-4 h-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          )}
        </button>
        {expandedSection === "savedPlaces" && (
          <div className="ml-3 mr-1 space-y-1 animate-fade-in">
            {SAVED_PLACES.map((place) => (
              <div
                key={place.id}
                className="flex items-center gap-3 p-3 rounded-lg bg-muted/30"
                data-ocid={`customer_profile.saved_place.${place.id}`}
              >
                <place.icon className={`w-4 h-4 ${place.color} shrink-0`} />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground">
                    {language === "ur" ? place.labelUr : place.label}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {language === "ur" ? place.addressUr : place.address}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Support / FAQ expandable */}
        <button
          type="button"
          className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-muted/40 transition-smooth text-left"
          onClick={() => toggleSection("support")}
          data-ocid="customer_profile.support"
        >
          <div className="w-9 h-9 rounded-lg bg-amber-500/10 flex items-center justify-center shrink-0">
            <HelpCircle className="w-4 h-4 text-amber-400" />
          </div>
          <span className="flex-1 text-sm font-medium text-foreground">
            {t("support", language)}
          </span>
          {expandedSection === "support" ? (
            <ChevronUp className="w-4 h-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          )}
        </button>
        {expandedSection === "support" && (
          <div className="ml-3 mr-1 space-y-1 animate-fade-in">
            {FAQ_ITEMS.map((item, idx) => (
              <div
                key={item.q}
                className="rounded-lg border border-border overflow-hidden"
              >
                <button
                  type="button"
                  className="w-full flex items-center justify-between p-3 text-left bg-card hover:bg-muted/30 transition-smooth"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  data-ocid={`customer_profile.faq.${idx + 1}`}
                >
                  <span className="text-sm font-medium text-foreground pr-2">
                    {language === "ur" ? item.qUr : item.q}
                  </span>
                  {openFaq === idx ? (
                    <ChevronUp className="w-4 h-4 text-muted-foreground shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />
                  )}
                </button>
                {openFaq === idx && (
                  <div className="px-3 pb-3 pt-1 bg-muted/20 text-xs text-muted-foreground leading-relaxed">
                    {language === "ur" ? item.aUr : item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Settings expandable */}
        <button
          type="button"
          className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-muted/40 transition-smooth text-left"
          onClick={() => toggleSection("settings")}
          data-ocid="customer_profile.settings"
        >
          <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center shrink-0">
            <Settings className="w-4 h-4 text-muted-foreground" />
          </div>
          <span className="flex-1 text-sm font-medium text-foreground">
            {t("settings", language)}
          </span>
          {expandedSection === "settings" ? (
            <ChevronUp className="w-4 h-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          )}
        </button>
        {expandedSection === "settings" && (
          <div className="ml-3 mr-1 space-y-1 animate-fade-in">
            {/* Language toggle */}
            <div
              className="flex items-center justify-between p-3 rounded-lg bg-muted/30"
              data-ocid="customer_profile.language_toggle"
            >
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-foreground">
                  {language === "ur" ? "زبان" : "Language"}
                </span>
              </div>
              <button
                type="button"
                onClick={toggleLanguage}
                className="px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-xs font-semibold text-primary transition-smooth hover:bg-primary/20"
              >
                {language === "en" ? "اردو" : "English"}
              </button>
            </div>
            {/* Theme toggle */}
            <div
              className="flex items-center justify-between p-3 rounded-lg bg-muted/30"
              data-ocid="customer_profile.theme_toggle"
            >
              <div className="flex items-center gap-2">
                {theme === "dark" ? (
                  <Moon className="w-4 h-4 text-muted-foreground" />
                ) : (
                  <Sun className="w-4 h-4 text-muted-foreground" />
                )}
                <span className="text-sm text-foreground">
                  {language === "ur" ? "تھیم" : "Theme"}
                </span>
              </div>
              <button
                type="button"
                onClick={toggleTheme}
                className="px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-xs font-semibold text-primary transition-smooth hover:bg-primary/20"
              >
                {theme === "dark"
                  ? language === "ur"
                    ? "لائٹ"
                    : "Light"
                  : language === "ur"
                    ? "ڈارک"
                    : "Dark"}
              </button>
            </div>
            {/* Notifications toggle */}
            <div
              className="flex items-center justify-between p-3 rounded-lg bg-muted/30"
              data-ocid="customer_profile.notifications_toggle"
            >
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-foreground">
                  {language === "ur" ? "اطلاعات" : "Notifications"}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setNotificationsEnabled((v) => !v)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-smooth ${
                  notificationsEnabled ? "bg-primary" : "bg-muted"
                }`}
                data-ocid="customer_profile.notifications_switch"
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    notificationsEnabled ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>
        )}

        {/* Sign out */}
        <div className="pt-2">
          <button
            type="button"
            className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-destructive/10 transition-smooth text-left"
            onClick={() => {
              setCurrentCustomer(null);
              navigate("/");
            }}
            data-ocid="customer_profile.logout"
          >
            <div className="w-9 h-9 rounded-lg bg-destructive/10 flex items-center justify-center shrink-0">
              <LogOut className="w-4 h-4 text-destructive" />
            </div>
            <span className="text-sm font-medium text-destructive">
              {t("logout", language)}
            </span>
          </button>
        </div>
      </div>

      {/* Add Money Dialog */}
      <Dialog open={addMoneyOpen} onOpenChange={setAddMoneyOpen}>
        <DialogContent
          className="max-w-sm"
          data-ocid="customer_profile.add_money_dialog"
        >
          <DialogHeader>
            <DialogTitle className="text-foreground">
              {language === "ur"
                ? "والیٹ میں رقم شامل کریں"
                : "Add Money to Wallet"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            {/* Amount selector */}
            <div>
              <p className="text-xs text-muted-foreground mb-2">
                {language === "ur" ? "رقم" : "Amount (Rs.)"}
              </p>
              <div className="grid grid-cols-4 gap-2 mb-2">
                {["200", "500", "1000", "2000"].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setAddAmount(amt)}
                    className={`py-2 rounded-lg text-sm font-semibold border transition-smooth ${
                      addAmount === amt
                        ? "border-primary bg-primary/20 text-primary"
                        : "border-border text-foreground hover:bg-muted/40"
                    }`}
                    data-ocid={`customer_profile.amount_btn.${amt}`}
                  >
                    {amt}
                  </button>
                ))}
              </div>
              <input
                type="number"
                value={addAmount}
                onChange={(e) => setAddAmount(e.target.value)}
                placeholder="Custom amount"
                className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                data-ocid="customer_profile.amount_input"
              />
            </div>

            {/* Payment method */}
            <div>
              <p className="text-xs text-muted-foreground mb-2">
                {language === "ur" ? "ادائیگی کا طریقہ" : "Payment Method"}
              </p>
              <div className="space-y-2">
                {ADD_MONEY_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setAddMethod(opt.id)}
                    className={`w-full flex items-center gap-3 p-3 rounded-lg border transition-smooth ${
                      addMethod === opt.id
                        ? "border-primary bg-primary/10"
                        : "border-border hover:bg-muted/30"
                    }`}
                    data-ocid={`customer_profile.payment_method.${opt.id}`}
                  >
                    <span className={`w-3 h-3 rounded-full ${opt.color}`} />
                    <span className="text-sm text-foreground">
                      {language === "ur" ? opt.labelUr : opt.label}
                    </span>
                    {addMethod === opt.id && (
                      <span className="ml-auto text-primary text-xs">✓</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-2 pt-1">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setAddMoneyOpen(false)}
                data-ocid="customer_profile.add_money_cancel"
              >
                {t("cancel", language)}
              </Button>
              <Button
                className="flex-1 btn-gold"
                onClick={handleAddMoney}
                data-ocid="customer_profile.add_money_confirm"
              >
                {language === "ur" ? "شامل کریں" : "Add Money"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
