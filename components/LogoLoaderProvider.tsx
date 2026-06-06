"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

type LogoLoaderContextValue = {
  showNavTransition: () => void;
};

const LogoLoaderContext = createContext<LogoLoaderContextValue | null>(null);

export function useNavLogoLoader() {
  const context = useContext(LogoLoaderContext);
  if (!context) {
    throw new Error("useNavLogoLoader must be used within LogoLoaderProvider");
  }
  return context;
}

export function LogoLoaderProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const [isVisible, setIsVisible] = useState(true);
  const firstPaintDoneRef = useRef(false);
  const timeoutRef = useRef<number | null>(null);

  const hideLoader = useCallback(() => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    setIsVisible(false);
  }, []);

  const showNavTransition = useCallback(() => {
    setIsVisible(true);
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => {
      setIsVisible(false);
    }, 1400);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const hideWhenReady = () => {
      window.setTimeout(() => {
        hideLoader();
        firstPaintDoneRef.current = true;
      }, 450);
    };

    if (document.readyState === "complete") {
      hideWhenReady();
    } else {
      window.addEventListener("load", hideWhenReady, { once: true });
    }

    return () => {
      window.removeEventListener("load", hideWhenReady);
    };
  }, [hideLoader, mounted]);

  useEffect(() => {
    if (!mounted || !firstPaintDoneRef.current) return;
    window.setTimeout(hideLoader, 450);
  }, [pathname, hideLoader, mounted]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <LogoLoaderContext.Provider value={{ showNavTransition }}>
      {children}
      {mounted ? (
        <div
          className={`pointer-events-none fixed inset-0 z-120 flex items-center justify-center bg-slate-900/25 backdrop-blur-xl backdrop-saturate-150 transition-opacity duration-300 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={!isVisible}
        >
          <Image
            src="/renkliseffaf.png"
            alt="Limia Dijital"
            width={720}
            height={208}
            priority
            className={`h-auto w-[88vw] max-h-[42vh] max-w-none object-contain drop-shadow-[0_18px_48px_rgba(15,23,42,0.28)] transition-all duration-500 sm:w-[76vw] sm:max-h-[46vh] md:w-[64vw] md:max-h-[50vh] lg:w-[52vw] xl:w-[46vw] ${
              isVisible ? "scale-100 opacity-100" : "scale-[0.94] opacity-0"
            }`}
          />
        </div>
      ) : null}
    </LogoLoaderContext.Provider>
  );
}
