// src/ai/flows/suggest-next-tetromino.ts
'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting the next tetromino in a Tetris game based on the current board state.
 *
 * - suggestNextTetromino - An async function that takes the current board state and returns a suggestion for the next tetromino.
 * - SuggestNextTetrominoInput - The input type for the suggestNextTetromino function.
 * - SuggestNextTetrominoOutput - The return type for the suggestNextTetromino function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the schema for the input
const SuggestNextTetrominoInputSchema = z.object({
  boardState: z.string().describe('A string representation of the current Tetris board state.'),
  currentTetromino: z.string().describe('A string representation of the current Tetromino.'),
});

export type SuggestNextTetrominoInput = z.infer<typeof SuggestNextTetrominoInputSchema>;

// Define the schema for the output
const SuggestNextTetrominoOutputSchema = z.object({
  suggestedTetromino: z.string().describe('The suggested next tetromino shape (I, O, T, S, Z, J, L).'),
  reasoning: z.string().describe('The reasoning behind the suggested tetromino.'),
});

export type SuggestNextTetrominoOutput = z.infer<typeof SuggestNextTetrominoOutputSchema>;

// Exported function to call the flow
export async function suggestNextTetromino(input: SuggestNextTetrominoInput): Promise<SuggestNextTetrominoOutput> {
  return suggestNextTetrominoFlow(input);
}

const suggestNextTetrominoPrompt = ai.definePrompt({
  name: 'suggestNextTetrominoPrompt',
  input: {schema: SuggestNextTetrominoInputSchema},
  output: {schema: SuggestNextTetrominoOutputSchema},
  prompt: `You are an expert Tetris player. Given the current board state and the current tetromino, suggest the next tetromino shape that would be most strategically advantageous.

Current Board State:
{{boardState}}

Current Tetromino:
{{currentTetromino}}

Consider factors such as:
- Clearing lines
- Preventing the creation of holes
- Setting up for future line clears
- Minimizing the height of the stack

Suggest the best tetromino shape (I, O, T, S, Z, J, L) and explain your reasoning.  Make sure the suggestedTetromino value is one of (I, O, T, S, Z, J, L).`,
});

// Define the Genkit flow
const suggestNextTetrominoFlow = ai.defineFlow(
  {
    name: 'suggestNextTetrominoFlow',
    inputSchema: SuggestNextTetrominoInputSchema,
    outputSchema: SuggestNextTetrominoOutputSchema,
  },
  async input => {
    const {output} = await suggestNextTetrominoPrompt(input);
    return output!;
  }
);
