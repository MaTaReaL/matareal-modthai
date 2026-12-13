"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const SESSION_STORAGE_KEY = "mt_analytics_sid";

export function getOrCreateAnalyticsSessionId(): string {
  if (typeof window === "undefined") return "";
  try {
    const existing = sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (existing && /^[a-zA-Z0-9_-]{8,48}$/.test(existing)) return existing;
    const generated =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID().replace(/-/g, "").slice(0, 24)
        : `s_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
    sessionStorage.setItem(SESSION_STORAGE_KEY, generated);
    return generated;
  } catch {
    return `s_${Date.now().toString(36)}`;
  }
}

export function SiteAnalyticsTracker() {
  const pathname = usePathname();
  const visibleSinceRef = useRef<number>(0);
  const currentPathRef = useRef<string>(pathname || "/");
  const sessionIdRef = useRef<string>("");
  const browserHintRef = useRef<string | undefined>(undefined);

  useEffect(() => {
    sessionIdRef.current = getOrCreateAnalyticsSessionId();
    const nav = navigator as Navigator & {
      brave?: { isBrave?: () => Promise<boolean> };
    };
    if (nav.brave && typeof nav.brave.isBrave === "function") {
      nav.brave
        .isBrave()
        .then((isBrave) => {
          if (isBrave) browserHintRef.current = "Brave";
        })
        .catch(() => {});
    }
  }, []);

  const sendEvent = (
    eventType: "pageview" | "heartbeat" | "leave",
    pathToSend: string,
    deltaSec: number,
    useBeacon = false
  ) => {
    const sid = sessionIdRef.current || getOrCreateAnalyticsSessionId();
    if (!sid || pathToSend.startsWith("/admin")) return;

    const payload = JSON.stringify({
      eventType,
      sessionId: sid,
      pathname: pathToSend,
      referrer: typeof document !== "undefined" ? document.referrer || "" : "",
      deltaSec: Math.max(0, Math.round(deltaSec)),
      browserHint: browserHintRef.current,
    });

    if (useBeacon && typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      try {
        const blob = new Blob([payload], { type: "application/json" });
        navigator.sendBeacon("/api/analytics/collect", blob);
        return;
      } catch {
        // fallback to fetch keepalive
      }
    }

    fetch("/api/analytics/collect", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: useBeacon,
    }).catch(() => {});
  };

  // Track route changes (pageview + flush previous route's dwell time)
  useEffect(() => {
    const now = Date.now();
    const prevPath = currentPathRef.current;

    if (visibleSinceRef.current > 0 && prevPath && prevPath !== pathname) {
      const elapsedSec = (now - visibleSinceRef.current) / 1000;
      if (elapsedSec >= 1) {
        sendEvent("heartbeat", prevPath, elapsedSec, false);
      }
    }

    currentPathRef.current = pathname || "/";
    visibleSinceRef.current = document.hidden ? 0 : now;

    if (pathname && !pathname.startsWith("/admin")) {
      sendEvent("pageview", pathname, 0, false);
    }
  }, [pathname]);

  // Periodic visible heartbeat + visibilitychange / pagehide flush
  useEffect(() => {
    if (!document.hidden && visibleSinceRef.current === 0) {
      visibleSinceRef.current = Date.now();
    }

    const flushVisibleDelta = (eventType: "heartbeat" | "leave", useBeacon: boolean) => {
      if (visibleSinceRef.current <= 0) return;
      const now = Date.now();
      const elapsedSec = (now - visibleSinceRef.current) / 1000;
      visibleSinceRef.current = document.hidden ? 0 : now;
      if (elapsedSec >= 2) {
        sendEvent(eventType, currentPathRef.current, elapsedSec, useBeacon);
      }
    };

    // Real-time 25s visible-only heartbeat so Admin Live Online Now reflects visitors immediately
    const interval = window.setInterval(() => {
      if (!document.hidden) {
        flushVisibleDelta("heartbeat", false);
      }
    }, 25_000);

    const onVisibilityChange = () => {
      if (document.hidden) {
        flushVisibleDelta("leave", true);
        visibleSinceRef.current = 0;
      } else {
        visibleSinceRef.current = Date.now();
        // Immediately mark back online when returning to our tab
        sendEvent("heartbeat", currentPathRef.current, 0, false);
      }
    };

    const onPageHide = () => {
      flushVisibleDelta("leave", true);
      visibleSinceRef.current = 0;
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("pagehide", onPageHide);

    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pagehide", onPageHide);
    };
  }, []);

  return null;
}
