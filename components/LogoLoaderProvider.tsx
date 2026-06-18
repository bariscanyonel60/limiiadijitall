"use client";

import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { LogoLoaderContext } from "./logo-loader-context";

export { useNavLogoLoader } from "./logo-loader-context";

const INITIAL_SPLASH_MS = 400;
/** Navigasyon overlay — tıklamadan itibaren en fazla bu kadar görünür */
const NAV_OVERLAY_MS = 1000;

function NavLogoOverlay({ visible }: { visible: boolean }) {
  return (
    <div
      className={`pointer-events-none fixed inset-0 z-120 flex items-center justify-center bg-slate-900/25 backdrop-blur-xl backdrop-saturate-150 transition-opacity duration-200 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      aria-hidden={!visible}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/renkliseffaf.png"
        alt=""
        aria-hidden
        decoding="async"
        className="max-h-[42vh] w-auto max-w-[min(88vw,720px)] object-contain drop-shadow-[0_18px_48px_rgba(15,23,42,0.28)] sm:max-h-[46vh] sm:max-w-[min(76vw,720px)] md:max-w-[min(64vw,720px)] lg:max-w-[min(52vw,720px)] xl:max-w-[min(46vw,720px)]"
      />
    </div>
  );
}

export function LogoLoaderProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const hideTimerRef = useRef<number | null>(null);
  const hasHandledInitialLoadRef = useRef(false);
  const previousPathnameRef = useRef(pathname);
  const overlayStartedAtRef = useRef<number | null>(null);
  const pathnameRef = useRef(pathname);

  pathnameRef.current = pathname;

  const clearHideTimer = useCallback(() => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  }, []);

  const scheduleHide = useCallback(
    (delay = INITIAL_SPLASH_MS) => {
      clearHideTimer();
      hideTimerRef.current = window.setTimeout(() => {
        setIsVisible(false);
        hideTimerRef.current = null;
        overlayStartedAtRef.current = null;
      }, delay);
    },
    [clearHideTimer],
  );

  const scheduleHideForOverlay = useCallback(() => {
    const startedAt = overlayStartedAtRef.current;
    if (!startedAt) return;

    const remaining = Math.max(0, NAV_OVERLAY_MS - (Date.now() - startedAt));
    scheduleHide(remaining > 0 ? remaining : 120);
  }, [scheduleHide]);

  const showNavTransition = useCallback(() => {
    overlayStartedAtRef.current = Date.now();
    setIsVisible(true);
    scheduleHide(NAV_OVERLAY_MS);
  }, [scheduleHide]);

  const scheduleHideRef = useRef(scheduleHide);
  const scheduleHideForOverlayRef = useRef(scheduleHideForOverlay);
  const clearHideTimerRef = useRef(clearHideTimer);

  scheduleHideRef.current = scheduleHide;
  scheduleHideForOverlayRef.current = scheduleHideForOverlay;
  clearHideTimerRef.current = clearHideTimer;

  const contextValue = useMemo(
    () => ({ showNavTransition }),
    [showNavTransition],
  );

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient || hasHandledInitialLoadRef.current) return;

    hasHandledInitialLoadRef.current = true;
    setIsVisible(true);

    const hideWhenReady = () => scheduleHideRef.current(INITIAL_SPLASH_MS);

    if (document.readyState === "complete") {
      hideWhenReady();
    } else {
      window.addEventListener("load", hideWhenReady, { once: true });
      return () => window.removeEventListener("load", hideWhenReady);
    }
  }, [isClient]);

  useEffect(() => {
    if (!isClient) return;

    const currentPathname = pathnameRef.current;
    if (previousPathnameRef.current === currentPathname) return;

    previousPathnameRef.current = currentPathname;
    if (!hasHandledInitialLoadRef.current) return;

    const startedAt = overlayStartedAtRef.current;
    if (!startedAt) return;

    if (Date.now() - startedAt >= NAV_OVERLAY_MS) {
      setIsVisible(false);
      clearHideTimerRef.current();
      overlayStartedAtRef.current = null;
      return;
    }

    setIsVisible(true);
    scheduleHideForOverlayRef.current();
  }, [isClient, pathname]);

  useEffect(() => () => clearHideTimerRef.current(), []);

  const overlay =
    isClient && typeof document !== "undefined"
      ? createPortal(<NavLogoOverlay visible={isVisible} />, document.body)
      : null;

  return (
    <LogoLoaderContext.Provider value={contextValue}>
      {children}
      {overlay}
    </LogoLoaderContext.Provider>
  );
}
