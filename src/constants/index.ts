/**
 * Application-wide constants
 * Centralized location for magic numbers and configuration
 */

// Default configuration values
export const DEFAULT_MAX_NUMBER = 100;
export const DEFAULT_COUNTDOWN_SECONDS = 5;

// Storage keys
export const STORAGE_KEY_DRAWN_NUMBERS = "drawnNumbers";

// Animation durations (in milliseconds)
export const PETAL_FALL_DURATION = 8000;
export const DRAW_ANIMATION_DURATION = 1000;

// Z-index layers
export const Z_INDEX = {
  BACKGROUND: 0,
  SCENE: 5,
  CONTENT: 10,
  RESET_BUTTON: 20,
  MODAL: 30,
} as const;
