import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import type { Chapter } from '@/types/course';
import { formatDuration } from '@/lib/utils';

interface ChapterListProps {
  chapters: Chapter[];
}

/** Chapter sidebar — ScrollArea keeps it at fixed height with native-looking scroll */
export function ChapterList({ chapters }: ChapterListProps) {
  return (
    <div className="flex flex-col h-full bg-card">
      <div className="flex items-center justify-between px-4 py-3 shrink-0">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Chapters
        </p>
        <span className="text-xs text-muted-foreground tabular-nums">{chapters.length}</span>
      </div>
      <Separator />
      <ScrollArea className="flex-1 min-h-0">
        <ol className="p-2 space-y-0.5">
          {chapters.map((ch, i) => (
            <li key={ch.title}>
              <button className="w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-accent transition-colors group">
                <span className="text-[11px] font-mono text-muted-foreground w-5 text-center shrink-0 group-hover:text-primary transition-colors">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="flex-1 text-sm text-muted-foreground group-hover:text-foreground transition-colors truncate">
                  {ch.title}
                </span>
                <span className="text-[11px] font-mono text-muted-foreground shrink-0">
                  {formatDuration(ch.startTime)}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </ScrollArea>
    </div>
  );
}
