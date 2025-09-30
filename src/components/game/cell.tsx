"use client";
import { cn } from '@/lib/utils';
import React from 'react';

type Props = {
  color: string;
  isPlayer: boolean;
  isClear: boolean;
};

const Cell = ({ color, isPlayer, isClear }: Props) => {
  const cellStyle = {
    '--cell-color': color,
  } as React.CSSProperties;

  return (
    <div
      style={cellStyle}
      className={cn(
        'w-full aspect-square transition-colors duration-100',
        isClear
          ? 'bg-background/10'
          : 'bg-[hsl(var(--cell-color))] shadow-[inset_0_0_5px_rgba(0,0,0,0.3)]',
        isPlayer ? 'opacity-90' : 'opacity-100',
        !isClear && 'border-t-white/20 border-l-white/20 border-r-black/30 border-b-black/30 border'
      )}
    />
  );
};

export default React.memo(Cell);
