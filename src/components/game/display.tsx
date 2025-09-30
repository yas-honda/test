"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type Props = {
  title: string;
  value: string | number;
};

const Display = ({ title, value }: Props) => (
  <Card className="bg-card/50">
    <CardHeader className="p-3 pb-0">
      <CardTitle className="text-sm font-normal text-muted-foreground">{title}</CardTitle>
    </CardHeader>
    <CardContent className="p-3 pt-1">
        <p className="text-2xl font-bold text-primary">{value}</p>
    </CardContent>
  </Card>
);

export default Display;
