import { useRef, useEffect, useState, useCallback } from 'react';
import { videoPlayer } from 'cloudinary-video-player';
import 'cloudinary-video-player/cld-video-player.min.css';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { ChapterList } from '@/components/ChapterList';
import type { Course } from '@/types/course';
import { cn } from '@/lib/utils';
import { CLOUD_NAME } from '@/lib/cloudinary';

interface CoursePlayerProps {
  course: Course;
  onClose: () => void;
}

type PlayerState = 'loading' | 'ready' | 'error';

const LEVEL_VARIANT: Record<Course['level'], 'default' | 'secondary' | 'destructive' | 'outline'> = {
  Beginner:     'secondary',
  Intermediate: 'outline',
  Advanced:     'destructive',
};

export function CoursePlayer({ course, onClose }: CoursePlayerProps) {
  // Callback ref: React calls this with the DOM element the instant the dialog
  // portal attaches the div — triggering a state update that re-runs useEffect.
  // A plain useRef never re-triggers effects, so containerRef was always null.
  const [container, setContainer] = useState<HTMLDivElement | null>(null);
  const containerRef = useCallback((node: HTMLDivElement | null) => {
    setContainer(node);
  }, []);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const playerRef = useRef<any>(null);
  const videoElRef = useRef<HTMLVideoElement | null>(null);
  const [playerState, setPlayerState] = useState<PlayerState>('loading');

  useEffect(() => {
    if (!container) return;

    let destroyed = false;

    // One RAF lets the dialog finish its entry animation before the SDK touches the DOM
    const rafId = requestAnimationFrame(() => {
      if (destroyed) return;

      const el = document.createElement('video');
      el.id = `cld-player-${course.id}`;
      el.className = 'cld-video-player cld-fluid';
      videoElRef.current = el;
      container.appendChild(el);

      // cld_video_upload/ paths: HLS/seek transforms prepended before the publicId
      // trigger Cloudinary's URL parser to misread `cld` as a transform param → 400.
      // Version anchoring (v{digits}/) fixes poster; force MP4 avoids HLS manifests.
      const useVersionedPath = !!course.videoVersion;
      const vSeg = course.videoVersion ? `v${course.videoVersion}/` : '';
      const posterSrc =
        `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/` +
        `so_2,c_fill,w_1280,h_720,g_auto/f_jpg,q_auto/` +
        `${vSeg}${course.videoPublicId}.jpg`;

      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const player = (videoPlayer as any)(el, {
          cloudName: CLOUD_NAME,
          secure: true,
          controls: true,
          fluid: true,
          seekThumbnails: !useVersionedPath,
          qualitySelector: !useVersionedPath,
          skin: 'dark',
          playbackRates: [0.5, 0.75, 1, 1.25, 1.5, 2],
        });

        player.source({
          publicId: course.videoPublicId,
          info: { title: course.title },
          ...(useVersionedPath && { sourceTypes: ['mp4'] }),
        });

        // Set poster directly on the <video> element — SDK's posterOptions would
        // prepend so_2 without a version anchor, causing 400 for cld_video_upload/ paths
        el.poster = posterSrc;

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (player as any).on('ready', () => { if (!destroyed) setPlayerState('ready'); });
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (player as any).on('error', () => { if (!destroyed) setPlayerState('error'); });

        playerRef.current = player;
      } catch (err) {
        console.error('Player init failed', err);
        queueMicrotask(() => { if (!destroyed) setPlayerState('error'); });
      }
    });

    return () => {
      destroyed = true;
      cancelAnimationFrame(rafId);
      if (playerRef.current) {
        try { playerRef.current.dispose(); } catch { /* SDK may already be gone */ }
        playerRef.current = null;
      }
      const el = videoElRef.current;
      if (el?.parentNode) el.parentNode.removeChild(el);
      videoElRef.current = null;
    };
  }, [container, course.id, course.videoPublicId, course.title, course.videoVersion]);

  return (
    <Dialog open onOpenChange={open => !open && onClose()}>
      {/*
        Mobile:  full-screen, no rounded corners, no ring
        Desktop: centered modal, rounded, with ring
      */}
      <DialogContent
        className={cn(
          'w-full p-0 gap-0 overflow-y-auto',
          'max-h-dvh rounded-none ring-0 border-0',
          'sm:max-h-[90dvh] sm:rounded-xl sm:ring-1 sm:border-border/60',
        )}
        style={{ maxWidth: 'min(80rem, 100vw)' }}
      >
        {/* Header */}
        <DialogHeader className="px-4 pt-4 pb-3 sm:px-6 sm:pt-5 sm:pb-4 border-b border-border/50 shrink-0">
          <div className="flex items-start gap-3 pr-8">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                <Badge variant="outline" className="text-[11px] text-primary border-primary/40">
                  {course.category}
                </Badge>
                <Badge variant={LEVEL_VARIANT[course.level]} className="text-[11px]">
                  {course.level}
                </Badge>
              </div>
              <DialogTitle className="text-base sm:text-lg font-bold leading-snug text-foreground truncate">
                {course.title}
              </DialogTitle>
              <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">by {course.instructor}</p>
            </div>
          </div>
        </DialogHeader>

        {/* Player + chapters */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_260px]">
          {/* Video — aspect-video gives it height before the SDK initializes */}
          <div className="relative bg-black aspect-video">
            {playerState === 'loading' && (
              <div className="absolute inset-0 z-10">
                <Skeleton className="w-full h-full rounded-none" />
              </div>
            )}
            {playerState === 'error' && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-card">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-muted-foreground">
                  <circle cx="12" cy="12" r="10" /><path d="M12 8v4M12 16h.01" />
                </svg>
                <p className="text-sm text-muted-foreground">Video failed to load</p>
              </div>
            )}
            <div ref={containerRef} className="w-full h-full" />
          </div>

          {/* Chapters sidebar — desktop only */}
          <div className={cn('border-l border-border/50 overflow-y-auto', 'hidden md:flex flex-col')}>
            <ChapterList chapters={course.chapters} />
          </div>
        </div>

        {/* Footer — about + features */}
        <div className="border-t border-border/50 grid grid-cols-1 sm:grid-cols-2">
          <div className="p-4 sm:p-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">About</p>
            <p className="text-sm text-muted-foreground leading-relaxed">{course.description}</p>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {course.tags.map(tag => (
                <Badge key={tag} variant="secondary" className="text-xs font-normal">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          <Separator orientation="vertical" className="hidden sm:block opacity-50" />

          <div className="p-4 sm:p-5 border-t sm:border-t-0 border-border/40">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">
              Cloudinary features
            </p>
            <ul className="space-y-2">
              {PLAYER_FEATURES.map(([feat, desc]) => (
                <li key={feat} className="flex items-start gap-2 text-sm">
                  <span className="mt-1 size-3.5 rounded-full bg-primary/15 text-primary flex items-center justify-center shrink-0 text-[9px] font-bold">✓</span>
                  <span className="text-muted-foreground">
                    <strong className="text-foreground font-medium">{feat}</strong> — {desc}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

const PLAYER_FEATURES: [string, string][] = [
  ['Video Player SDK', 'Full branded player, not plain HTML5'],
  ['Auto Poster Frame', 'so_2 frame at 2 s, version-anchored for all paths'],
  ['Seek Thumbnails', 'Storyboard sprite where Cloudinary path is unambiguous'],
  ['Adaptive Quality', 'qualitySelector picks best bitrate'],
  ['Playback Rates', '0.5× – 2× speed built-in'],
];
