/**
 * useOnboarding.ts
 * Custom React hook for managing the Driver.js tour lifecycle.
 * Handles auto-start on first visit, localStorage persistence, and manual restart.
 */

"use client";

import { useCallback, useEffect, useRef } from "react";
import { driver, Driver } from "driver.js";
import { tourSteps, driverConfig } from "@/lib/tourConfig";

const TOUR_COMPLETED_KEY = "homesync_tour_completed";

interface UseOnboardingReturn {
  startTour: () => void;
  restartTour: () => void;
}

export function useOnboarding(): UseOnboardingReturn {
  const driverRef = useRef<Driver | null>(null);

  /** Initialize (or re-initialize) Driver.js with steps and config */
  const initDriver = useCallback((): Driver => {
    // Destroy previous instance if it exists
    if (driverRef.current) {
      driverRef.current.destroy();
    }

    const driverInstance = driver({
      ...driverConfig,
      steps: tourSteps,
      onDestroyed: () => {
        // Mark tour as completed in localStorage when closed/finished
        localStorage.setItem(TOUR_COMPLETED_KEY, "true");
      },
    });

    driverRef.current = driverInstance;
    return driverInstance;
  }, []);

  /** Start the tour from the beginning */
  const startTour = useCallback(() => {
    const driverInstance = initDriver();
    // Small delay to ensure DOM is fully rendered
    setTimeout(() => {
      driverInstance.drive();
    }, 400);
  }, [initDriver]);

  /** Restart the tour and clear localStorage completion flag */
  const restartTour = useCallback(() => {
    localStorage.removeItem(TOUR_COMPLETED_KEY);
    startTour();
  }, [startTour]);

  /** Auto-start on first visit (no localStorage entry) */
  useEffect(() => {
    const hasCompletedTour = localStorage.getItem(TOUR_COMPLETED_KEY);
    if (!hasCompletedTour) {
      // Delay to ensure layout is mounted
      const timer = setTimeout(() => {
        startTour();
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [startTour]);

  /** Cleanup on unmount */
  useEffect(() => {
    return () => {
      if (driverRef.current) {
        driverRef.current.destroy();
      }
    };
  }, []);

  return { startTour, restartTour };
}
