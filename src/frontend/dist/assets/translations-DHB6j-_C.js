import { r as reactExports, j as jsxRuntimeExports, d as React, g as clsx } from "./index-Dr4EORmf.js";
function setRef(ref, value) {
  if (typeof ref === "function") {
    return ref(value);
  } else if (ref !== null && ref !== void 0) {
    ref.current = value;
  }
}
function composeRefs(...refs) {
  return (node) => {
    let hasCleanup = false;
    const cleanups = refs.map((ref) => {
      const cleanup = setRef(ref, node);
      if (!hasCleanup && typeof cleanup == "function") {
        hasCleanup = true;
      }
      return cleanup;
    });
    if (hasCleanup) {
      return () => {
        for (let i = 0; i < cleanups.length; i++) {
          const cleanup = cleanups[i];
          if (typeof cleanup == "function") {
            cleanup();
          } else {
            setRef(refs[i], null);
          }
        }
      };
    }
  };
}
function useComposedRefs(...refs) {
  return reactExports.useCallback(composeRefs(...refs), refs);
}
var REACT_LAZY_TYPE = Symbol.for("react.lazy");
var use = React[" use ".trim().toString()];
function isPromiseLike(value) {
  return typeof value === "object" && value !== null && "then" in value;
}
function isLazyComponent(element) {
  return element != null && typeof element === "object" && "$$typeof" in element && element.$$typeof === REACT_LAZY_TYPE && "_payload" in element && isPromiseLike(element._payload);
}
// @__NO_SIDE_EFFECTS__
function createSlot(ownerName) {
  const SlotClone = /* @__PURE__ */ createSlotClone(ownerName);
  const Slot2 = reactExports.forwardRef((props, forwardedRef) => {
    let { children, ...slotProps } = props;
    if (isLazyComponent(children) && typeof use === "function") {
      children = use(children._payload);
    }
    const childrenArray = reactExports.Children.toArray(children);
    const slottable = childrenArray.find(isSlottable);
    if (slottable) {
      const newElement = slottable.props.children;
      const newChildren = childrenArray.map((child) => {
        if (child === slottable) {
          if (reactExports.Children.count(newElement) > 1) return reactExports.Children.only(null);
          return reactExports.isValidElement(newElement) ? newElement.props.children : null;
        } else {
          return child;
        }
      });
      return /* @__PURE__ */ jsxRuntimeExports.jsx(SlotClone, { ...slotProps, ref: forwardedRef, children: reactExports.isValidElement(newElement) ? reactExports.cloneElement(newElement, void 0, newChildren) : null });
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsx(SlotClone, { ...slotProps, ref: forwardedRef, children });
  });
  Slot2.displayName = `${ownerName}.Slot`;
  return Slot2;
}
var Slot = /* @__PURE__ */ createSlot("Slot");
// @__NO_SIDE_EFFECTS__
function createSlotClone(ownerName) {
  const SlotClone = reactExports.forwardRef((props, forwardedRef) => {
    let { children, ...slotProps } = props;
    if (isLazyComponent(children) && typeof use === "function") {
      children = use(children._payload);
    }
    if (reactExports.isValidElement(children)) {
      const childrenRef = getElementRef(children);
      const props2 = mergeProps(slotProps, children.props);
      if (children.type !== reactExports.Fragment) {
        props2.ref = forwardedRef ? composeRefs(forwardedRef, childrenRef) : childrenRef;
      }
      return reactExports.cloneElement(children, props2);
    }
    return reactExports.Children.count(children) > 1 ? reactExports.Children.only(null) : null;
  });
  SlotClone.displayName = `${ownerName}.SlotClone`;
  return SlotClone;
}
var SLOTTABLE_IDENTIFIER = Symbol("radix.slottable");
function isSlottable(child) {
  return reactExports.isValidElement(child) && typeof child.type === "function" && "__radixId" in child.type && child.type.__radixId === SLOTTABLE_IDENTIFIER;
}
function mergeProps(slotProps, childProps) {
  const overrideProps = { ...childProps };
  for (const propName in childProps) {
    const slotPropValue = slotProps[propName];
    const childPropValue = childProps[propName];
    const isHandler = /^on[A-Z]/.test(propName);
    if (isHandler) {
      if (slotPropValue && childPropValue) {
        overrideProps[propName] = (...args) => {
          const result = childPropValue(...args);
          slotPropValue(...args);
          return result;
        };
      } else if (slotPropValue) {
        overrideProps[propName] = slotPropValue;
      }
    } else if (propName === "style") {
      overrideProps[propName] = { ...slotPropValue, ...childPropValue };
    } else if (propName === "className") {
      overrideProps[propName] = [slotPropValue, childPropValue].filter(Boolean).join(" ");
    }
  }
  return { ...slotProps, ...overrideProps };
}
function getElementRef(element) {
  var _a, _b;
  let getter = (_a = Object.getOwnPropertyDescriptor(element.props, "ref")) == null ? void 0 : _a.get;
  let mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
  if (mayWarn) {
    return element.ref;
  }
  getter = (_b = Object.getOwnPropertyDescriptor(element, "ref")) == null ? void 0 : _b.get;
  mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
  if (mayWarn) {
    return element.props.ref;
  }
  return element.props.ref || element.ref;
}
const falsyToString = (value) => typeof value === "boolean" ? `${value}` : value === 0 ? "0" : value;
const cx = clsx;
const cva = (base, config) => (props) => {
  var _config_compoundVariants;
  if ((config === null || config === void 0 ? void 0 : config.variants) == null) return cx(base, props === null || props === void 0 ? void 0 : props.class, props === null || props === void 0 ? void 0 : props.className);
  const { variants, defaultVariants } = config;
  const getVariantClassNames = Object.keys(variants).map((variant) => {
    const variantProp = props === null || props === void 0 ? void 0 : props[variant];
    const defaultVariantProp = defaultVariants === null || defaultVariants === void 0 ? void 0 : defaultVariants[variant];
    if (variantProp === null) return null;
    const variantKey = falsyToString(variantProp) || falsyToString(defaultVariantProp);
    return variants[variant][variantKey];
  });
  const propsWithoutUndefined = props && Object.entries(props).reduce((acc, param) => {
    let [key, value] = param;
    if (value === void 0) {
      return acc;
    }
    acc[key] = value;
    return acc;
  }, {});
  const getCompoundVariantClassNames = config === null || config === void 0 ? void 0 : (_config_compoundVariants = config.compoundVariants) === null || _config_compoundVariants === void 0 ? void 0 : _config_compoundVariants.reduce((acc, param) => {
    let { class: cvClass, className: cvClassName, ...compoundVariantOptions } = param;
    return Object.entries(compoundVariantOptions).every((param2) => {
      let [key, value] = param2;
      return Array.isArray(value) ? value.includes({
        ...defaultVariants,
        ...propsWithoutUndefined
      }[key]) : {
        ...defaultVariants,
        ...propsWithoutUndefined
      }[key] === value;
    }) ? [
      ...acc,
      cvClass,
      cvClassName
    ] : acc;
  }, []);
  return cx(base, getVariantClassNames, getCompoundVariantClassNames, props === null || props === void 0 ? void 0 : props.class, props === null || props === void 0 ? void 0 : props.className);
};
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const toCamelCase = (string) => string.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase()
);
const toPascalCase = (string) => {
  const camelCase = toCamelCase(string);
  return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
const mergeClasses = (...classes) => classes.filter((className, index, array) => {
  return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
const hasA11yProp = (props) => {
  for (const prop in props) {
    if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
      return true;
    }
  }
};
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Icon = reactExports.forwardRef(
  ({
    color = "currentColor",
    size = 24,
    strokeWidth = 2,
    absoluteStrokeWidth,
    className = "",
    children,
    iconNode,
    ...rest
  }, ref) => reactExports.createElement(
    "svg",
    {
      ref,
      ...defaultAttributes,
      width: size,
      height: size,
      stroke: color,
      strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
      className: mergeClasses("lucide", className),
      ...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
      ...rest
    },
    [
      ...iconNode.map(([tag, attrs]) => reactExports.createElement(tag, attrs)),
      ...Array.isArray(children) ? children : [children]
    ]
  )
);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const createLucideIcon = (iconName, iconNode) => {
  const Component = reactExports.forwardRef(
    ({ className, ...props }, ref) => reactExports.createElement(Icon, {
      ref,
      iconNode,
      className: mergeClasses(
        `lucide-${toKebabCase(toPascalCase(iconName))}`,
        `lucide-${iconName}`,
        className
      ),
      ...props
    })
  );
  Component.displayName = toPascalCase(iconName);
  return Component;
};
const en = {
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
  totalFare: "Total Fare"
};
const ur = {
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
  totalFare: "کل کرایہ"
};
const translations = { en, ur };
function t(key, lang = "en") {
  return translations[lang][key] ?? translations.en[key] ?? key;
}
export {
  Slot as S,
  createSlot as a,
  composeRefs as b,
  createLucideIcon as c,
  cva as d,
  t,
  useComposedRefs as u
};
