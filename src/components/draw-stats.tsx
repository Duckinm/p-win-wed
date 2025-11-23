interface DrawStatsProps {
  drawnCount: number;
  maxNumber: number;
}

/**
 * Component for displaying draw statistics
 * Follows single responsibility principle
 */
export function DrawStats({ drawnCount, maxNumber }: DrawStatsProps) {
  if (drawnCount === 0) return null;

  return (
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center">
      <p
        className="text-sm whitespace-nowrap font-medium text-wedding-charcoal"
        style={{
          textShadow:
            "0 0 8px rgba(255, 255, 255, 0.9), 0 0 12px rgba(255, 255, 255, 0.7), 0 2px 4px rgba(0, 0, 0, 0.1)",
        }}
      >
        Numbers drawn: {drawnCount} / {maxNumber}
      </p>
    </div>
  );
}
