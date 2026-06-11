/* eslint-disable react/prop-types */
"use client";

import { createContext, useContext, useMemo, useState, useEffect } from "react";

const ThemeContext = createContext();

export const THEMES = {
  light: {
    name: "Light",
    primary: "#F6EEE6",
    secondary: "#342A24",
    accent: "#D8A8B0",
    accentLight: "#F4E3E4",
    accentDark: "#B88A92",
    textPrimary: "#342A24",
    textSecondary: "#8D7B72",
    border: "#E7D9CE",
    bg: "#F6EEE6",
    bgAlt: "#FAF6F0",
  },
  dark: {
    name: "Dark",
    primary: "#1A1614",
    secondary: "#F6EEE6",
    accent: "#D8A8B0",
    accentLight: "#F4E3E4",
    accentDark: "#B88A92",
    textPrimary: "#F6EEE6",
    textSecondary: "#C4B5A0",
    border: "#3D3530",
    bg: "#1A1614",
    bgAlt: "#0F0D0B",
  },
  beige: {
    name: "Beige",
    primary: "#E8DCC8",
    secondary: "#5A4A3A",
    accent: "#A67C52",
    accentLight: "#C9A877",
    accentDark: "#8B5E3C",
    textPrimary: "#5A4A3A",
    textSecondary: "#9A8A7A",
    border: "#D4C4B0",
    bg: "#E8DCC8",
    bgAlt: "#F2E6D8",
  },
  grey: {
    name: "Grey",
    primary: "#E5E5E5",
    secondary: "#3A3A3A",
    accent: "#9C7C9C",
    accentLight: "#C4A8C4",
    accentDark: "#7A5C7A",
    textPrimary: "#2A2A2A",
    textSecondary: "#777777",
    border: "#CCCCCC",
    bg: "#E5E5E5",
    bgAlt: "#F0F0F0",
  },
  rose: {
    name: "Rose",
    primary: "#F8EBE7",
    secondary: "#6B3A3A",
    accent: "#E89B9B",
    accentLight: "#F4BFBF",
    accentDark: "#D47878",
    textPrimary: "#5A2A2A",
    textSecondary: "#A66868",
    border: "#E8CACA",
    bg: "#F8EBE7",
    bgAlt: "#FCF5F3",
  },
  midnight: {
    name: "Midnight",
    primary: "#0D0B0A",
    secondary: "#E8E8E8",
    accent: "#6B8DD6",
    accentLight: "#8BA8E8",
    accentDark: "#4A6CB8",
    textPrimary: "#F5F5F5",
    textSecondary: "#B0B0B0",
    border: "#2A2A2A",
    bg: "#0D0B0A",
    bgAlt: "#1A1918",
  },
};

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("dark");
  const [mounted, setMounted] = useState(false);

  const setThemeAttribute = (themeName) => {
    const htmlElement = document.documentElement;
    const bodyElement = document.body;
    htmlElement.setAttribute("toggle-theme", themeName);
    bodyElement.setAttribute("toggle-theme", themeName);
  };

  const applyTheme = (themeName) => {
    const themeColors = THEMES[themeName];
    const root = document.documentElement;

    Object.entries(themeColors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value);
    });

    root.style.setProperty("--theme-name", themeName);
    setThemeAttribute(themeName);

    const event = new Event("themeChange");
    globalThis.dispatchEvent(event);
  };

  const getSystemTheme = () =>
    globalThis.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";

  useEffect(() => {
    const savedTheme = localStorage.getItem("glamstore-theme");
    const initialTheme = savedTheme ?? getSystemTheme();

    setTheme(initialTheme);
    applyTheme(initialTheme);
    setMounted(true);

    const handleStorage = (event) => {
      if (event.key === "glamstore-theme" && event.newValue) {
        setTheme(event.newValue);
        applyTheme(event.newValue);
      }
    };

    globalThis.addEventListener("storage", handleStorage);
    return () => globalThis.removeEventListener("storage", handleStorage);
  }, []);

  const switchTheme = (newTheme) => {
    setTheme(newTheme);
    localStorage.setItem("glamstore-theme", newTheme);
    applyTheme(newTheme);
  };

  // ✅ Always wrap in Provider so useTheme() works on first render too.
  // `mounted` only controls whether CSS vars have been applied yet.
  const contextValue = useMemo(
    () => ({
      theme,
      switchTheme,
      themes: Object.keys(THEMES),
      THEMES,
      mounted,
    }),
    [theme, mounted],
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}

export function useMounted() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useMounted must be used within ThemeProvider");
  }
  return context.mounted;
}
