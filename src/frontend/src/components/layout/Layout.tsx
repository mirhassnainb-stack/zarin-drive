import { type ReactNode, useEffect } from "react";
import { useAppStore } from "../../stores/appStore";

interface LayoutProps {
  children: ReactNode;
  className?: string;
}

export function Layout({ children, className = "" }: LayoutProps) {
  const theme = useAppStore((s) => s.theme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.remove("dark");
      root.classList.add("light");
    }
  }, [theme]);

  return (
    <div
      className={`min-h-screen bg-background text-foreground font-body antialiased ${className}`}
    >
      {children}
    </div>
  );
}

export default Layout;
