import { motion } from "framer-motion";

export function Header() {
  return (
    <header className="text-center mb-8">
      <h1
        className="text-[clamp(2.5rem,5vw,3.5rem)] font-medium text-wedding-charcoal whitespace-nowrap"
        style={{ fontFamily: "'Sour Gummy', cursive" }}
      >
        Lucky Draw Time!!!
      </h1>
      <p className="text-[clamp(1.125rem,2.5vw,1.25rem)] text-wedding-gray font-normal flex items-center justify-center gap-2">
        <span>
          Welcome to <strong className="ml-0.5">Toon</strong>
        </span>
        <motion.span
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="inline-block text-[clamp(1.5rem,3.5vw,2rem)]"
          style={{
            background:
              "linear-gradient(135deg, #ff1493 0%, #ff69b4 50%, #ff85c1 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            filter: "drop-shadow(0 0 8px rgba(255, 20, 147, 0.4))",
          }}
        >
          ❤
        </motion.span>
        <span>
          <strong className="mr-0.5">Win</strong> wedding
        </span>
      </p>
    </header>
  );
}
