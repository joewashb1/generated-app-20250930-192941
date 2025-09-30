import { create } from 'zustand';
type GameStatus = 'playing' | 'won' | 'lost';
type GameState = {
  secretNumber: number;
  attemptsLeft: number;
  guesses: number[];
  feedback: string;
  status: GameStatus;
  makeGuess: (guess: number) => void;
  restartGame: () => void;
};
const MAX_ATTEMPTS = 10;
const MIN_NUMBER = 1;
const MAX_NUMBER = 100;
const generateSecretNumber = () => Math.floor(Math.random() * (MAX_NUMBER - MIN_NUMBER + 1)) + MIN_NUMBER;
const initialState = {
  secretNumber: generateSecretNumber(),
  attemptsLeft: MAX_ATTEMPTS,
  guesses: [],
  feedback: `Guess a number between ${MIN_NUMBER} and ${MAX_NUMBER}!`,
  status: 'playing' as GameStatus,
};
export const useGameStore = create<GameState>((set, get) => ({
  ...initialState,
  makeGuess: (guess: number) => {
    const { secretNumber, attemptsLeft, guesses, status } = get();
    if (status !== 'playing') return;
    const newGuesses = [...guesses, guess];
    const newAttemptsLeft = attemptsLeft - 1;
    let newFeedback = '';
    let newStatus: GameStatus = status;
    if (guess === secretNumber) {
      newFeedback = 'You got it! 🎉';
      newStatus = 'won';
    } else if (newAttemptsLeft === 0) {
      newFeedback = `Game Over! The number was ${secretNumber}.`;
      newStatus = 'lost';
    } else if (guess < secretNumber) {
      newFeedback = 'Too Low! Try a bigger number.';
    } else {
      newFeedback = 'Too High! Try a smaller number.';
    }
    set({
      guesses: newGuesses,
      attemptsLeft: newAttemptsLeft,
      feedback: newFeedback,
      status: newStatus,
    });
  },
  restartGame: () => {
    set({
      ...initialState,
      secretNumber: generateSecretNumber(),
    });
  },
}));