'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import MemoryCard from '@/components/MemoryCard';

interface MemoryGameProps {
  difficulty: 'easy' | 'medium' | 'hard';
  onBack: () => void;
}

const FRUITS = ['🍎', '🍌', '🍊', '🍓', '🍇', '🍋', '🍉', '🍒', '🍍', '🥑'];

interface Card {
  id: number;
  fruit: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export default function MemoryGame({ difficulty, onBack }: MemoryGameProps) {
  const [cards, setCards] = useState<Card[]>([]);
  const [timeLeft, setTimeLeft] = useState(60);
  const [score, setScore] = useState(0);
  const [gameState, setGameState] = useState<'setup' | 'playing' | 'finished'>('setup');
  const [selectedCards, setSelectedCards] = useState<number[]>([]);
  const [allClosed, setAllClosed] = useState(false);
  const gameOverRef = useRef(false);

  // Initialize game
  useEffect(() => {
    initializeGame();
  }, [difficulty]);

  // Timer
  useEffect(() => {
    if (gameState !== 'playing') return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setGameState('finished');
          gameOverRef.current = true;
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState]);

  // Check for matches
  useEffect(() => {
    if (selectedCards.length !== 2) return;

    const [first, second] = selectedCards;
    const firstCard = cards[first];
    const secondCard = cards[second];

    if (firstCard.fruit === secondCard.fruit) {
      // Match found!
      setCards((prev) =>
        prev.map((card, idx) =>
          idx === first || idx === second ? { ...card, isMatched: true } : card
        )
      );
      setScore((prev) => prev + 1);
      setSelectedCards([]);

      // Check if game is won
      const updatedCards = cards.map((card, idx) =>
        idx === first || idx === second ? { ...card, isMatched: true } : card
      );
      if (updatedCards.every((card) => card.isMatched)) {
        setGameState('finished');
        gameOverRef.current = true;
      }
    } else {
      // No match, flip back
      setTimeout(() => {
        setCards((prev) =>
          prev.map((card, idx) =>
            idx === first || idx === second ? { ...card, isFlipped: false } : card
          )
        );
        setSelectedCards([]);
      }, 1000);
    }
  }, [selectedCards, cards]);

  function initializeGame() {
    const cardsCount = difficulty === 'easy' ? 10 : difficulty === 'medium' ? 16 : 20;
    const pairsCount = cardsCount / 2;
    const selectedFruits = FRUITS.slice(0, pairsCount);
    const shuffled = [...selectedFruits, ...selectedFruits]
      .sort(() => Math.random() - 0.5)
      .map((fruit, idx) => ({
        id: idx,
        fruit,
        isFlipped: false,
        isMatched: false,
      }));

    setCards(shuffled);
    setTimeLeft(60);
    setScore(0);
    setGameState('setup');
    setSelectedCards([]);
    setAllClosed(false);
    gameOverRef.current = false;
  }

  function startGame() {
    setGameState('playing');
  }

  function handleCardClick(index: number) {
    if (gameState !== 'playing') return;
    if (cards[index].isMatched) return;
    if (cards[index].isFlipped) return;
    if (selectedCards.includes(index)) return;
    if (selectedCards.length >= 2) return; // Prevent clicking while checking for match

    const newCards = [...cards];
    newCards[index].isFlipped = true;
    setCards(newCards);
    setSelectedCards((prev) => [...prev, index]);
  }

  function closeAllCards() {
    setCards((prev) => prev.map((card) => ({ ...card, isFlipped: false })));
    setSelectedCards([]);

    // Smooth transition delay
    setTimeout(() => {
      setAllClosed(true);
    }, 500);
  }

  const cardsCount = difficulty === 'easy' ? 10 : difficulty === 'medium' ? 16 : 20;
  const gridCols = cardsCount === 10 ? 'grid-cols-5' : cardsCount === 16 ? 'grid-cols-4' : 'grid-cols-5';
  const allMatched = cards.every((card) => card.isMatched);

  return (
    <div className="w-full max-w-4xl">
      <div className="bg-white rounded-3xl shadow-2xl p-4 md:p-6 space-y-3">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">🎮 Memory Match</h1>
          <Button
            onClick={onBack}
            variant="outline"
            className="text-foreground border-secondary hover:bg-secondary/10 bg-transparent text-sm py-2"
          >
            ← Back
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-gradient-to-br from-accent to-accent/80 rounded-xl p-3 text-center">
            <p className="text-xs font-semibold text-foreground opacity-80">Time Left</p>
            <p className={`text-2xl font-bold ${timeLeft <= 10 ? 'text-red-500' : 'text-foreground'}`}>
              {timeLeft}s
            </p>
          </div>
          <div className="bg-gradient-to-br from-secondary to-secondary/80 rounded-xl p-3 text-center">
            <p className="text-xs font-semibold text-white opacity-90">Matches</p>
            <p className="text-2xl font-bold text-white">{score}</p>
          </div>
          <div className="bg-gradient-to-br from-primary to-primary/80 rounded-xl p-3 text-center">
            <p className="text-xs font-semibold text-white opacity-90">Difficulty</p>
            <p className="text-xl font-bold text-white capitalize">{difficulty}</p>
          </div>
        </div>

        {/* Game area */}
        <div className="space-y-3">
          {gameState === 'setup' && (
            <div className="flex flex-col gap-3 items-center">
              <p className="text-sm md:text-base text-foreground font-semibold text-center">
                👀 Look at all the cards below, then close them to start! (You have 60 seconds)
              </p>
              {!allClosed && (
                <Button
                  onClick={closeAllCards}
                  disabled={allClosed}
                  className="w-full md:w-auto bg-secondary hover:bg-secondary/90 text-white font-bold text-base px-6 py-4 rounded-xl"
                >
                  👁️ Close All Cards
                </Button>
              )}
              {allClosed && (
                <Button
                  onClick={startGame}
                  className="w-full md:w-auto bg-primary hover:bg-primary/90 text-white font-bold text-base px-6 py-4 rounded-xl transition-colors"
                >
                  ▶️ Start Game Now!
                </Button>
              )}
            </div>
          )}

          {/* Cards Grid */}
          <div
            className={`grid ${gridCols} ${difficulty === 'medium' ? 'max-w-3xl mx-auto' : ''} gap-1.5 md:gap-2 bg-gradient-to-br from-background to-purple-100 p-2 md:p-3 rounded-2xl`}
          >
            {cards.map((card, index) => (
              <MemoryCard
                key={card.id}
                fruit={card.fruit}
                isFlipped={card.isFlipped || (gameState === 'setup' && !allClosed)}
                isMatched={card.isMatched}
                onClick={() => handleCardClick(index)}
                disabled={gameState !== 'playing'}
                cardNumber={index + 1}
              />
            ))}
          </div>
        </div>

        {/* Game Over Screen */}
        {gameState === 'finished' && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 rounded-2xl">
            <div className="bg-white rounded-3xl p-8 text-center space-y-6 max-w-md shadow-2xl animate-in zoom-in-95 duration-300">
              {allMatched ? (
                <>
                  <p className="text-6xl">🎉</p>
                  <h2 className="text-3xl font-bold text-primary">You Won! 🏆</h2>
                  <p className="text-xl font-semibold text-foreground">
                    You found all {score} matches with {timeLeft}s left!
                  </p>
                </>
              ) : (
                <>
                  <p className="text-6xl">⏰</p>
                  <h2 className="text-3xl font-bold text-primary">Time's Up!</h2>
                  <p className="text-xl font-semibold text-foreground">
                    You found {score} matches! Keep practicing!
                  </p>
                </>
              )}
              <div className="flex flex-col gap-3">
                <Button
                  onClick={initializeGame}
                  className="w-full bg-secondary hover:bg-secondary/90 text-white font-bold text-lg py-6 rounded-xl"
                >
                  🔄 Play Again
                </Button>
                <Button
                  onClick={onBack}
                  variant="outline"
                  className="w-full text-foreground border-secondary hover:bg-secondary/10 font-bold text-lg py-6 rounded-xl bg-transparent"
                >
                  ← Back to Menu
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
