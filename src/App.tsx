import { AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Logo } from "./components/decorations";
import { DrawButton } from "./components/draw-button";
import { DrawResult } from "./components/draw-result";
import { Header } from "./components/header";
import { PetalScene } from "./components/petal-scene";
import { ResetButton } from "./components/reset-button";
import { getRandomNumber } from "./lib/draw-logic";
import {
  addDrawnNumber,
  clearDrawnNumbers,
  getDrawnNumbers,
} from "./lib/storage";

export default function App() {
  const maxNumber = Number(import.meta.env.VITE_MAX_DRAW_NUMBER) || 100;
  const countdownSeconds = Number(import.meta.env.VITE_COUNTDOWN_SECONDS) || 5;
  const [currentNumber, setCurrentNumber] = useState<number | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawnNumbers, setDrawnNumbers] = useState<number[]>([]);

  const handleDraw = async () => {
    setIsDrawing(true);

    // Simulate drawing animation - duration matches countdown
    await new Promise((resolve) =>
      setTimeout(resolve, countdownSeconds * 1000)
    );

    const newNumber = getRandomNumber(maxNumber, drawnNumbers);

    if (newNumber !== null) {
      setCurrentNumber(newNumber);
      addDrawnNumber(newNumber);
      setDrawnNumbers([...drawnNumbers, newNumber]);
    } else {
      setCurrentNumber(null);
    }

    setIsDrawing(false);
  };

  const handleReset = () => {
    clearDrawnNumbers();
    setDrawnNumbers([]);
    setCurrentNumber(null);
  };

  const isExhausted = drawnNumbers.length >= maxNumber;

  useEffect(() => {
    setDrawnNumbers(getDrawnNumbers());
  }, []);

  return (
    <>
      <PetalScene />
      <ResetButton onClick={handleReset} />
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-start p-8">
        <div className="max-w-[800px] w-full flex flex-col items-center">
          <Logo />
          <Header />
          <DrawResult
            number={currentNumber}
            isDrawing={isDrawing}
            isExhausted={isExhausted}
          />
          <AnimatePresence mode="wait">
            {!isDrawing && (
              <DrawButton onClick={handleDraw} disabled={isExhausted} />
            )}
          </AnimatePresence>

          {drawnNumbers.length > 0 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center">
              <p
                className="text-sm whitespace-nowrap font-medium text-wedding-charcoal"
                style={{
                  textShadow:
                    "0 0 8px rgba(255, 255, 255, 0.9), 0 0 12px rgba(255, 255, 255, 0.7), 0 2px 4px rgba(0, 0, 0, 0.1)",
                }}
              >
                Numbers drawn: {drawnNumbers.length} / {maxNumber}
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
