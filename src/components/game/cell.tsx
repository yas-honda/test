"use client";
import { cn } from '@/lib/utils';
import React from 'react';
import { TETROMINOS } from '@/lib/tetris';

type Props = {
  tetrominoKey: keyof typeof TETROMINOS;
  isPlayer: boolean;
  isClear: boolean;
};

const Cell = ({ tetrominoKey, isPlayer, isClear }: Props) => {
  const tetrominoColorMap: Record<keyof typeof TETROMINOS, string> = {
    '0': 'bg-transparent',
    I: 'bg-tetris-cyan',
    J: 'bg-tetris-blue',
    L: 'bg-tetris-orange',
    O: 'bg-tetris-yellow',
    S: 'bg-tetris-green',
    T: 'bg-tetris-purple',
    Z: 'bg-tetris-red',
  };

  const colorClass = tetrominoColorMap[tetrominoKey] || 'bg-transparent';

  return (
    <div
      className={cn(
        'w-full aspect-square transition-colors duration-100',
        isClear
          ? 'bg-background/10'
          : `${colorClass} shadow-[inset_0_0_5px_rgba(0,0,0,0.3)]`,
        isPlayer ? 'opacity-90' : 'opacity-100',
        !isClear && 'border-t-white/20 border-l-white/20 border-r-black/30 border-b-black/30 border'
      )}
    />
  );
};

export default React.memo(Cell);
