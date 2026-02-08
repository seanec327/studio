'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Bot, Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface AIPromptFormProps {
  onGenerate: (prompt: string) => void;
  isLoading: boolean;
}

export function AIPromptForm({ onGenerate, isLoading }: AIPromptFormProps) {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate(prompt);
  };

  return (
    <Card>
        <CardHeader>
            <div className="flex items-start gap-4">
                <Bot className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
                <div>
                    <CardTitle className="font-headline text-xl">AI Script Generation</CardTitle>
                    <CardDescription>
                    Describe the script you want to create. Be specific for the best results.
                    </CardDescription>
                </div>
            </div>
        </CardHeader>
        <CardContent>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Textarea
                placeholder="e.g., 'A Rubber Ducky script that opens Chrome and navigates to google.com, then types a search query.'"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="min-h-[80px]"
                disabled={isLoading}
            />
            <Button type="submit" disabled={isLoading || !prompt} className="self-end">
                {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                <Bot className="mr-2 h-4 w-4" />
                )}
                Generate Script
            </Button>
            </form>
        </CardContent>
    </Card>
  );
}
