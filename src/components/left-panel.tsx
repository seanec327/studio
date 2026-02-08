import { templates } from '@/lib/templates';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { BookCopy, FileCode } from 'lucide-react';

interface LeftPanelProps {
  onTemplateSelect: (code: string) => void;
}

export function LeftPanel({ onTemplateSelect }: LeftPanelProps) {
  return (
    <aside className="hidden w-80 flex-col bg-card p-4 md:flex">
      <div className="flex items-center gap-2 mb-4">
        <BookCopy className="h-5 w-5 text-primary" />
        <h2 className="text-lg font-semibold font-headline">Template Library</h2>
      </div>
      <ScrollArea className="flex-1">
        <div className="space-y-2 pr-4">
          {templates.map((template) => (
            <div
              key={template.id}
              className="group rounded-lg border border-border p-3 transition-colors hover:bg-muted/50"
            >
              <h3 className="font-semibold text-sm text-foreground">
                {template.name}
              </h3>
              <p className="text-xs text-muted-foreground mt-1 mb-3">
                {template.description}
              </p>
              <Button
                variant="outline"
                size="sm"
                className="w-full gap-2 group-hover:border-primary/50 group-hover:text-primary"
                onClick={() => onTemplateSelect(template.code)}
              >
                <FileCode className="h-4 w-4" />
                Load Template
              </Button>
            </div>
          ))}
        </div>
      </ScrollArea>
    </aside>
  );
}
