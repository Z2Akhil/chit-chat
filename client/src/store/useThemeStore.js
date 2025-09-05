import { create } from "zustand";

export const useThemeStore = create((set) => ({
  theme: localStorage.getItem("BolBhai-theme") || "coffee",
  setTheme: (theme) => {
    localStorage.setItem("BolBhai-theme", theme);
    set({ theme });
  },
}));

