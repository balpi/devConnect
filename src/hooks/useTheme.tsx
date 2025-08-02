import { useContext } from "react";
import type { ThemeContextType } from "../types/ThemeType";
import { themeContext } from "../context/ThemeContext";

export const useTheme = (): ThemeContextType => {
  const context = useContext(themeContext);

  if (!context) {
    throw new Error("useTheme must be used");
  }
  return context;
};
