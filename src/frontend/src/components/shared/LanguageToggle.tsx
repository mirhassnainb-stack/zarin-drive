import { useAppStore } from "../../stores/appStore";

interface LanguageToggleProps {
  className?: string;
}

export function LanguageToggle({ className = "" }: LanguageToggleProps) {
  const { language, toggleLanguage } = useAppStore();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      data-ocid="lang.toggle"
      aria-label={language === "en" ? "Switch to Urdu" : "Switch to English"}
      className={`
        inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full
        border border-border bg-card text-card-foreground
        text-xs font-semibold tracking-wide
        hover:bg-muted hover:border-[#FFD700]/60
        transition-smooth cursor-pointer
        ${className}
      `}
    >
      <span
        className={
          language === "en" ? "text-[#FFD700]" : "text-muted-foreground"
        }
      >
        EN
      </span>
      <span className="text-muted-foreground">/</span>
      <span
        className={`font-naskh ${language === "ur" ? "text-[#FFD700]" : "text-muted-foreground"}`}
      >
        اردو
      </span>
    </button>
  );
}

export default LanguageToggle;
