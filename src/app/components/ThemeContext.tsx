import { createContext, useContext, useState, useCallback, useEffect } from "react";

type Theme = "daylight" | "darkroom";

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
  daylight: {
    bg: "#0A0A0A",
    bgAlt: "#111111",
    text: "#F4E8D8",
    textMuted: "#7A8B6E",
    accent: "#C14F3A",
    accentAlt: "#E0A458",
    surface: "#161616",
    border: "#252525",
  },
  darkroom: {
    bg: "#0A0A0A",
    bgAlt: "#111111",
    text: "#F4E8D8",
    textMuted: "#7A8B6E",
    accent: "#C14F3A",
    accentAlt: "#E0A458",
    surface: "#161616",
    border: "#252525",
  },
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("darkroom");

  const toggleTheme = useCallback(() => {
    // no-op: permanently dark
  }, []);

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