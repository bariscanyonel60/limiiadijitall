"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { LogoLoaderContext } from "./logo-loader-context";

export { useNavLogoLoader } from "./logo-loader-context";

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

  const contextValue = useMemo(
    () => ({ showNavTransition }),
    [showNavTransition],
  );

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
    const timer = window.setTimeout(hideLoader, 450);
    return () => window.clearTimeout(timer);
  }, [pathname, hideLoader, mounted]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  const showOverlay = mounted && isVisible;

  return (
    <LogoLoaderContext.Provider value={contextValue}>
      {children}
      <div
        className={`pointer-events-none fixed inset-0 z-120 flex items-center justify-center bg-slate-900/25 backdrop-blur-xl backdrop-saturate-150 transition-opacity duration-300 ${
          showOverlay ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden={!showOverlay}
      >
        <Image
          src="/renkliseffaf.png"
          alt="Limia Dijital"
          width={720}
          height={208}
          priority
          loading="eager"
          style={{ height: "auto" }}
          className={`h-auto w-[88vw] max-h-[42vh] max-w-none object-contain drop-shadow-[0_18px_48px_rgba(15,23,42,0.28)] transition-all duration-500 sm:w-[76vw] sm:max-h-[46vh] md:w-[64vw] md:max-h-[50vh] lg:w-[52vw] xl:w-[46vw] ${
            showOverlay ? "scale-100 opacity-100" : "scale-[0.94] opacity-0"
          }`}
        />
      </div>
    </LogoLoaderContext.Provider>
  );
}
