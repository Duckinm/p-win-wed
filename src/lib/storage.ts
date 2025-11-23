import { STORAGE_KEY_DRAWN_NUMBERS } from "../constants";

/**
 * Storage utility functions for managing drawn numbers
 * Provides type-safe localStorage operations with error handling
 */

/**
 * Retrieves drawn numbers from localStorage
 * @returns Array of previously drawn numbers
 */
export function getDrawnNumbers(): number[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY_DRAWN_NUMBERS);
    if (!stored) return [];
    return JSON.parse(stored);
  } catch {
    return [];
  }
}

/**
 * Adds a new drawn number to localStorage
 * Prevents duplicates automatically
 * @param num - The number to add
 */
export function addDrawnNumber(num: number): void {
  try {
    const current = getDrawnNumbers();
    if (!current.includes(num)) {
      current.push(num);
      localStorage.setItem(STORAGE_KEY_DRAWN_NUMBERS, JSON.stringify(current));
    }
  } catch (error) {
    console.error("Error adding drawn number:", error);
  }
}

/**
 * Clears all drawn numbers from localStorage
 */
export function clearDrawnNumbers(): void {
  try {
    localStorage.removeItem(STORAGE_KEY_DRAWN_NUMBERS);
  } catch (error) {
    console.error("Error clearing drawn numbers:", error);
  }
}
