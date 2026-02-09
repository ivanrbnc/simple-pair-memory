'use client';

interface MemoryCardProps {
  fruit: string;
  isFlipped: boolean;
  isMatched: boolean;
  onClick: () => void;
  disabled: boolean;
  cardNumber: number;
}

export default function MemoryCard({
  fruit,
  isFlipped,
  isMatched,
  onClick,
  disabled,
  cardNumber,
}: MemoryCardProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || isMatched}
      className={`
        aspect-square rounded-2xl font-bold text-5xl md:text-6xl
        transition-all duration-300 transform
        focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2
        ${isMatched
          ? 'bg-gradient-to-br from-secondary/30 to-secondary/20 scale-95 opacity-60'
          : isFlipped
            ? 'bg-gradient-to-br from-primary to-primary/80 shadow-lg scale-100 cursor-pointer hover:shadow-xl'
            : 'bg-gradient-to-br from-accent to-accent/80 shadow-md scale-100 cursor-pointer hover:shadow-lg hover:scale-105 active:scale-95'
        }
        flex items-center justify-center
        ${disabled && !isFlipped ? 'cursor-default hover:scale-100 hover:shadow-md' : ''}
      `}
      aria-label={`Card ${fruit}`}
    >
      {isFlipped || isMatched ? fruit : cardNumber}
    </button>
  );
}
