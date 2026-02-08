import { Textarea } from '@/components/ui/textarea';
import { FileCode } from 'lucide-react';

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  isReadOnly?: boolean;
}

export function CodeEditor({ value, onChange, isReadOnly = false }: CodeEditorProps) {
  return (
    <div className="flex-1 flex flex-col gap-2 min-h-[300px]">
        <div className="flex items-center gap-2">
            <FileCode className="h-5 w-5 text-primary"/>
            <h2 className="text-lg font-semibold font-headline">Code Editor</h2>
        </div>
        <div className="flex-1 relative rounded-md border border-border bg-card">
            <Textarea
                placeholder="Your script will appear here. Start by generating one with AI or choosing a template."
                className="absolute inset-0 w-full h-full resize-none border-0 bg-transparent p-4 font-code text-base text-gray-300 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                readOnly={isReadOnly}
            />
        </div>
    </div>
  );
}
