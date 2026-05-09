import { u as useNavigate, a as useAppStore, r as reactExports, j as jsxRuntimeExports, b as ue } from "./index-Dr4EORmf.js";
import { B as Button } from "./button-CFqrBJtt.js";
import { L as Label, I as Input, E as EyeOff, a as Eye } from "./label-Bgmmk26Z.js";
import { c as createLucideIcon, t } from "./translations-DHB6j-_C.js";
import { b as loginDriver } from "./api-DbWRpQvw.js";
import { A as ArrowLeft } from "./arrow-left-DqQelq-Q.js";
import { Z as Zap } from "./zap-DOguwqS3.js";
import { P as Phone } from "./phone-CKZp9l9X.js";
import "./mockData-CdDI5pk5.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
];
const Lock = createLucideIcon("lock", __iconNode);
function DriverLogin() {
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const setCurrentDriver = useAppStore((s) => s.setCurrentDriver);
  const [phone, setPhone] = reactExports.useState("+923360001001");
  const [code, setCode] = reactExports.useState("ZARIN001");
  const [loading, setLoading] = reactExports.useState(false);
  const [showCode, setShowCode] = reactExports.useState(false);
  const [error, setError] = reactExports.useState("");
  const handleLogin = async () => {
    setError("");
    if (!phone.trim()) return setError("Phone number is required.");
    if (!code.trim()) return setError("Activation code is required.");
    setLoading(true);
    try {
      const driver = await loginDriver(phone.trim(), code.trim());
      if (driver) {
        setCurrentDriver(driver);
        ue.success(`Welcome back, ${driver.name}!`);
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
      vehicle: "Car"
    },
    {
      phone: "+923360001002",
      code: "ZARIN002",
      name: "Naseer Khan",
      vehicle: "Bike"
    },
    {
      phone: "+923360001004",
      code: "ZARIN004",
      name: "Riaz Gichki",
      vehicle: "Premium"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen bg-background flex flex-col",
      "data-ocid": "driver_login.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "bg-card border-b border-border px-4 py-3 flex items-center gap-3 shadow-subtle", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              onClick: () => navigate("/"),
              "data-ocid": "driver_login.back",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-5 h-5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 gradient-gold rounded-md flex items-center justify-center shadow-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4 text-black", fill: "currentColor" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-foreground", children: "Zarin Pro" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "gradient-gold px-6 py-10 text-center relative overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 opacity-10",
              style: {
                backgroundImage: "radial-gradient(circle at 20% 50%, #fff 0%, transparent 60%), radial-gradient(circle at 80% 20%, #fff 0%, transparent 60%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 bg-black/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-elevated", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-11 h-11 text-black", fill: "currentColor" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-display font-black text-black mb-1", children: "Zarin Pro" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-black/70 font-medium text-sm", children: "Driver Partner Login" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center justify-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-black/50" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-black/60", children: "Authorized Partners Only" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-black/50" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 px-6 py-8 flex flex-col max-w-sm mx-auto w-full", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "phone", className: "text-sm font-semibold", children: t("phone", language) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "phone",
                    className: "pl-9 h-12 text-base",
                    placeholder: "+92 336 000 1001",
                    value: phone,
                    onChange: (e) => {
                      setPhone(e.target.value);
                      setError("");
                    },
                    "data-ocid": "driver_login.phone_input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "code", className: "text-sm font-semibold", children: t("activationCode", language) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "code",
                    type: showCode ? "text" : "password",
                    className: "pl-9 pr-10 h-12 text-base tracking-widest font-mono",
                    placeholder: "ZARINXXX",
                    value: code,
                    onChange: (e) => {
                      setCode(e.target.value.toUpperCase());
                      setError("");
                    },
                    "data-ocid": "driver_login.code_input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors",
                    onClick: () => setShowCode(!showCode),
                    "aria-label": showCode ? "Hide code" : "Show code",
                    children: showCode ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("enterActivationCode", language) })
            ] }),
            error && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "p-3 bg-destructive/10 border border-destructive/30 rounded-lg",
                "data-ocid": "driver_login.error_state",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-destructive font-medium", children: error })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: "w-full h-13 rounded-xl font-black text-black text-base transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed btn-gold",
                style: { height: "52px" },
                onClick: handleLogin,
                disabled: loading,
                "data-ocid": "driver_login.submit_button",
                children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center justify-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" }),
                  t("loading", language)
                ] }) : `${t("login", language)} →`
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 p-4 bg-muted/30 border border-border rounded-xl", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground mb-1", children: "⚠ Driver Access Only" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: "No self-registration. Contact Zarin Drive to get your activation code." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 p-4 bg-primary/5 border border-primary/20 rounded-xl space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-primary mb-2", children: "Demo Credentials" }),
            DEMO_CREDS.map((cred) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: "w-full text-left flex items-center justify-between p-2 rounded-lg hover:bg-primary/10 transition-colors",
                onClick: () => {
                  setPhone(cred.phone);
                  setCode(cred.code);
                  setError("");
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-foreground", children: cred.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                      cred.phone,
                      " · ",
                      cred.code
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs px-2 py-0.5 bg-primary/10 text-primary rounded-full font-medium", children: cred.vehicle })
                ]
              },
              cred.phone
            ))
          ] })
        ] })
      ]
    }
  );
}
export {
  DriverLogin as default
};
