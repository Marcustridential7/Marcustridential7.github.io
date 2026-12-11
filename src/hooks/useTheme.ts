import { useCallback } from "react";

export function useTheme() {
  // Restore a saved choice once on load; otherwise CSS follows the system setting.
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") {
      document.documentElement.setAttribute("data-theme", saved);
    }
  } catch {
    /* storage unavailable: ignore */
  }

  return useCallback(() => {
    const root = document.documentElement;
    const attr = root.getAttribute("data-theme");
    const dark = attr === "dark" || (!attr && matchMedia("(prefers-color-scheme: dark)").matches);
    const next = dark ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* ignore */
    }
  }, []);
}
