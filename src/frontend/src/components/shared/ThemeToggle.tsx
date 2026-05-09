import { Moon, Sun } from "lucide-react";
import { useAppStore } from "../../stores/appStore";

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className = "" }: ThemeToggleProps) {
  const { theme, toggleTheme } = useAppStore();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      data-ocid="theme.toggle"
      aria-label={
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      }
      className={`
        w-9 h-9 flex items-center justify-center rounded-full
        border border-border bg-card text-card-foreground
        hover:bg-muted hover:border-[#FFD700]/60 hover:text-[#FFD700]
        transition-smooth cursor-pointer
        ${className}
      `}
    >
      {theme === "dark" ? (
        <Sun size={16} className="text-[#FFD700]" />
      ) : (
        <Moon size={16} />
      )}
    </button>
  );
}

export default ThemeToggle;
