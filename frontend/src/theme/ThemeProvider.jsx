import React, { useEffect, useState, useCallback, useMemo } from "react";
import {
  ThemeContext,
  THEME_STORAGE_KEY,
  THEME_CHANGE_EVENT,
  getSystemPrefersDark,
} from "./ThemeContext";

export const ThemeProvider = ({
  children,
  defaultTheme = "light",
  storageKey = THEME_STORAGE_KEY,
  userTheme,
  onThemeChange,
  forcedTheme,
}) => {
  const getResolvedInitialTheme = () => {
    if (forcedTheme) return forcedTheme;
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(storageKey);
      if (stored === "light" || stored === "dark" || stored === "system") {
        return stored;
      }
    }
    if (userTheme === "light" || userTheme === "dark" || userTheme === "system") {
      return userTheme;
    }
    return defaultTheme;
  };

  const [theme, setThemeState] = useState(getResolvedInitialTheme);
  const [systemPrefersDark, setSystemPrefersDark] = useState(getSystemPrefersDark);

  // Calculate if dark mode is active
  const isDarkMode = useMemo(() => {
    const effectiveTheme = forcedTheme || theme;
    if (effectiveTheme === "dark") return true;
    if (effectiveTheme === "system") return systemPrefersDark;
    return false;
  }, [forcedTheme, theme, systemPrefersDark]);

  // Sync if external userTheme changes (e.g., auth loaded from API)
  const [prevUserTheme, setPrevUserTheme] = useState(userTheme);
  if (userTheme && userTheme !== prevUserTheme) {
    setPrevUserTheme(userTheme);
    const stored =
      typeof window !== "undefined" ? localStorage.getItem(storageKey) : null;
    if (!stored || stored === userTheme) {
      setThemeState(userTheme);
    }
  }

  // Sync if forcedTheme changes
  useEffect(() => {
    if (forcedTheme) {
      setThemeState(forcedTheme);
    }
  }, [forcedTheme]);

  // Apply theme class to DOM root element
  useEffect(() => {
    if (typeof window === "undefined") return;
    const root = document.documentElement;

    if (isDarkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDarkMode]);

  // Listen for system theme preference changes
  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleMediaChange = (e) => {
      setSystemPrefersDark(e.matches);
    };

    setSystemPrefersDark(mediaQuery.matches);
    mediaQuery.addEventListener("change", handleMediaChange);
    return () => mediaQuery.removeEventListener("change", handleMediaChange);
  }, []);

  // Listen for cross-window / tab changes and in-tab custom theme events
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleStorage = (e) => {
      if (
        e.key === storageKey &&
        (e.newValue === "light" || e.newValue === "dark" || e.newValue === "system")
      ) {
        setThemeState(e.newValue);
      }
    };

    const handleCustomChange = (e) => {
      const customEvent = e;
      const newTheme = customEvent.detail;
      if (
        newTheme &&
        (newTheme === "light" || newTheme === "dark" || newTheme === "system")
      ) {
        setThemeState(newTheme);
      }
    };

    window.addEventListener("storage", handleStorage);
    window.addEventListener(THEME_CHANGE_EVENT, handleCustomChange);
    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener(THEME_CHANGE_EVENT, handleCustomChange);
    };
  }, [storageKey]);

  // Public theme setter
  const setTheme = useCallback(
    (newTheme) => {
      if (forcedTheme) return; // Prevent changing if locked

      setThemeState(newTheme);

      try {
        localStorage.setItem(storageKey, newTheme);
      } catch {
        // ignore storage errors
      }

      // Notify other instances, tabs, and micro-frontends
      if (typeof window !== "undefined") {
        window.dispatchEvent(
          new CustomEvent(THEME_CHANGE_EVENT, { detail: newTheme })
        );
        window.dispatchEvent(
          new StorageEvent("storage", {
            key: storageKey,
            newValue: newTheme,
          })
        );
      }

      onThemeChange?.(newTheme);
    },
    [forcedTheme, storageKey, onThemeChange]
  );

  // Toggle between light and dark
  const toggleTheme = useCallback(() => {
    setTheme(isDarkMode ? "light" : "dark");
  }, [isDarkMode, setTheme]);

  const contextValue = useMemo(
    () => ({
      theme: forcedTheme || theme,
      setTheme,
      isDarkMode,
      toggleTheme,
      systemPrefersDark,
    }),
    [forcedTheme, theme, setTheme, isDarkMode, toggleTheme, systemPrefersDark]
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;
