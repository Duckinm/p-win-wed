import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useConfetti } from "../hooks/use-confetti";

interface DrawResultProps {
  number: number | null;
  isDrawing: boolean;
  isExhausted: boolean;
}

export function DrawResult({
  number,
  isDrawing,
  isExhausted,
}: DrawResultProps) {
  const countdownSeconds = Number(import.meta.env.VITE_COUNTDOWN_SECONDS) || 5;
  const [countdown, setCountdown] = useState(countdownSeconds);
  const audioContextRef = useRef<AudioContext | null>(null);
  const { triggerConfetti } = useConfetti();

  const playTickSound = () => {
    try {
      // Create audio context on first use (avoids autoplay restrictions)
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext ||
          (window as any).webkitAudioContext)();
      }

      const audioContext = audioContextRef.current;

      // Resume context if suspended (needed for some browsers)
      if (audioContext.state === "suspended") {
        audioContext.resume();
      }

      // Create a soft woodblock/marimba-like sound - natural and pleasant
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      const filter = audioContext.createBiquadFilter();

      oscillator.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(audioContext.destination);

      // Soft marimba-like tone - warm and gentle
      oscillator.frequency.value = 587; // D5 - pleasant mid-high tone
      oscillator.type = "triangle"; // Warmer than sine

      // Low-pass filter for softer sound
      filter.type = "lowpass";
      filter.frequency.value = 2000;

      // 26% volume with quick decay for wood-block effect
      gainNode.gain.setValueAtTime(0.26, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + 0.25
      );

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.25);
    } catch (e) {
      console.log("Audio playback failed:", e);
    }
  };

  useEffect(() => {
    if (isDrawing) {
      setCountdown(countdownSeconds);

      // Play sound immediately when drawing starts
      playTickSound();

      const interval = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }

          // Play tick sound on each countdown
          playTickSound();

          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [isDrawing, countdownSeconds]);

  // Trigger confetti when number is revealed
  useEffect(() => {
    if (!isDrawing && number !== null && !isExhausted) {
      triggerConfetti();
    }
  }, [isDrawing, number, isExhausted]);

  return (
    <div className="min-h-[200px] flex items-center justify-center mb-8">
      <AnimatePresence mode="wait">
        {isDrawing && (
          <motion.div
            key="drawing"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="relative flex items-center justify-center"
          >
            {/* Just the countdown number - clean and simple */}
            <motion.div
              key={countdown}
              initial={{ scale: 0.3, opacity: 0 }}
              animate={{
                scale: [0.3, 1.3, 1],
                opacity: 1,
              }}
              transition={{ duration: 0.3 }}
              className="relative z-10"
            >
              {countdown > 0 ? (
                <motion.div
                  animate={{
                    textShadow: [
                      "0 0 20px rgba(255,143,179,0.6)",
                      "0 0 40px rgba(184,140,232,0.8)",
                      "0 0 20px rgba(123,200,138,0.6)",
                    ],
                  }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="text-[clamp(7.5rem,20vw,8rem)] font-black"
                  style={{
                    background:
                      "linear-gradient(135deg, #ff8fb3 0%, #b88ce8 50%, #7bc88a 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {countdown}
                </motion.div>
              ) : (
                <motion.div
                  animate={{
                    rotate: [0, 15, -15, 0],
                    scale: [1, 1.2, 1],
                  }}
                  transition={{ duration: 0.4, repeat: Infinity }}
                  className="text-[clamp(3rem,8vw,4rem)]"
                >
                  ✨🎊✨
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
        {!isDrawing && isExhausted && (
          <motion.div
            key="exhausted"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="text-[clamp(1.2rem,3vw,1.5rem)] text-wedding-lavender font-medium text-center px-4"
          >
            No more numbers!
          </motion.div>
        )}
        {!isDrawing && !isExhausted && number === null && (
          <motion.div
            key="initial"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="text-[clamp(1.2rem,3vw,1.5rem)] text-wedding-light-gray font-normal text-center px-4"
          >
            {/* Empty - no placeholder text */}
          </motion.div>
        )}
        {!isDrawing && number !== null && !isExhausted && (
          <motion.div
            key={`number-${number}`}
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              transition: {
                type: "spring",
                stiffness: 200,
                damping: 15,
              },
            }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="text-[clamp(7.5rem,20vw,10rem)] font-bold text-wedding-charcoal [text-shadow:0_4px_20px_rgba(184,216,186,0.3)]"
          >
            {number}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
