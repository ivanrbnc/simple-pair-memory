'use client';

import { useState } from 'react';
import DifficultySelector from '@/components/DifficultySelector';
import MemoryGame from '@/components/MemoryGame';

export default function Home() {
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard' | null>(null);

  const handleStartGame = (level: 'easy' | 'medium' | 'hard') => {
    // Add a small delay for smoother transition feel
    setTimeout(() => {
      setDifficulty(level);
    }, 500);
  };

  const handleBackToMenu = () => {
    setDifficulty(null);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-purple-100 to-background flex items-center justify-center p-4">
      {difficulty === null ? (
        <DifficultySelector onSelectDifficulty={handleStartGame} />
      ) : (
        <MemoryGame difficulty={difficulty} onBack={handleBackToMenu} />
      )}
    </main>
  );
}
