import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const STORAGE_KEY = "nexora-theme";

export const ACCENTS = [
  { name: "Indigo", value: "#4f6df5" },
  { name: "Violet", value: "#7c5cff" },
  { name: "Emerald", value: "#14b8a6" },
  { name: "Sky", value: "#38bdf8" },
  { name: "Amber", value: "#f59e0b" },
  { name: "Rose", value: "#fb7185" },
];

const defaultSettings = {
  mode: "light",
  primary: "#4f6df5",
  sidebarCollapsed: false,
  sidebarPosition: "left",
  width: "fluid",
  fontSize: "medium",
};

const ThemeContext = createContext(null);

const LEGACY_ACCENTS = {
  "#367efd": "#4f6df5",
  "#8b5cf6": "#7c5cff",
  "#20beb8": "#14b8a6",
  "#3d9df6": "#38bdf8",
  "#e79b21": "#f59e0b",
  "#e85d5a": "#fb7185",
};

function readSettings() {
  if (typeof window === "undefined") return defaultSettings;
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (!stored) return defaultSettings;
    return {
      ...defaultSettings,
      ...stored,
      primary: LEGACY_ACCENTS[stored.primary] || stored.primary || defaultSettings.primary,
    };
  } catch {
    return defaultSettings;
  }
}

function getSystemTheme() {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function ThemeProvider({ children }) {
  const [settings, setSettings] = useState(readSettings);
  const [systemTheme, setSystemTheme] = useState(getSystemTheme);
  const [customizerOpen, setCustomizerOpen] = useState(false);

  const resolvedTheme = settings.mode === "system" ? systemTheme : settings.mode;

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (event) => setSystemTheme(event.matches ? "dark" : "light");
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = resolvedTheme;
    root.dataset.fontSize = settings.fontSize;
    root.style.setProperty("--primary", settings.primary);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  }, [settings, resolvedTheme]);

  const updateSettings = useCallback((partial) => {
    setSettings((current) => ({ ...current, ...partial }));
  }, []);

  const resetTheme = useCallback(() => {
    setSettings(defaultSettings);
  }, []);

  const toggleTheme = useCallback(() => {
    setSettings((current) => ({
      ...current,
      mode: resolvedTheme === "dark" ? "light" : "dark",
    }));
  }, [resolvedTheme]);

  const value = useMemo(
    () => ({
      settings,
      resolvedTheme,
      updateSettings,
      resetTheme,
      toggleTheme,
      customizerOpen,
      setCustomizerOpen,
    }),
    [
      settings,
      resolvedTheme,
      updateSettings,
      resetTheme,
      toggleTheme,
      customizerOpen,
    ],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
