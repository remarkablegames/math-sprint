import { useState } from 'react';
import { Game } from 'src/components/Game';
import { GameOver } from 'src/components/GameOver';
import { Menu } from 'src/components/Menu';
import type { Difficulty, GameResult, HighScores } from 'src/types/game';
import { loadHighScores, saveHighScores } from 'src/utils/highScores';

type Screen =
  | { name: 'menu'; difficulty: Difficulty }
  | { name: 'playing'; difficulty: Difficulty }
  | {
      name: 'over';
      difficulty: Difficulty;
      result: GameResult;
      isNewBest: boolean;
    };

export function App() {
  const [highScores, setHighScores] = useState<HighScores>(loadHighScores);
  const [screen, setScreen] = useState<Screen>({
    name: 'menu',
    difficulty: 'easy',
  });

  function finishGame(difficulty: Difficulty, result: GameResult) {
    const isNewBest = result.score > highScores[difficulty];

    if (isNewBest) {
      const nextHighScores = {
        ...highScores,
        [difficulty]: result.score,
      };

      setHighScores(nextHighScores);
      saveHighScores(nextHighScores);
    }

    setScreen({ name: 'over', difficulty, result, isNewBest });
  }

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-linear-to-br from-indigo-50 via-white to-emerald-50 p-4 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 size-72 rounded-full bg-indigo-300/30 blur-3xl dark:bg-indigo-500/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 size-72 rounded-full bg-emerald-300/30 blur-3xl dark:bg-emerald-500/10"
      />

      {screen.name === 'menu' && (
        <Menu
          bestScore={highScores[screen.difficulty]}
          difficulty={screen.difficulty}
          onSelectDifficulty={(difficulty) => {
            setScreen({ name: 'menu', difficulty });
          }}
          onStart={() => {
            setScreen({ name: 'playing', difficulty: screen.difficulty });
          }}
        />
      )}

      {screen.name === 'playing' && (
        <Game
          difficulty={screen.difficulty}
          onFinish={(result) => {
            finishGame(screen.difficulty, result);
          }}
          onQuit={() => {
            setScreen({ name: 'menu', difficulty: screen.difficulty });
          }}
        />
      )}

      {screen.name === 'over' && (
        <GameOver
          bestScore={highScores[screen.difficulty]}
          difficulty={screen.difficulty}
          isNewBest={screen.isNewBest}
          onChangeDifficulty={() => {
            setScreen({ name: 'menu', difficulty: screen.difficulty });
          }}
          onPlayAgain={() => {
            setScreen({ name: 'playing', difficulty: screen.difficulty });
          }}
          result={screen.result}
        />
      )}
    </div>
  );
}
