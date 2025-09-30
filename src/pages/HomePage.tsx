import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Frown, Smile, Meh, PartyPopper, Gamepad2 } from 'lucide-react';
import ReactConfetti from 'react-confetti';
import { useWindowSize } from 'react-use';
type CharacterStatus = 'idle' | 'thinking' | 'correct' | 'wrong';
const Character = ({ status }: { status: CharacterStatus }) => {
  const getFace = () => {
    switch (status) {
      case 'correct':
        return <Smile className="w-16 h-16 text-brand-secondary" />;
      case 'wrong':
        return <Frown className="w-16 h-16 text-brand-accent" />;
      case 'thinking':
        return <Meh className="w-16 h-16 text-brand-primary" />;
      default:
        return <Gamepad2 className="w-16 h-16 text-brand-text" />;
    }
  };
  return (
    <motion.div
      key={status}
      initial={{ scale: 0.5, opacity: 0, rotate: -30 }}
      animate={{ scale: 1, opacity: 1, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 15 }}
      className="w-32 h-32 bg-white/50 rounded-full flex items-center justify-center shadow-lg border-4 border-brand-dark/50"
    >
      {getFace()}
    </motion.div>
  );
};
export function HomePage() {
  const [guess, setGuess] = useState('');
  const { width, height } = useWindowSize();
  const inputRef = useRef<HTMLInputElement>(null);
  const { status, feedback, attemptsLeft, guesses, makeGuess, restartGame } = useGameStore();
  const [characterStatus, setCharacterStatus] = useState<CharacterStatus>('idle');
  useEffect(() => {
    if (status === 'won') {
      setCharacterStatus('correct');
    } else if (feedback.includes('Too')) {
      setCharacterStatus('wrong');
    } else if (status === 'playing' && guesses.length > 0) {
      setCharacterStatus('thinking');
    } else {
      setCharacterStatus('idle');
    }
  }, [feedback, status, guesses.length]);
  useEffect(() => {
    if (status === 'playing') {
      inputRef.current?.focus();
    }
  }, [status]);
  const handleGuess = (e: React.FormEvent) => {
    e.preventDefault();
    const numGuess = parseInt(guess, 10);
    if (!isNaN(numGuess) && numGuess >= 1 && numGuess <= 100) {
      makeGuess(numGuess);
      setGuess('');
    }
  };
  return (
    <>
      {status === 'won' && <ReactConfetti width={width} height={height} />}
      <main className="min-h-screen bg-brand-background flex flex-col items-center justify-center p-4 sm:p-8 font-fun text-brand-text">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/10 via-transparent to-brand-secondary/10" />
        <Card className="w-full max-w-md p-6 sm:p-8 bg-white/80 backdrop-blur-sm border-4 border-brand-dark rounded-4xl shadow-[10px_10px_0px_#1E293B] animate-scale-in">
          <CardHeader className="text-center p-0 mb-6">
            <motion.h1
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-4xl sm:text-5xl font-display text-brand-primary tracking-wider"
            >
              Guess Quest
            </motion.h1>
            <p className="text-brand-text/70">The Number Nibbling Adventure</p>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center space-y-6 p-0">
            <Character status={characterStatus} />
            <AnimatePresence mode="wait">
              <motion.p
                key={feedback}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                className="text-2xl sm:text-3xl font-bold text-center h-16 flex items-center"
              >
                {feedback}
              </motion.p>
            </AnimatePresence>
            {status === 'playing' ? (
              <form onSubmit={handleGuess} className="w-full flex flex-col items-center space-y-4">
                <Input
                  ref={inputRef}
                  type="number"
                  min="1"
                  max="100"
                  value={guess}
                  onChange={(e) => setGuess(e.target.value)}
                  placeholder="Enter your guess..."
                  className="text-center text-2xl font-bold h-14 rounded-2xl border-4 border-brand-primary/50 focus:border-brand-primary focus:ring-brand-primary focus:ring-offset-2 focus:ring-2 transition-all"
                  required
                />
                <Button
                  type="submit"
                  className="w-full h-14 text-2xl font-bold rounded-full bg-brand-primary text-primary-foreground shadow-lg hover:-translate-y-1 active:translate-y-0.5 transition-transform"
                >
                  Guess!
                </Button>
              </form>
            ) : (
              <Button
                onClick={restartGame}
                className="w-full h-14 text-2xl font-bold rounded-full bg-brand-secondary text-secondary-foreground shadow-lg hover:-translate-y-1 active:translate-y-0.5 transition-transform flex items-center gap-2"
              >
                <PartyPopper /> Play Again
              </Button>
            )}
            <div className="w-full text-center space-y-2 pt-4">
              <p className="text-xl">
                Attempts Left: <span className="font-bold text-brand-accent">{attemptsLeft}</span>
              </p>
              <div className="h-16">
                {guesses.length > 0 && (
                  <div className="flex flex-wrap justify-center gap-2 items-center">
                    <p>Your Guesses:</p>
                    {guesses.map((g, i) => (
                      <motion.span
                        key={i}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: i * 0.05 }}
                        className="flex items-center justify-center w-10 h-10 bg-brand-primary/20 text-brand-primary font-bold rounded-full border-2 border-brand-primary/50"
                      >
                        {g}
                      </motion.span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
        <footer className="mt-8 text-center text-brand-text/60">
          <p>Built with ❤️ at Cloudflare</p>
        </footer>
      </main>
    </>
  );
}