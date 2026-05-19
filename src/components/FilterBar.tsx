import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface FilterBarProps {
  categories: string[];
  active: string;
  onSelect: (cat: string) => void;
}

export function FilterBar({ categories, active, onSelect }: FilterBarProps) {
  return (
    <div className="flex gap-1.5 overflow-x-auto scrollbar-hide pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0">
      {['All', ...categories].map(cat => (
        <Button
          key={cat}
          size="sm"
          variant={active === cat ? 'default' : 'outline'}
          onClick={() => onSelect(cat)}
          className={cn(
            'rounded-full h-8 px-4 text-xs font-medium transition-all shrink-0',
            active !== cat && 'text-muted-foreground hover:text-foreground'
          )}
        >
          {cat}
        </Button>
      ))}
    </div>
  );
}
