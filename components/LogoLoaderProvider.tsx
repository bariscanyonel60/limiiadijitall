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

/** Logo en az bu kadar görünür (marka flaşı) */
const MIN_INITIAL_SPLASH_MS = 160;
/** İlk açılışta logo en fazla bu kadar bekler — tüm sayfa yüklenmesini beklemez */
const MAX_INITIAL_SPLASH_MS = 420;
/** Gizlenme animasyonu */
const HIDE_TRANSITION_MS = 180;
/** Navigasyon overlay — tıklamadan itibaren en fazla bu kadar görünür */
const NAV_OVERLAY_MS = 650;
const PORTAL_ROOT_ID = "limia-logo-loader-root";
const SPLASH_SEEN_KEY = "limia-initial-splash-seen";

function NavLogoOverlay({ visible }: { visible: boolean }) {
  return (
    <div
      className={`pointer-events-none fixed inset-0 z-120 flex items-center justify-center bg-slate-900/20 backdrop-blur-md backdrop-saturate-150 transition-opacity duration-150 ${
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
        fetchPriority="high"
        className="max-h-[42vh] w-auto max-w-[min(88vw,720px)] object-contain drop-shadow-[0_18px_48px_rgba(15,23,42,0.28)] sm:max-h-[46vh] sm:max-w-[min(76vw,720px)] md:max-w-[min(64vw,720px)] lg:max-w-[min(52vw,720px)] xl:max-w-[min(46vw,720px)]"
      />
    </div>
  );
}

export function LogoLoaderProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);
  const [portalRoot, setPortalRoot] = useState<HTMLElement | null>(null);
  const hideTimerRef = useRef<number | null>(null);
  const maxSplashTimerRef = useRef<number | null>(null);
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

  const clearMaxSplashTimer = useCallback(() => {
    if (maxSplashTimerRef.current !== null) {
      window.clearTimeout(maxSplashTimerRef.current);
      maxSplashTimerRef.current = null;
    }
  }, []);

  const hideOverlay = useCallback(() => {
    clearHideTimer();
    clearMaxSplashTimer();
    setIsVisible(false);
    overlayStartedAtRef.current = null;
  }, [clearHideTimer, clearMaxSplashTimer]);

  const scheduleHide = useCallback(
    (delay = HIDE_TRANSITION_MS) => {
      clearHideTimer();
      hideTimerRef.current = window.setTimeout(() => {
        hideOverlay();
      }, delay);
    },
    [clearHideTimer, hideOverlay],
  );

  const scheduleHideForOverlay = useCallback(() => {
    const startedAt = overlayStartedAtRef.current;
    if (!startedAt) return;

    const remaining = Math.max(0, NAV_OVERLAY_MS - (Date.now() - startedAt));
    scheduleHide(remaining > 0 ? remaining : 100);
  }, [scheduleHide]);

  const showNavTransition = useCallback(() => {
    overlayStartedAtRef.current = Date.now();
    setIsVisible(true);
    scheduleHide(NAV_OVERLAY_MS);
  }, [scheduleHide]);

  const scheduleHideRef = useRef(scheduleHide);
  const scheduleHideForOverlayRef = useRef(scheduleHideForOverlay);
  const hideOverlayRef = useRef(hideOverlay);
  const clearHideTimerRef = useRef(clearHideTimer);
  const clearMaxSplashTimerRef = useRef(clearMaxSplashTimer);

  scheduleHideRef.current = scheduleHide;
  scheduleHideForOverlayRef.current = scheduleHideForOverlay;
  hideOverlayRef.current = hideOverlay;
  clearHideTimerRef.current = clearHideTimer;
  clearMaxSplashTimerRef.current = clearMaxSplashTimer;

  const contextValue = useMemo(
    () => ({ showNavTransition }),
    [showNavTransition],
  );

  useEffect(() => {
    let root = document.getElementById(PORTAL_ROOT_ID);
    if (!root) {
      root = document.createElement("div");
      root.id = PORTAL_ROOT_ID;
      document.body.appendChild(root);
    }

    setPortalRoot(root);
  }, []);

  useEffect(() => {
    if (!portalRoot || hasHandledInitialLoadRef.current) return;

    hasHandledInitialLoadRef.current = true;

    const hasSeenSplash = sessionStorage.getItem(SPLASH_SEEN_KEY) === "1";
    if (hasSeenSplash) {
      return;
    }

    sessionStorage.setItem(SPLASH_SEEN_KEY, "1");
    const splashStartedAt = Date.now();
    setIsVisible(true);

    const hideInitialSplash = () => {
      const elapsed = Date.now() - splashStartedAt;
      const remaining = Math.max(0, MIN_INITIAL_SPLASH_MS - elapsed);
      scheduleHideRef.current(remaining + HIDE_TRANSITION_MS);
    };

    maxSplashTimerRef.current = window.setTimeout(() => {
      hideOverlayRef.current();
    }, MAX_INITIAL_SPLASH_MS);

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", hideInitialSplash, { once: true });
    } else {
      hideInitialSplash();
    }

    return () => {
      document.removeEventListener("DOMContentLoaded", hideInitialSplash);
      clearMaxSplashTimerRef.current();
      clearHideTimerRef.current();
    };
  }, [portalRoot]);

  useEffect(() => {
    if (!portalRoot) return;

    const currentPathname = pathnameRef.current;
    if (previousPathnameRef.current === currentPathname) return;

    previousPathnameRef.current = currentPathname;
    if (!hasHandledInitialLoadRef.current) return;

    const startedAt = overlayStartedAtRef.current;
    if (!startedAt) return;

    if (Date.now() - startedAt >= NAV_OVERLAY_MS) {
      hideOverlayRef.current();
      return;
    }

    setIsVisible(true);
    scheduleHideForOverlayRef.current();
  }, [portalRoot, pathname]);

  useEffect(
    () => () => {
      clearHideTimerRef.current();
      clearMaxSplashTimerRef.current();
    },
    [],
  );

  const overlay =
    portalRoot && isVisible
      ? createPortal(<NavLogoOverlay visible={isVisible} />, portalRoot)
      : null;

  return (
    <LogoLoaderContext.Provider value={contextValue}>
      {children}
      {overlay}
    </LogoLoaderContext.Provider>
  );
}
