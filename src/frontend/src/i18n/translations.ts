export type TranslationKey =
  | "appName"
  | "appTagline"
  | "driverAppName"
  | "driverAppTagline"
  | "enterCustomerApp"
  | "enterDriverApp"
  | "login"
  | "signup"
  | "logout"
  | "fullName"
  | "phone"
  | "email"
  | "password"
  | "confirmPassword"
  | "forgotPassword"
  | "rememberMe"
  | "orContinueWith"
  | "loginWithGoogle"
  | "otpVerification"
  | "enterOtp"
  | "resendOtp"
  | "verifyOtp"
  | "termsAndConditions"
  | "hello"
  | "whereToGo"
  | "searchDestination"
  | "recentSearches"
  | "suggestedPlaces"
  | "selectVehicle"
  | "estimatedFare"
  | "eta"
  | "nearbyDrivers"
  | "confirmRide"
  | "searchingDriver"
  | "driverFound"
  | "driverArriving"
  | "rideStarted"
  | "rideInProgress"
  | "rideCompleted"
  | "rideCancelled"
  | "sosButton"
  | "shareTrip"
  | "callDriver"
  | "chatDriver"
  | "paymentMethod"
  | "cash"
  | "wallet"
  | "easypaisa"
  | "jazzCash"
  | "ratYourRide"
  | "submitRating"
  | "rideHistory"
  | "savedPlaces"
  | "walletBalance"
  | "notifications"
  | "profile"
  | "settings"
  | "support"
  | "myRides"
  | "home"
  | "online"
  | "offline"
  | "goOnline"
  | "goOffline"
  | "todayEarnings"
  | "weeklyEarnings"
  | "accept"
  | "reject"
  | "arrivedAtPickup"
  | "startRide"
  | "endRide"
  | "enterOtpToStart"
  | "commission"
  | "netEarnings"
  | "rankGold"
  | "rankDiamond"
  | "rankPlatinum"
  | "walletLimit"
  | "accountPaused"
  | "vehicleDetails"
  | "cnic"
  | "rating"
  | "totalRides"
  | "distance"
  | "loading"
  | "error"
  | "retry"
  | "back"
  | "cancel"
  | "confirm"
  | "save"
  | "edit"
  | "activationCode"
  | "enterActivationCode"
  | "noRidesYet"
  | "perKm"
  | "passengers"
  | "pickupLocation"
  | "dropLocation"
  | "fareBreakdown"
  | "baseFare"
  | "distanceCharge"
  | "totalFare";

export type Translations = Record<TranslationKey, string>;

