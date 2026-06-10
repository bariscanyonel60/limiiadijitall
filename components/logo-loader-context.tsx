"use client";

import { createContext, useContext } from "react";

export type LogoLoaderContextValue = {
  showNavTransition: () => void;
};

export const LogoLoaderContext = createContext<LogoLoaderContextValue | null>(null);

export function useNavLogoLoader() {
  const context = useContext(LogoLoaderContext);
  if (!context) {
    throw new Error("useNavLogoLoader must be used within LogoLoaderProvider");
  }
  return context;
}
