import confetti from "canvas-confetti";
import { useRef } from "react";

export function useConfetti() {
  const audioContextRef = useRef<AudioContext | null>(null);

  const playCelebrationSound = () => {
    try {
      // Create audio context on first use
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext ||
          (window as any).webkitAudioContext)();
      }

      const audioContext = audioContextRef.current;

      // Resume context if suspended
      if (audioContext.state === "suspended") {
        audioContext.resume();
      }

      // Create a cheerful melody that lasts 3 seconds (matching confetti duration)
      // C5, E5, G5, C6, G5, E5, G5, C6 - celebratory melody
      const melody = [
        { freq: 523, time: 0, duration: 0.3 }, // C5
        { freq: 659, time: 0.25, duration: 0.3 }, // E5
        { freq: 784, time: 0.5, duration: 0.3 }, // G5
        { freq: 1047, time: 0.75, duration: 0.4 }, // C6
        { freq: 784, time: 1.1, duration: 0.25 }, // G5
        { freq: 659, time: 1.35, duration: 0.25 }, // E5
        { freq: 784, time: 1.6, duration: 0.3 }, // G5
        { freq: 1047, time: 1.9, duration: 0.5 }, // C6
        { freq: 659, time: 2.35, duration: 0.3 }, // E5
        { freq: 523, time: 2.6, duration: 0.4 }, // C5 - ending note
      ];

      melody.forEach((note) => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = note.freq;
        oscillator.type = "sine";

        const startTime = audioContext.currentTime + note.time;
        const endTime = startTime + note.duration;

        gainNode.gain.setValueAtTime(0, startTime);
        gainNode.gain.linearRampToValueAtTime(0.12, startTime + 0.02);
        gainNode.gain.linearRampToValueAtTime(0.08, endTime - 0.1);
        gainNode.gain.exponentialRampToValueAtTime(0.001, endTime);

        oscillator.start(startTime);
        oscillator.stop(endTime);
      });
    } catch (e) {
      console.log("Celebration audio playback failed:", e);
    }
  };

  const triggerConfetti = () => {
    // Play celebration sound
    playCelebrationSound();

    // Flower-themed confetti colors
    const colors = [
      "#ff8fb3",
      "#b88ce8",
      "#7bc88a",
      "#ff9ec4",
      "#d2a8ff",
      "#ffd700",
    ];

    // Multiple bursts for celebration
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.6 },
        colors: colors,
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.6 },
        colors: colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();
  };

  return { triggerConfetti };
}
