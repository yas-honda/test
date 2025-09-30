"use client";

import React from 'react';
import Cell from './cell';
import { Player, Board as BoardType, TETROMINOS } from '@/lib/tetris';

type Props = {
  board: BoardType;
  player: Player;
};

const Board = ({ board, player }: Props) => {
  const displayBoard = JSON.parse(JSON.stringify(board));

  player.tetromino.forEach((row, y) => {
    row.forEach((value, x) => {
      if (value !== 0) {
        const boardY = y + player.pos.y;
        const boardX = x + player.pos.x;
        if (displayBoard[boardY] && displayBoard[boardY][boardX] && displayBoard[boardY][boardX][1] === 'clear') {
            displayBoard[boardY][boardX] = [player.tetrominoKey, 'player'];
        }
      }
    });
  });

  return (
    <div
      className="grid gap-px bg-card/30 border border-border rounded-lg p-1"
      style={{
        gridTemplateRows: `repeat(${board.length}, 1fr)`,
        gridTemplateColumns: `repeat(${board[0].length}, 1fr)`,
        width: 'min(40vh, 300px)',
        height: 'min(80vh, 600px)',
      }}
    >
      {displayBoard.map((row: any[], y: number) =>
        row.map((cell, x) => {
            const tetrominoKey = cell[0];
            const color = TETROMINOS[tetrominoKey]?.color || '0,0,0';
            const isPlayer = cell[1] === 'player';
            const isClear = cell[1] === 'clear';
            return <Cell key={`${y}-${x}`} color={color} isPlayer={isPlayer} isClear={isClear} />;
        })
      )}
    </div>
  );
};

export default React.memo(Board);
