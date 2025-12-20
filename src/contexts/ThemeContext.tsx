import React, { createContext, useContext, useState, useEffect } from "react";

type ThemeMode = "hospitality" | "banjara";

interface ThemeContextType {
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeMode, setThemeModeState] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem("banjaraTheme");
    return (saved as ThemeMode) || "hospitality";
  });

  const setThemeMode = (mode: ThemeMode) => {
    setThemeModeState(mode);
    localStorage.setItem("banjaraTheme", mode);
  };

  useEffect(() => {
    const root = document.documentElement;
    if (themeMode === "banjara") {
      root.classList.add("theme-banjara");
    } else {
      root.classList.remove("theme-banjara");
    }
  }, [themeMode]);

  return (
    <ThemeContext.Provider value={{ themeMode, setThemeMode }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
