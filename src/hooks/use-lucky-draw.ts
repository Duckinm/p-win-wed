import { useCallback, useEffect, useState } from "react";
import { getRandomNumber } from "../lib/draw-logic";
import {
  addDrawnNumber,
  clearDrawnNumbers,
  getDrawnNumbers,
} from "../lib/storage";
import type { DrawActions, DrawConfig, DrawState } from "../types";

/**
 * Custom hook for managing lucky draw state and logic
 * Follows separation of concerns and single responsibility principle
 */
export function useLuckyDraw(config: DrawConfig): DrawState & DrawActions {
  const { maxNumber, countdownSeconds } = config;

  const [currentNumber, setCurrentNumber] = useState<number | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawnNumbers, setDrawnNumbers] = useState<number[]>([]);

  const isExhausted = drawnNumbers.length >= maxNumber;

  // Initialize drawn numbers from storage on mount
  useEffect(() => {
    const storedNumbers = getDrawnNumbers();
    setDrawnNumbers(storedNumbers);
  }, []);

  const handleDraw = useCallback(async () => {
    if (isDrawing || isExhausted) return;

    setIsDrawing(true);

    // Simulate drawing animation - duration matches countdown
    await new Promise((resolve) =>
      setTimeout(resolve, countdownSeconds * 1000)
    );

    const newNumber = getRandomNumber(maxNumber, drawnNumbers);

    if (newNumber !== null) {
      setCurrentNumber(newNumber);
      addDrawnNumber(newNumber);
      setDrawnNumbers((prev) => [...prev, newNumber]);
    } else {
      setCurrentNumber(null);
    }

    setIsDrawing(false);
  }, [isDrawing, isExhausted, maxNumber, drawnNumbers, countdownSeconds]);

  const handleReset = useCallback(() => {
    clearDrawnNumbers();
    setDrawnNumbers([]);
    setCurrentNumber(null);
  }, []);

  return {
    currentNumber,
    isDrawing,
    drawnNumbers,
    isExhausted,
    handleDraw,
    handleReset,
  };
}
