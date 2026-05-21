import { createContext, useContext, useState, useEffect } from "react";

type Theme = "renaissance";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  colors: {
    bg: string;
    bgAlt: string;
    text: string;
    textMuted: string;
    accent: string;
    accentAlt: string;
    surface: string;
    border: string;
  };
}

const ThemeContext = createContext<ThemeContextType | null>(null);

const themes = {
  renaissance: {
    bg: "#0B0B0B",
    bgAlt: "#D9D9C3",
    text: "#F5F0E8",
    textMuted: "#8A8A7A",
    accent: "#7B68EE",
    accentAlt: "#C5A55A",
    surface: "rgba(255,255,255,0.04)",
    border: "rgba(255,255,255,0.08)",
  },
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme] = useState<Theme>("renaissance");
  const toggleTheme = () => {};
  const colors = themes[theme];

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}