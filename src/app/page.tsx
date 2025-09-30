import BlockDropGame from '@/components/block-drop-game';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4 md:p-8 lg:p-12">
      <div className="text-center mb-8">
        <h1 className="text-5xl font-headline font-bold text-primary tracking-tight">Block Drop</h1>
        <p className="text-muted-foreground mt-2">A modern twist on the classic puzzle game, with an AI assistant.</p>
      </div>
      <BlockDropGame />
    </main>
  );
}
