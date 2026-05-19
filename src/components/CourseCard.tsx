import type { Course } from '@/types/course';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { VideoThumbnail } from '@/components/VideoThumbnail';
import { formatDuration } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { PlayCircle, Star, Clock } from 'lucide-react';

interface CourseCardProps {
  course: Course;
  onPlay: (course: Course) => void;
  style?: React.CSSProperties;
}

const LEVEL_VARIANT: Record<Course['level'], 'default' | 'secondary' | 'destructive' | 'outline'> = {
  Beginner:     'secondary',
  Intermediate: 'outline',
  Advanced:     'destructive',
};

/**
 * Course card — showcases:
 * - Cloudinary AdvancedImage: f_auto, q_auto, g_auto (smart crop), lazy load, blur placeholder
 * - shadcn Card, Badge for semantic UI
 * - Hover overlay with animated play button
 */
export function CourseCard({ course, onPlay, style }: CourseCardProps) {
  return (
    <Card
      className={cn(
        'group overflow-hidden cursor-pointer border-border/60',
        'hover:border-primary/40 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10',
        'transition-all duration-300 animate-fade-up flex flex-col'
      )}
      style={style}
      onClick={() => onPlay(course)}
      onKeyDown={e => e.key === 'Enter' && onPlay(course)}
      role="button"
      tabIndex={0}
      aria-label={`Preview ${course.title}`}
    >
      {/* Thumbnail */}
      <div className="relative overflow-hidden bg-muted" style={{ aspectRatio: '16/9' }}>
        <VideoThumbnail
          publicId={course.videoPublicId}
          version={course.videoVersion}
          alt={`${course.title} thumbnail`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />

        {/* Hover play overlay */}
        <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
          <div className="relative">
            <span className="absolute inset-0 rounded-full bg-primary/30 animate-ping" />
            <div className="relative size-14 rounded-full bg-primary flex items-center justify-center shadow-xl shadow-primary/40">
              <PlayCircle className="size-7 text-primary-foreground fill-primary-foreground" strokeWidth={0} />
            </div>
          </div>
        </div>

        {/* Duration */}
        <div className="absolute bottom-2 right-2 flex items-center gap-1 bg-background/80 backdrop-blur-sm text-foreground text-xs font-mono px-2 py-0.5 rounded-md">
          <Clock className="size-3" />
          {formatDuration(course.duration)}
        </div>

        {/* Level */}
        <div className="absolute top-2 left-2">
          <Badge variant={LEVEL_VARIANT[course.level]} className="text-[11px] font-medium">
            {course.level}
          </Badge>
        </div>
      </div>

      {/* Body */}
      <CardContent className="flex flex-col gap-1.5 p-4 flex-1">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
          {course.category}
        </p>
        <h3 className="text-sm font-semibold text-foreground leading-snug line-clamp-2 group-hover:text-primary transition-colors">
          {course.title}
        </h3>
        <p className="text-xs text-muted-foreground mt-auto pt-1">by {course.instructor}</p>
      </CardContent>

      <CardFooter className="px-4 py-3 border-t border-border/50 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Star className="size-3.5 fill-primary text-primary" />
          <span className="text-sm font-semibold tabular-nums">{course.rating}</span>
          <span className="text-xs text-muted-foreground">({course.students.toLocaleString()})</span>
        </div>
        <span className="text-xs font-medium text-primary flex items-center gap-1">
          Preview
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-0.5">
            <path d="M2.5 6h7M6.5 3l3 3-3 3" />
          </svg>
        </span>
      </CardFooter>
    </Card>
  );
}
