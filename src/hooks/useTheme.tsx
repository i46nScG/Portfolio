import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

export type ThemeName = "light" | "dark" | "terminal" | "midnight";

export const themeList: { id: ThemeName; label: string; swatch: string }[] = [
    { id: "light", label: "Light", swatch: "#fafafa" },
    { id: "dark", label: "Dark", swatch: "#09090b" },
    { id: "terminal", label: "Terminal", swatch: "#4ade80" },
    { id: "midnight", label: "Midnight", swatch: "#818cf8" },
];

interface ThemeContextValue {
    theme: ThemeName;
    dark: boolean;
    setTheme: (next: ThemeName) => ThemeName;
    toggle: () => ThemeName;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function detectInitialTheme(): ThemeName {
    const cls = document.documentElement.classList;
    if (cls.contains("theme-terminal")) return "terminal";
    if (cls.contains("theme-midnight")) return "midnight";
    if (cls.contains("dark")) return "dark";
    return "light";
}

function applyThemeClass(next: ThemeName) {
    const cls = document.documentElement.classList;
    cls.remove("dark", "theme-terminal", "theme-midnight");
    if (next === "dark") cls.add("dark");
    if (next === "terminal") cls.add("dark", "theme-terminal");
    if (next === "midnight") cls.add("dark", "theme-midnight");
    try {
        localStorage.setItem("theme", next);
    } catch {}
}

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setThemeState] = useState<ThemeName>(detectInitialTheme);

    const setTheme = useCallback((next: ThemeName) => {
        applyThemeClass(next);
        setThemeState(next);
        return next;
    }, []);

    const toggle = useCallback(() => {
        const idx = themeList.findIndex((t) => t.id === theme);
        const next = themeList[(idx + 1) % themeList.length].id;
        return setTheme(next);
    }, [theme, setTheme]);

    const value = useMemo(
        () => ({ theme, dark: theme !== "light", setTheme, toggle }),
        [theme, setTheme, toggle],
    );
    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
    const ctx = useContext(ThemeContext);
    if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
    return ctx;
}
