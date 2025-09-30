"use client";

import { useState, useCallback, useEffect } from 'react';
import { suggestNextTetromino, SuggestNextTetrominoOutput } from '@/ai/flows/suggest-next-tetromino';
import { BOARD_WIDTH, createBoard, checkCollision, TETROMINOS, Player, Board, TetrominoShape, Tetrominos } from '@/lib/tetris';

const LINE_POINTS = [0, 40, 100, 300, 1200];

export const useBlockDrop = () => {
  const [player, setPlayer] = useState<Player>({
    pos: { x: 0, y: 0 },
    tetromino: TETROMINOS[0].shape,
    collided: false,
    tetrominoKey: '0',
  });
  const [board, setBoard] = useState<Board>(createBoard());
  const [nextTetromino, setNextTetromino] = useState<keyof Tetrominos>('0');
  const [aiReasoning, setAiReasoning] = useState<string>('Thinking about the best move...');
  const [loadingNext, setLoadingNext] = useState<boolean>(true);
  const [score, setScore] = useState(0);
  const [rows, setRows] = useState(0);
  const [level, setLevel] = useState(0);
  const [dropTime, setDropTime] = useState<number | null>(null);
  const [gameOver, setGameOver] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);

  const boardToString = (b: Board): string => {
    return b.map(row => row.map(cell => (cell[1] === 'clear' ? ' ' : 'X')).join('')).join('\n');
  };

  const fetchNextTetromino = useCallback(async (currentBoard: Board, currentKey: keyof Tetrominos) => {
    setLoadingNext(true);
    try {
      const suggestion: SuggestNextTetrominoOutput = await suggestNextTetromino({
        boardState: boardToString(currentBoard),
        currentTetromino: currentKey as string,
      });
      if (TETROMINOS[suggestion.suggestedTetromino]) {
        setNextTetromino(suggestion.suggestedTetromino as keyof Tetrominos);
        setAiReasoning(suggestion.reasoning);
      } else {
        throw new Error("Invalid tetromino suggestion");
      }
    } catch (error) {
      console.error("AI suggestion failed, using random:", error);
      const tetrominoKeys = 'IJLOSTZ';
      const randTetromino = tetrominoKeys[Math.floor(Math.random() * tetrominoKeys.length)] as keyof Tetrominos;
      setNextTetromino(randTetromino);
      setAiReasoning("Couldn't get an AI hint. A random piece was selected. Good luck!");
    } finally {
      setLoadingNext(false);
    }
  }, []);

  const resetPlayer = useCallback(async (currentBoard: Board) => {
    const newPlayer = {
      pos: { x: BOARD_WIDTH / 2 - 1, y: 0 },
      tetromino: TETROMINOS[nextTetromino].shape,
      collided: false,
      tetrominoKey: nextTetromino,
    };
    
    setPlayer(newPlayer);
    await fetchNextTetromino(currentBoard, nextTetromino);
    
    if (checkCollision(newPlayer, currentBoard, { x: 0, y: 0 })) {
      setGameOver(true);
      setDropTime(null);
    }
  }, [nextTetromino, fetchNextTetromino]);

  const startGame = useCallback(async () => {
    setGameStarted(true);
    setBoard(createBoard());
    setScore(0);
    setRows(0);
    setLevel(0);
    setGameOver(false);
    setDropTime(1000);
    await fetchNextTetromino(createBoard(), '0'); // Fetch the very first piece
  }, [fetchNextTetromino]);
  
  useEffect(() => {
    if (gameStarted && nextTetromino !== '0') {
      resetPlayer(createBoard());
    }
  }, [gameStarted, nextTetromino, resetPlayer]);


  const movePlayer = (dir: number) => {
    if (!checkCollision(player, board, { x: dir, y: 0 })) {
      setPlayer(prev => ({
        ...prev,
        pos: { x: (prev.pos.x += dir), y: prev.pos.y },
      }));
    }
  };

  const drop = () => {
    if (!checkCollision(player, board, { x: 0, y: 1 })) {
      setPlayer(prev => ({
        ...prev,
        pos: { x: prev.pos.x, y: prev.pos.y + 1 },
        collided: false,
      }));
    } else {
      if (player.pos.y < 1) {
        setGameOver(true);
        setDropTime(null);
      }
      setPlayer(prev => ({ ...prev, collided: true }));
    }
  };

  const keyUp = ({ keyCode }: { keyCode: number }) => {
    if (!gameOver && gameStarted) {
      if (keyCode === 40) { // Down arrow
        setDropTime(1000 / (level + 1));
      }
    }
  };

  const dropPlayer = () => {
    setDropTime(null);
    drop();
  };
  
  const move = ({ keyCode }: { keyCode: number }) => {
    if (!gameOver && gameStarted) {
      if (keyCode === 37) { // Left arrow
        movePlayer(-1);
      } else if (keyCode === 39) { // Right arrow
        movePlayer(1);
      } else if (keyCode === 40) { // Down arrow
        dropPlayer();
      } else if (keyCode === 38) { // Up arrow
        playerRotate(board);
      }
    }
  };

  const rotate = (matrix: TetrominoShape): TetrominoShape => {
    const rotatedTetromino = matrix.map((_, index) =>
      matrix.map(col => col[index])
    );
    return rotatedTetromino.map(row => row.reverse());
  };

  const playerRotate = (currentBoard: Board) => {
    const clonedPlayer = JSON.parse(JSON.stringify(player));
    clonedPlayer.tetromino = rotate(clonedPlayer.tetromino);

    const pos = clonedPlayer.pos.x;
    let offset = 1;
    while (checkCollision(clonedPlayer, currentBoard, { x: 0, y: 0 })) {
      clonedPlayer.pos.x += offset;
      offset = -(offset + (offset > 0 ? 1 : -1));
      if (offset > clonedPlayer.tetromino[0].length) {
        // This rotation is not possible
        return;
      }
    }
    setPlayer(clonedPlayer);
  };

  useEffect(() => {
    const sweepRows = (newBoard: Board): [Board, number] => {
      let rowsCleared = 0;
      const ack: Board = [];

      newBoard.forEach(row => {
          if (row.every(cell => cell[1] !== 'clear')) {
              rowsCleared += 1;
              ack.unshift(new Array(newBoard[0].length).fill([0, 'clear']));
          } else {
              ack.push(row);
          }
      });
      return [ack, rowsCleared];
    };

    if (player.collided) {
      const newBoard = [...board];
      player.tetromino.forEach((row, y) => {
        row.forEach((value, x) => {
          if (value !== 0) {
            const boardY = y + player.pos.y;
            const boardX = x + player.pos.x;
            if (newBoard[boardY] && newBoard[boardY][boardX]) {
              newBoard[boardY][boardX] = [value, 'merged'];
            }
          }
        });
      });

      const [sweptBoard, rowsCleared] = sweepRows(newBoard);
      
      if (rowsCleared > 0) {
        setScore(prev => prev + LINE_POINTS[rowsCleared] * (level + 1));
        setRows(prev => prev + rowsCleared);
        // Increase level every 10 rows
        if (rows + rowsCleared >= (level + 1) * 10) {
          setLevel(prev => prev + 1);
          setDropTime(1000 / (level + 2));
        }
      }

      setBoard(sweptBoard);
      resetPlayer(sweptBoard);
    }
  }, [player.collided, board, level, resetPlayer, rows]);


  const gameLoop = useCallback(() => {
    if (!gameOver && gameStarted) {
      drop();
    }
  }, [gameOver, gameStarted, drop]);

  useEffect(() => {
    if(gameStarted) {
      setDropTime(1000 / (level + 1));
    }
  }, [level, gameStarted]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (dropTime) {
      interval = setInterval(gameLoop, dropTime);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [dropTime, gameLoop]);


  return {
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
  };
};
