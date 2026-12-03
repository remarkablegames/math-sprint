import { useEffect, useEffectEvent, useState } from 'react';
import { GAME_DURATION_SECONDS } from 'src/constants/game';
import type {
  Difficulty,
  Equation,
  EquationHistoryEntry,
  EquationOutcome,
  Feedback,
  GameResult,
} from 'src/types/game';
import { generateEquation } from 'src/utils/equation';
import { cancel, deselect, error, notification } from 'websfx';

interface UseGameOptions {
  difficulty: Difficulty;
  duration?: number;
  onFinish: (result: GameResult) => void;
}

export interface GameController {
  equation: Equation;
  input: string;
  score: number;
  streak: number;
  bestStreak: number;
  timeLeft: number;
  feedback: Feedback;
  changeInput: (value: string) => void;
  appendDigit: (digit: string) => void;
  backspace: () => void;
  skip: () => void;
}

export function useGame({
  difficulty,
  duration = GAME_DURATION_SECONDS,
  onFinish,
}: UseGameOptions): GameController {
  const [equation, setEquation] = useState(() => generateEquation(difficulty));
  const [input, setInput] = useState('');
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [history, setHistory] = useState<EquationHistoryEntry[]>([]);
  const [timeLeft, setTimeLeft] = useState(duration);

  const finishGame = useEffectEvent(() => {
    onFinish({ score, attempts, bestStreak, history });
  });

  useEffect(() => {
    let startedAt = Date.now();
    let pausedAt: number | null = null;
    let intervalId: ReturnType<typeof window.setInterval> | null = null;

    const startTimer = () => {
      /* v8 ignore start */
      if (intervalId) return;
      /* v8 ignore stop */
      const handleTick = () => {
        /* v8 ignore start */
        const id = intervalId;
        if (!id) return;
        /* v8 ignore stop */
        const elapsedSeconds = Math.floor((Date.now() - startedAt) / 1000);
        const nextTimeLeft = Math.max(0, duration - elapsedSeconds);

        setTimeLeft(nextTimeLeft);

        if (nextTimeLeft === 0) {
          window.clearInterval(id);
          intervalId = null;
        }
      };
      intervalId = window.setInterval(handleTick, 250);
    };

    const stopTimer = () => {
      if (intervalId) {
        window.clearInterval(intervalId);
        intervalId = null;
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopTimer();
        pausedAt = Date.now();
      } else if (pausedAt !== null) {
        startedAt += Date.now() - pausedAt;
        pausedAt = null;
        startTimer();
      }
    };

    startTimer();
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      stopTimer();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [duration]);

  useEffect(() => {
    if (timeLeft === 0) {
      finishGame();
    }
  }, [timeLeft]);

  function showNextEquation() {
    let next = generateEquation(difficulty);
    let attempt = 0;

    while (
      attempt < 100 &&
      next.left === equation.left &&
      next.operator === equation.operator &&
      next.right === equation.right
    ) {
      next = generateEquation(difficulty);
      attempt += 1;
    }

    setEquation(next);
    setInput('');
  }

  function recordEquation(given: string, outcome: EquationOutcome) {
    setHistory((currentHistory) => [
      ...currentHistory,
      { equation, given, outcome },
    ]);
  }

  function handleCorrect(value: string) {
    notification();
    const nextStreak = streak + 1;

    recordEquation(value, 'correct');
    setAttempts((currentAttempts) => currentAttempts + 1);
    setScore((currentScore) => currentScore + 1);
    setStreak(nextStreak);
    setBestStreak((currentBest) => Math.max(currentBest, nextStreak));
    setFeedback('correct');
    showNextEquation();
  }

  function handleMiss(value: string) {
    error({ volume: 0.2 });
    recordEquation(value, 'wrong');
    setAttempts((currentAttempts) => currentAttempts + 1);
    setStreak(0);
    setFeedback('wrong');
    showNextEquation();
  }

  function checkAnswer(value: string) {
    const answer = String(equation.answer);

    if (value === answer) {
      handleCorrect(value);
      return;
    }

    if (value.length >= answer.length) {
      handleMiss(value);
      return;
    }

    setInput(value);
  }

  function changeInput(value: string) {
    setFeedback(null);
    const cleaned = value.replace(/\D/g, '');
    if (cleaned) {
      deselect();
    }
    checkAnswer(cleaned);
  }

  function appendDigit(digit: string) {
    changeInput(input + digit);
  }

  function backspace() {
    setInput((currentInput) => currentInput.slice(0, -1));
    setFeedback(null);
  }

  function skip() {
    cancel();
    recordEquation('', 'skipped');
    setStreak(0);
    setFeedback(null);
    showNextEquation();
  }

  return {
    equation,
    input,
    score,
    streak,
    bestStreak,
    timeLeft,
    feedback,
    changeInput,
    appendDigit,
    backspace,
    skip,
  };
}