const en: Translations = {
  appName: "Zarin Drive",
  appTagline: "Fast, Safe & Reliable Rides in Gwadar",
  driverAppName: "Zarin Pro",
  driverAppTagline: "Earn More. Drive Smart.",
  enterCustomerApp: "Book a Ride",
  enterDriverApp: "Driver Portal",
  login: "Login",
  signup: "Sign Up",
  logout: "Logout",
  fullName: "Full Name",
  phone: "Phone Number",
  email: "Email Address",
  password: "Password",
  confirmPassword: "Confirm Password",
  forgotPassword: "Forgot Password?",
  rememberMe: "Remember me",
  orContinueWith: "Or continue with",
  loginWithGoogle: "Continue with Google",
  otpVerification: "OTP Verification",
  enterOtp: "Enter the 4-digit code sent to your number",
  resendOtp: "Resend OTP",
  verifyOtp: "Verify",
  termsAndConditions: "Terms & Conditions",
  hello: "Hello",
  whereToGo: "Where do you want to go?",
  searchDestination: "Search destination...",
  recentSearches: "Recent Searches",
  suggestedPlaces: "Suggested Places",
  selectVehicle: "Select Vehicle",
  estimatedFare: "Est. Fare",
  eta: "ETA",
  nearbyDrivers: "Nearby",
  confirmRide: "Confirm Ride",
  searchingDriver: "Searching for a driver...",
  driverFound: "Driver Found!",
  driverArriving: "Driver is Arriving",
  rideStarted: "Ride Started",
  rideInProgress: "On the Way",
  rideCompleted: "Ride Completed",
  rideCancelled: "Ride Cancelled",
  sosButton: "SOS",
  shareTrip: "Share Trip",
  callDriver: "Call Driver",
  chatDriver: "Chat",
  paymentMethod: "Payment Method",
  cash: "Cash",
  wallet: "Wallet",
  easypaisa: "Easypaisa",
  jazzCash: "JazzCash",
  ratYourRide: "Rate Your Ride",
  submitRating: "Submit Rating",
  rideHistory: "Ride History",
  savedPlaces: "Saved Places",
  walletBalance: "Wallet Balance",
  notifications: "Notifications",
  profile: "Profile",
  settings: "Settings",
  support: "Support",
  myRides: "My Rides",
  home: "Home",
  online: "Online",
  offline: "Offline",
  goOnline: "Go Online",
  goOffline: "Go Offline",
  todayEarnings: "Today's Earnings",
  weeklyEarnings: "Weekly Earnings",
  accept: "Accept",
  reject: "Reject",
  arrivedAtPickup: "I've Arrived",
  startRide: "Start Ride",
  endRide: "End Ride",
  enterOtpToStart: "Enter Customer OTP to start ride",
  commission: "Platform Commission (20%)",
  netEarnings: "Net Earnings",
  rankGold: "Gold",
  rankDiamond: "Diamond",
  rankPlatinum: "Platinum",
  walletLimit: "Wallet Limit",
  accountPaused: "Account Paused - Wallet limit exceeded",
  vehicleDetails: "Vehicle Details",
  cnic: "CNIC",
  rating: "Rating",
  totalRides: "Total Rides",
  distance: "Distance",
  loading: "Loading...",
  error: "Something went wrong",
  retry: "Retry",
  back: "Back",
  cancel: "Cancel",
  confirm: "Confirm",
  save: "Save",
  edit: "Edit",
  activationCode: "Activation Code",
  enterActivationCode: "Enter your secret activation code",
  noRidesYet: "No rides yet",
  perKm: "per km",
  passengers: "passengers",
  pickupLocation: "Pickup Location",
  dropLocation: "Drop Location",
  fareBreakdown: "Fare Breakdown",
  baseFare: "Base Fare",
  distanceCharge: "Distance Charge",
  totalFare: "Total Fare",
};

