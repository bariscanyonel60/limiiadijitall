"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

function isActionElement(target: EventTarget | null) {
  if (!(target instanceof Element)) return false;
  return Boolean(
    target.closest(
      'button, [role="button"], a, input[type="submit"], input[type="button"]',
    ),
  );
}

export function GlobalLogoLoader() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(true);
  const firstPaintDoneRef = useRef(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const hideWhenReady = () => {
      window.setTimeout(() => {
        setIsVisible(false);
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
  }, []);

  useEffect(() => {
    if (!firstPaintDoneRef.current) return;

    window.setTimeout(() => {
      setIsVisible(false);
    }, 450);
  }, [pathname]);

  useEffect(() => {
    const showLoader = () => {
      setIsVisible(true);
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(() => {
        setIsVisible(false);
      }, 1400);
    };

    const onClick = (event: MouseEvent) => {
      if (isActionElement(event.target)) {
        showLoader();
      }
    };

    const onPopState = () => {
      showLoader();
    };

    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPopState);

    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPopState);
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-120 flex items-center justify-center bg-[#050505] transition-all duration-300 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
      aria-hidden={!isVisible}
    >
      <div
        className={`transition-all duration-500 ${
          isVisible ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
      >
        <Image
          src="/renkliseffaf.png"
          alt="Limia Dijital"
          width={260}
          height={260}
          priority
          className="h-auto w-[180px] md:w-[240px]"
        />
      </div>
    </div>
  );
}
