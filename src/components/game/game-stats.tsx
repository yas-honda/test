"use client";

import Display from './display';
import NextPieceDisplay from './next-piece-display';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Lightbulb } from 'lucide-react';
import { Tetrominos } from '@/lib/tetris';

type Props = {
  score: number;
  rows: number;
  level: number;
  nextTetrominoKey: keyof Tetrominos;
  aiReasoning: string;
  loadingNext: boolean;
};

const GameStats = ({ score, rows, level, nextTetrominoKey, aiReasoning, loadingNext }: Props) => {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-3 gap-2">
        <Display title="Score" value={score} />
        <Display title="Rows" value={rows} />
        <Display title="Level" value={level} />
      </div>
      <NextPieceDisplay tetrominoKey={nextTetrominoKey} isLoading={loadingNext} />
      <Card className="bg-card/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Lightbulb className="w-5 h-5 text-accent" />
            AI Suggestion
          </CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription>{aiReasoning}</CardDescription>
        </CardContent>
      </Card>
    </div>
  );
};

export default GameStats;
