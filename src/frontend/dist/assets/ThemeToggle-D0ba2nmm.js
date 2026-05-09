import { a as useAppStore, j as jsxRuntimeExports } from "./index-Dr4EORmf.js";
import { c as createLucideIcon } from "./translations-DHB6j-_C.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z", key: "a7tn18" }]
];
const Moon = createLucideIcon("moon", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
  ["path", { d: "M12 2v2", key: "tus03m" }],
  ["path", { d: "M12 20v2", key: "1lh1kg" }],
  ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
  ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
  ["path", { d: "M2 12h2", key: "1t8f8n" }],
  ["path", { d: "M20 12h2", key: "1q8mjw" }],
  ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
  ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }]
];
const Sun = createLucideIcon("sun", __iconNode);
function LanguageToggle({ className = "" }) {
  const { language, toggleLanguage } = useAppStore();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick: toggleLanguage,
      "data-ocid": "lang.toggle",
      "aria-label": language === "en" ? "Switch to Urdu" : "Switch to English",
      className: `
        inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full
        border border-border bg-card text-card-foreground
        text-xs font-semibold tracking-wide
        hover:bg-muted hover:border-[#FFD700]/60
        transition-smooth cursor-pointer
        ${className}
      `,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: language === "en" ? "text-[#FFD700]" : "text-muted-foreground",
            children: "EN"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "/" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `font-naskh ${language === "ur" ? "text-[#FFD700]" : "text-muted-foreground"}`,
            children: "اردو"
          }
        )
      ]
    }
  );
}
function ThemeToggle({ className = "" }) {
  const { theme, toggleTheme } = useAppStore();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      onClick: toggleTheme,
      "data-ocid": "theme.toggle",
      "aria-label": theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
      className: `
        w-9 h-9 flex items-center justify-center rounded-full
        border border-border bg-card text-card-foreground
        hover:bg-muted hover:border-[#FFD700]/60 hover:text-[#FFD700]
        transition-smooth cursor-pointer
        ${className}
      `,
      children: theme === "dark" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Sun, { size: 16, className: "text-[#FFD700]" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Moon, { size: 16 })
    }
  );
}
export {
  LanguageToggle as L,
  Moon as M,
  Sun as S,
  ThemeToggle as T
};
