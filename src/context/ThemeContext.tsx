import type { ThemeContextType } from "../types/ThemeType";
import { createContext } from "react";

export const themeContext = createContext<ThemeContextType | undefined>(
  undefined
);
