"use client";

import { useState } from "react";
import { useTheme, THEMES } from "@/context/ThemeContext";

export default function ThemeSwitcher() {
  const { theme, switchTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const themeNames = Object.keys(THEMES);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative px-3 py-2 rounded-lg transition-all duration-300"
        style={{
          backgroundColor: "var(--color-accent)",
          color: "var(--color-primary)",
        }}
      >
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="5" opacity="0.7" />
            <path d="M12 1v6m0 6v6M4.22 4.22l4.24 4.24m3.08 3.08l4.24 4.24M1 12h6m6 0h6m-16.78 7.78l4.24-4.24m3.08-3.08l4.24-4.24" />
          </svg>
          <span className="text-xs font-medium uppercase tracking-wider hidden sm:inline">
            {theme.charAt(0).toUpperCase() + theme.slice(1)}
          </span>
        </div>
      </button>

      {isOpen && (
        <div
          className="absolute right-0 mt-2 rounded-lg shadow-2xl z-50 border"
          style={{
            backgroundColor: "var(--color-primary)",
            borderColor: "var(--color-border)",
          }}
        >
          <div className="p-2 grid grid-cols-2 gap-1 min-w-max">
            {themeNames.map((themeName) => (
              <button
                key={themeName}
                onClick={() => {
                  switchTheme(themeName);
                  setIsOpen(false);
                }}
                className={`px-4 py-2 rounded-md text-xs font-medium uppercase tracking-wider transition-all duration-200 ${
                  theme === themeName ? "ring-2" : ""
                }`}
                style={{
                  backgroundColor:
                    theme === themeName ? "var(--color-accent)" : "transparent",
                  color:
                    theme === themeName
                      ? "var(--color-primary)"
                      : "var(--color-textPrimary)",
                  borderColor: "var(--color-accent)",
                  ringColor: "var(--color-accent)",
                }}
              >
                {THEMES[themeName].name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
