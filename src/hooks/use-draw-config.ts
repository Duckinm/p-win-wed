import { useMemo } from "react";
import { DEFAULT_COUNTDOWN_SECONDS, DEFAULT_MAX_NUMBER } from "../constants";
import type { DrawConfig } from "../types";

/**
 * Custom hook for managing application configuration
 *
 * Features:
 * - Centralizes environment variable access
 * - Provides type-safe configuration
 * - Memoizes configuration for performance
 *
 * @returns DrawConfig - Application configuration object
 */
export function useDrawConfig(): DrawConfig {
  return useMemo(
    () => ({
      maxNumber:
        Number(import.meta.env.VITE_MAX_DRAW_NUMBER) || DEFAULT_MAX_NUMBER,
      countdownSeconds:
        Number(import.meta.env.VITE_COUNTDOWN_SECONDS) ||
        DEFAULT_COUNTDOWN_SECONDS,
    }),
    []
  );
}
