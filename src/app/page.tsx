'use client';

import { useState } from 'react';
import { Header } from '@/components/header';
import { LeftPanel } from '@/components/left-panel';
import { RightPanel } from '@/components/right-panel';
import { AIPromptForm } from '@/components/ai-prompt-form';
import { CodeEditor } from '@/components/code-editor';
import { generateScript, summarizeScript } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  const [code, setCode] = useState('');
  const [summary, setSummary] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async (prompt: string) => {
    if (!prompt) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please enter a prompt to generate a script.',
      });
      return;
    }
    setIsGenerating(true);
    setCode('');
    try {
      const generatedCode = await generateScript(prompt);
      setCode(generatedCode);
      toast({
        title: 'Success',
        description: 'Script generated successfully!',
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Generation Failed',
        description:
          error instanceof Error ? error.message : 'An unknown error occurred.',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSummarize = async () => {
    if (!code) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'There is no code to summarize.',
      });
      return;
    }
    setIsSummarizing(true);
    setSummary('Summarizing...');
    try {
      const summarizedText = await summarizeScript(code);
      setSummary(summarizedText);
    } catch (error) {
      console.error(error);
      setSummary('Failed to generate summary.');
      toast({
        variant: 'destructive',
        title: 'Summarization Failed',
        description:
          error instanceof Error ? error.message : 'An unknown error occurred.',
      });
    } finally {
      setIsSummarizing(false);
    }
  };

  const handleTemplateSelect = (templateCode: string) => {
    setCode(templateCode);
    setSummary('');
    toast({
      title: 'Template Loaded',
      description: 'The script template has been loaded into the editor.',
    });
  };

  return (
    <div className="flex flex-col h-screen bg-background text-foreground font-body">
      <Header />
      <div className="flex flex-1 border-t border-border overflow-hidden">
        <LeftPanel onTemplateSelect={handleTemplateSelect} />
        <Separator orientation="vertical" />
        <main className="flex-1 flex flex-col p-4 md:p-6 gap-6 overflow-y-auto">
          <AIPromptForm onGenerate={handleGenerate} isLoading={isGenerating} />
          <CodeEditor
            value={isGenerating ? 'Generating script...' : code}
            onChange={setCode}
            isReadOnly={isGenerating}
          />
        </main>
        <Separator orientation="vertical" />
        <RightPanel
          code={code}
          summary={summary}
          onSummarize={handleSummarize}
          isLoadingSummary={isSummarizing}
        />
      </div>
    </div>
  );
}
