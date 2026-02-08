'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Download, Sparkles, Loader2 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';

interface RightPanelProps {
  code: string;
  summary: string;
  isLoadingSummary: boolean;
  onSummarize: () => Promise<void>;
}

export function RightPanel({
  code,
  summary,
  isLoadingSummary,
  onSummarize,
}: RightPanelProps) {
  const [format, setFormat] = useState('txt');

  const handleExport = () => {
    if (!code) return;
    const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `script.${format}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <aside className="hidden w-80 flex-col bg-card p-4 lg:flex gap-6">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-semibold font-headline">AI Analysis</h2>
        </div>
        <Button onClick={onSummarize} disabled={isLoadingSummary || !code} className="w-full">
          {isLoadingSummary ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          Summarize Payload
        </Button>
        <Textarea
          readOnly
          value={summary}
          className="mt-2 h-48 resize-none font-sans text-sm"
          placeholder="Click 'Summarize Payload' to generate a brief explanation of the code's function and potential impact."
        />
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 mb-2">
          <Download className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-semibold font-headline">Export Script</h2>
        </div>
        <div className="space-y-2">
            <Label htmlFor="format-select">File Format</Label>
            <Select value={format} onValueChange={setFormat}>
                <SelectTrigger id="format-select">
                    <SelectValue placeholder="Select format" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="txt">.txt (Text)</SelectItem>
                    <SelectItem value="bin">.bin (Binary) - Not Implemented</SelectItem>
                    <SelectItem value="duck">.duck (DuckyScript)</SelectItem>
                </SelectContent>
            </Select>
        </div>
        <Button onClick={handleExport} disabled={!code} className="mt-2 w-full">
          <Download className="mr-2 h-4 w-4" />
          Export File
        </Button>
      </div>
    </aside>
  );
}
