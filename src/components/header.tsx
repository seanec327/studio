import { Terminal } from 'lucide-react';

export function Header() {
  return (
    <header className="flex h-16 shrink-0 items-center px-4 md:px-6">
      <div className="flex items-center gap-3">
        <Terminal className="h-8 w-8 text-primary" />
        <h1 className="text-2xl font-bold font-headline tracking-tight text-gray-100">
          CyberForge AI
        </h1>
      </div>
    </header>
  );
}
