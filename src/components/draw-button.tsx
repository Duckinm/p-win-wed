import { motion } from "framer-motion";

interface DrawButtonProps {
  onClick: () => void;
  disabled: boolean;
}

export function DrawButton({ onClick, disabled }: DrawButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      whileHover={disabled ? {} : { scale: 1.05 }}
      whileTap={disabled ? {} : { scale: 0.95 }}
      className={`
        py-[clamp(1rem,3vw,1.5rem)] px-[clamp(2rem,5vw,3rem)]
        text-[clamp(1.1rem,2.5vw,1.5rem)] font-semibold
        border-none rounded-[50px]
        transition-all duration-300
        ${
          disabled
            ? "text-wedding-light-gray cursor-not-allowed shadow-none"
            : "text-white cursor-pointer shadow-[0_4px_15px_rgba(184,216,186,0.3)]"
        }
      `}
      style={{
        background: disabled
          ? "var(--gradient-button-disabled)"
          : "var(--gradient-button)",
      }}
    >
      {disabled ? "No more numbers!" : "Make a wish"}
    </motion.button>
  );
}
