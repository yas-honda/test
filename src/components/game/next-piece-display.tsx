"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TETROMINOS, Tetrominos, TetrominoShape } from '@/lib/tetris';
import { Skeleton } from '@/components/ui/skeleton';
import Cell from './cell';

type Props = {
  tetrominoKey: keyof Tetrominos;
  isLoading: boolean;
};

const NextPieceDisplay = ({ tetrominoKey, isLoading }: Props) => {
  const tetromino = TETROMINOS[tetrominoKey];
  const shape = tetromino ? tetromino.shape : TETROMINOS['0'].shape;
  const color = tetromino ? tetromino.color : '0, 0, 0';
  
  // Create a 4x4 grid for display consistency
  const grid: (string|number)[][] = Array(4).fill(0).map(() => Array(4).fill(0));

  if (shape && shape.length > 0) {
    const shapeHeight = shape.length;
    const shapeWidth = shape[0].length;
    const yOffset = Math.floor((4 - shapeHeight) / 2);
    const xOffset = Math.floor((4 - shapeWidth) / 2);

    shape.forEach((row, y) => {
      row.forEach((cell, x) => {
        if (cell !== 0) {
          if(grid[y + yOffset] && grid[y + yOffset][x + xOffset] !== undefined)
          grid[y + yOffset][x + xOffset] = cell;
        }
      });
    });
  }


  return (
    <Card className="bg-card/50">
      <CardHeader className="pb-2">
        <CardTitle className="text-base text-muted-foreground font-medium">Next Piece</CardTitle>
      </CardHeader>
      <CardContent className="flex items-center justify-center p-4">
        {isLoading ? (
          <div className="grid grid-cols-4 gap-px w-20 h-20">
            {Array(16).fill(0).map((_, i) => <Skeleton key={i} className="w-full h-full" />)}
          </div>
        ) : (
          <div
            className="grid gap-px"
            style={{
              gridTemplateColumns: `repeat(4, 1fr)`,
              width: '80px',
              height: '80px',
            }}
          >
            {grid.map((row, y) =>
              row.map((cellValue, x) => (
                <Cell
                  key={`${y}-${x}`}
                  isClear={cellValue === 0}
                  isPlayer={false}
                  color={cellValue !== 0 ? color : '0,0,0'}
                />
              ))
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default NextPieceDisplay;
