import { motion } from 'framer-motion';

interface ResetButtonProps {
  onClick: () => void;
}

export function ResetButton({ onClick }: ResetButtonProps) {
  const handleClick = () => {
    const confirmed = window.confirm(
      'Are you sure you want to reset all drawn numbers? This cannot be undone.'
    );
    if (confirmed) {
      onClick();
    }
  };

  return (
    <motion.button
      onClick={handleClick}
      whileHover={{ scale: 1.1, opacity: 1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-4 right-4 z-20 py-1.5 px-3 text-[10px] font-normal text-wedding-light-gray bg-white/50 backdrop-blur-sm border border-gray-200 rounded-full cursor-pointer font-quicksand transition-all duration-300 opacity-40 hover:shadow-sm"
      title="Reset all drawn numbers"
    >
      Reset
    </motion.button>
  );
}
