import { AnimatePresence } from "framer-motion";
import { Logo } from "../../components/decorations";
import { DrawButton } from "../../components/draw-button";
import { DrawResult } from "../../components/draw-result";
import { DrawStats } from "../../components/draw-stats";
import { Header } from "../../components/header";
import { ResetButton } from "../../components/reset-button";
import { useDrawConfig } from "../../hooks/use-draw-config";
import { useLuckyDraw } from "../../hooks/use-lucky-draw";

/**
 * Container component for the lucky draw feature
 *
 * Responsibilities:
 * - Orchestrates lucky draw state management
 * - Coordinates between UI components
 * - Follows container/presenter pattern
 *
 * @returns JSX.Element - The lucky draw feature interface
 */
export function LuckyDrawContainer() {
  const config = useDrawConfig();
  const {
    currentNumber,
    isDrawing,
    drawnNumbers,
    isExhausted,
    handleDraw,
    handleReset,
  } = useLuckyDraw(config);

  return (
    <>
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

          <DrawStats
            drawnCount={drawnNumbers.length}
            maxNumber={config.maxNumber}
          />
        </div>
      </div>
    </>
  );
}
