"use client";

import { useEffect } from 'react';
import { useBlockDrop } from '@/hooks/use-block-drop';
import Board from '@/components/game/board';
import GameStats from '@/components/game/game-stats';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Gamepad2 } from 'lucide-react';

const BlockDropGame = () => {
  const {
    board,
    player,
    nextTetromino,
    aiReasoning,
    loadingNext,
    score,
    rows,
    level,
    gameOver,
    gameStarted,
    startGame,
    move,
    keyUp,
  } = useBlockDrop();

  useEffect(() => {
    if (gameStarted && !gameOver) {
      window.addEventListener('keydown', move);
      window.addEventListener('keyup', keyUp);

      return () => {
        window.removeEventListener('keydown', move);
        window.removeEventListener('keyup', keyUp);
      };
    }
  }, [move, keyUp, gameStarted, gameOver]);

  return (
    <div
      className="relative p-4 rounded-lg bg-card/50 shadow-2xl shadow-black/50"
      role="button"
      tabIndex={0}
      onKeyDown={e => move(e)}
      onKeyUp={e => keyUp(e)}
    >
      <div className="flex flex-col lg:flex-row gap-8">
        <Board board={board} player={player} />
        <aside className="w-full lg:w-64">
          {gameStarted ? (
            <GameStats
              score={score}
              rows={rows}
              level={level}
              nextTetrominoKey={nextTetromino}
              aiReasoning={aiReasoning}
              loadingNext={loadingNext}
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-full bg-card p-6 rounded-lg text-center">
              <Gamepad2 className="w-16 h-16 text-primary mb-4" />
              <h2 className="text-2xl font-bold mb-4">Ready to play?</h2>
              <p className="text-muted-foreground mb-6">Use your arrow keys to move and rotate the blocks.</p>
              <Button onClick={startGame} size="lg" className="w-full">
                Start Game
              </Button>
            </div>
          )}
        </aside>
      </div>
      <AlertDialog open={gameOver} onOpenChange={() => !gameOver && startGame()}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Game Over</AlertDialogTitle>
            <AlertDialogDescription>
              You reached the top! Your final score is {score}.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={startGame}>Play Again</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default BlockDropGame;
