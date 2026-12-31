"use client";

import { useEffect, useState } from "react";

export interface DeviceCapability {
  /** True after client mount */
  mounted: boolean;
  /** True on phones, iPads/tablets (< 1024px), touchscreens, reduced-motion, or low-end hardware */
  isLite: boolean;
  /** True only on full desktop (>= 1024px, fine mouse pointer, capable CPU/RAM) */
  isFullDesktop: boolean;
  /** True on screens narrower than 1024px (phones + iPad portrait/split-screen) */
  isCompactViewport: boolean;
}

const DEFAULT_STATE: DeviceCapability = {
  mounted: false,
  isLite: true,
  isFullDesktop: false,
  isCompactViewport: false,
};

/**
 * Unified adaptive performance detector so low-end PCs, iPhones, and iPads
 * stay locked at 60fps with zero WebGL OOM reloads, while capable desktop PCs
 * enjoy full WebGL shaders and 3D interactions.
 */
export function useLiteMode(): DeviceCapability {
  const [state, setState] = useState<DeviceCapability>(DEFAULT_STATE);

  useEffect(() => {
    const compute = () => {
      const width = window.innerWidth;
      const isCompactViewport = width < 1024;
      const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const cores = typeof navigator.hardwareConcurrency === "number" ? navigator.hardwareConcurrency : 8;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const mem = typeof (navigator as any).deviceMemory === "number" ? (navigator as any).deviceMemory : 8;
      const isLowEndHardware = cores <= 4 || mem <= 4;

      const isFullDesktop = !isCompactViewport && hasFinePointer && !prefersReduced && !isLowEndHardware;
      const isLite = !isFullDesktop;

      setState({
        mounted: true,
        isLite,
        isFullDesktop,
        isCompactViewport,
      });
    };

    compute();
    window.addEventListener("resize", compute, { passive: true });
    return () => window.removeEventListener("resize", compute);
  }, []);

  return state;
}
