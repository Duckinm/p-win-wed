// Core types for the lucky draw application
export interface DrawState {
  currentNumber: number | null;
  isDrawing: boolean;
  drawnNumbers: number[];
  isExhausted: boolean;
}

export interface DrawConfig {
  maxNumber: number;
  countdownSeconds: number;
}

export interface DrawActions {
  handleDraw: () => Promise<void>;
  handleReset: () => void;
}
