'use client';

import { Button } from '@/components/ui/button';

interface DifficultySelectorProps {
  onSelectDifficulty: (difficulty: 'easy' | 'medium' | 'hard') => void;
}

export default function DifficultySelector({ onSelectDifficulty }: DifficultySelectorProps) {
  return (
    <div className="w-full max-w-2xl">
      <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 text-center space-y-8">
        {/* Decorative header */}
        <div className="space-y-2 flex flex-col items-center">
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground transition-all whitespace-nowrap text-center">
            🍎 Memory Match 🍌
          </h1>
          <p className="text-lg text-secondary font-semibold">Find all the fruity pairs!</p>
        </div>

        {/* Difficulty cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          {/* Easy */}
          <button
            onClick={() => onSelectDifficulty('easy')}
            className="group relative overflow-hidden rounded-2xl p-6 transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-green-300 to-green-400 group-hover:from-green-400 group-hover:to-green-500 transition-all" />
            <div className="relative space-y-3">
              <div className="text-5xl">🌱</div>
              <h2 className="text-2xl font-bold text-white">Easy</h2>
              <p className="text-white font-semibold">10 Cards</p>
              <p className="text-white text-sm opacity-90">Perfect for beginners!</p>
            </div>
          </button>

          {/* Medium */}
          <button
            onClick={() => onSelectDifficulty('medium')}
            className="group relative overflow-hidden rounded-2xl p-6 transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-300 to-yellow-400 group-hover:from-yellow-400 group-hover:to-yellow-500 transition-all" />
            <div className="relative space-y-3">
              <div className="text-5xl">⭐</div>
              <h2 className="text-2xl font-bold text-white">Medium</h2>
              <p className="text-white font-semibold">16 Cards</p>
              <p className="text-white text-sm opacity-90">Getting trickier!</p>
            </div>
          </button>

          {/* Hard */}
          <button
            onClick={() => onSelectDifficulty('hard')}
            className="group relative overflow-hidden rounded-2xl p-6 transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-red-400 to-pink-400 group-hover:from-red-500 group-hover:to-pink-500 transition-all" />
            <div className="relative space-y-3">
              <div className="text-5xl">🔥</div>
              <h2 className="text-2xl font-bold text-white">Hard</h2>
              <p className="text-white font-semibold">20 Cards</p>
              <p className="text-white text-sm opacity-90">Ultra challenge!</p>
            </div>
          </button>
        </div>

        {/* Tips */}
        <div className="bg-gradient-to-r from-accent/20 to-secondary/20 rounded-xl p-4 text-left">
          <p className="text-sm text-foreground font-medium">
            💡 <span className="font-bold">Pro Tip:</span> You have 60 seconds to find all the matching pairs. Each match gets you 1 point!
          </p>
        </div>
      </div>
    </div>
  );
}