const ur: Translations = {
  appName: "زرین ڈرائیو",
  appTagline: "گوادر میں تیز، محفوظ اور قابل اعتماد سواری",
  driverAppName: "زرین پرو",
  driverAppTagline: "زیادہ کمائیں۔ سمارٹ چلائیں۔",
  enterCustomerApp: "سواری بک کریں",
  enterDriverApp: "ڈرائیور پورٹل",
  login: "لاگ ان",
  signup: "سائن اپ",
  logout: "لاگ آؤٹ",
  fullName: "پورا نام",
  phone: "فون نمبر",
  email: "ای میل پتہ",
  password: "پاس ورڈ",
  confirmPassword: "پاس ورڈ تصدیق کریں",
  forgotPassword: "پاس ورڈ بھول گئے؟",
  rememberMe: "مجھے یاد رکھیں",
  orContinueWith: "یا جاری رکھیں",
  loginWithGoogle: "گوگل سے جاری رکھیں",
  otpVerification: "او ٹی پی تصدیق",
  enterOtp: "اپنے نمبر پر بھیجا گیا 4 ہندسوں کا کوڈ درج کریں",
  resendOtp: "او ٹی پی دوبارہ بھیجیں",
  verifyOtp: "تصدیق کریں",
  termsAndConditions: "شرائط و ضوابط",
  hello: "ہیلو",
  whereToGo: "کہاں جانا ہے؟",
  searchDestination: "منزل تلاش کریں...",
  recentSearches: "حالیہ تلاش",
  suggestedPlaces: "تجویز کردہ مقامات",
  selectVehicle: "گاڑی منتخب کریں",
  estimatedFare: "تخمینی کرایہ",
  eta: "آمد وقت",
  nearbyDrivers: "قریبی",
  confirmRide: "سواری تصدیق کریں",
  searchingDriver: "ڈرائیور تلاش ہو رہا ہے...",
  driverFound: "ڈرائیور مل گیا!",
  driverArriving: "ڈرائیور آ رہا ہے",
  rideStarted: "سواری شروع",
  rideInProgress: "راستے میں",
  rideCompleted: "سواری مکمل",
  rideCancelled: "سواری منسوخ",
  sosButton: "ایس او ایس",
  shareTrip: "سفر شیئر کریں",
  callDriver: "ڈرائیور کو کال کریں",
  chatDriver: "چیٹ",
  paymentMethod: "ادائیگی کا طریقہ",
  cash: "نقد",
  wallet: "والیٹ",
  easypaisa: "ایزی پیسہ",
  jazzCash: "جیز کیش",
  ratYourRide: "اپنی سواری کو ریٹ کریں",
  submitRating: "ریٹنگ جمع کریں",
  rideHistory: "سواری کی تاریخ",
  savedPlaces: "محفوظ مقامات",
  walletBalance: "والیٹ بیلنس",
  notifications: "اطلاعات",
  profile: "پروفائل",
  settings: "ترتیبات",
  support: "مدد",
  myRides: "میری سواریاں",
  home: "ہوم",
  online: "آن لائن",
  offline: "آف لائن",
  goOnline: "آن لائن جائیں",
  goOffline: "آف لائن جائیں",
  todayEarnings: "آج کی کمائی",
  weeklyEarnings: "ہفتہ وار کمائی",
  accept: "قبول کریں",
  reject: "رد کریں",
  arrivedAtPickup: "میں پہنچ گیا",
  startRide: "سواری شروع کریں",
  endRide: "سواری ختم کریں",
  enterOtpToStart: "سواری شروع کرنے کے لیے کسٹمر OTP درج کریں",
  commission: "پلیٹ فارم کمیشن (20%)",
  netEarnings: "خالص کمائی",
  rankGold: "سونا",
  rankDiamond: "ہیرا",
  rankPlatinum: "پلاٹینم",
  walletLimit: "والیٹ کی حد",
  accountPaused: "اکاؤنٹ معطل - والیٹ کی حد سے تجاوز",
  vehicleDetails: "گاڑی کی تفصیلات",
  cnic: "شناختی کارڈ",
  rating: "ریٹنگ",
  totalRides: "کل سواریاں",
  distance: "فاصلہ",
  loading: "لوڈ ہو رہا ہے...",
  error: "کچھ غلط ہوا",
  retry: "دوبارہ کوشش کریں",
  back: "واپس",
  cancel: "منسوخ",
  confirm: "تصدیق",
  save: "محفوظ کریں",
  edit: "ترمیم",
  activationCode: "ایکٹیویشن کوڈ",
  enterActivationCode: "اپنا خفیہ ایکٹیویشن کوڈ درج کریں",
  noRidesYet: "ابھی تک کوئی سواری نہیں",
  perKm: "فی کلومیٹر",
  passengers: "مسافر",
  pickupLocation: "پک اپ مقام",
  dropLocation: "ڈراپ مقام",
  fareBreakdown: "کرایہ کی تفصیل",
  baseFare: "بنیادی کرایہ",
  distanceCharge: "فاصلے کا چارج",
  totalFare: "کل کرایہ",
};

export const translations: Record<"en" | "ur", Translations> = { en, ur };

export function t(key: TranslationKey, lang: "en" | "ur" = "en"): string {
  return translations[lang][key] ?? translations.en[key] ?? key;
}
