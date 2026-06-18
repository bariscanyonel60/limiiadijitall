"use client";

import { createContext, useContext } from "react";

export type LogoLoaderContextValue = {
  showNavTransition: () => void;
};

export const LogoLoaderContext = createContext<LogoLoaderContextValue | null>(null);

const noopNavTransition = () => {};

export function useNavLogoLoader() {
  const context = useContext(LogoLoaderContext);
  return context ?? { showNavTransition: noopNavTransition };
}
