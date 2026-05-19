import { useState, useMemo, lazy, Suspense } from 'react';
import { COURSES } from '@/data/courses';
import { CourseCard } from '@/components/CourseCard';

// Lazy-load CoursePlayer so the ~500 KB cloudinary-video-player SDK is excluded
// from the initial bundle and only fetched when the first dialog opens.
const CoursePlayer = lazy(() =>
  import('@/components/CoursePlayer').then(m => ({ default: m.CoursePlayer }))
);
import { FilterBar } from '@/components/FilterBar';
import { CloudinaryBadge } from '@/components/CloudinaryBadge';
import { HeroTransformation } from '@/components/HeroTransformation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import type { Course } from '@/types/course';
import { buttonVariants } from '@/components/ui/button';
import { Search, BookOpen, Zap, Crop, ImageIcon, Play, ScanSearch, Package } from 'lucide-react';

export default function App() {
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const [search, setSearch] = useState('');

  const categories = useMemo(() => [...new Set(COURSES.map(c => c.category))], []);

  const filtered = useMemo(
    () => COURSES.filter(c => {
      const matchCat = activeFilter === 'All' || c.category === activeFilter;
      const q = search.toLowerCase();
      const matchSearch = !q
        || c.title.toLowerCase().includes(q)
        || c.instructor.toLowerCase().includes(q)
        || c.tags.some(t => t.toLowerCase().includes(q));
      return matchCat && matchSearch;
    }),
    [activeFilter, search]
  );

  return (
    <div className="min-h-dvh flex flex-col bg-background text-foreground">

      {/* ── Nav ──────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center gap-3">

          {/* Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="size-7 rounded-lg bg-primary flex items-center justify-center">
              <BookOpen className="size-3.5 text-primary-foreground" />
            </div>
            <span className="font-heading font-extrabold text-foreground tracking-tight">CourseFlow</span>
            <Badge variant="outline" className="hidden sm:flex text-[10px] border-primary/30 text-primary px-2 py-0">
              Cloudinary
            </Badge>
          </div>

          {/* Search — grows in the middle on sm+ */}
          <div className="relative flex-1 max-w-sm hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search courses…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-9 h-9 rounded-full bg-secondary border-border/50 text-sm focus-visible:ring-primary/50"
            />
          </div>

          <nav className="ml-auto flex items-center gap-1 shrink-0">
            <a href="#courses" className={buttonVariants({ variant: 'ghost', size: 'sm', className: 'hidden md:flex text-muted-foreground hover:text-foreground' })}>
              Courses
            </a>
            <a href="#features" className={buttonVariants({ variant: 'ghost', size: 'sm', className: 'hidden md:flex text-muted-foreground hover:text-foreground' })}>
              Features
            </a>
            <Button size="sm" className="rounded-full px-4 sm:px-5 font-semibold">
              <span className="hidden sm:inline">Start Learning</span>
              <span className="sm:hidden">Start</span>
            </Button>
          </nav>
        </div>
      </header>

      <main className="flex-1 min-w-0">

        {/* ── Hero ─────────────────────────────────────────────── */}
        <section className="relative border-b border-border/60 overflow-hidden bg-linear-to-br from-background via-background to-primary/5">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_70%_40%,oklch(0.705_0.213_47.8/8%),transparent)] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

              {/* Copy */}
              <div className="animate-fade-up space-y-5 min-w-0">
                <Badge variant="outline" className="gap-2 border-primary/30 text-primary px-3 py-1">
                  <span className="size-1.5 rounded-full bg-primary animate-pulse inline-block" />
                  React + Cloudinary · Tutorial Series
                </Badge>

                <h1 className="font-heading text-[clamp(2rem,8vw,3.75rem)] font-extrabold tracking-tight leading-[1.05] text-foreground">
                  Professional<br />
                  <span className="text-primary">Video Playback</span><br />
                  in React
                </h1>

                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-lg">
                  Build a production-grade course preview player with the Cloudinary Video Player SDK.
                  Auto poster frames, seek thumbnails, adaptive quality — all with clean React patterns.
                </p>

                {/* CTAs — stack on narrow, side-by-side on wider */}
                <div className="flex flex-col min-[480px]:flex-row gap-3 pt-1">
                  <a href="#courses" className={buttonVariants({ size: 'lg', className: 'rounded-full px-7 font-bold shadow-lg shadow-primary/25 justify-center' })}>
                    Browse Courses
                  </a>
                  <a href="#features" className={buttonVariants({ variant: 'outline', size: 'lg', className: 'rounded-full px-7 border-border/60 text-foreground justify-center' })}>
                    See Features
                  </a>
                </div>

                {/* Stats — 3-column grid so they never wrap oddly */}
                <div className="grid grid-cols-3 gap-2 pt-2 sm:flex sm:flex-wrap sm:gap-8">
                  {[
                    { value: `${COURSES.length}`, label: 'Courses' },
                    { value: '110K+',              label: 'Students' },
                    { value: '4.8★',               label: 'Avg Rating' },
                  ].map(({ value, label }) => (
                    <div key={label}>
                      <p className="font-heading text-xl sm:text-2xl font-extrabold text-foreground">{value}</p>
                      <p className="text-[10px] sm:text-xs text-muted-foreground mt-0.5 uppercase tracking-widest">{label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Live transformation demo */}
              <div className="animate-fade-up min-w-0" style={{ animationDelay: '100ms' }}>
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
                  Live Demo — Cloudinary Transformations
                </p>
                <HeroTransformation />
              </div>
            </div>
          </div>
        </section>

        {/* ── Feature strip ────────────────────────────────────── */}
        <section id="features" className="border-b border-border/60 bg-secondary/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
            {/* Mobile: horizontal snap carousel; sm+: 3-col grid; lg+: 6-col grid */}
            <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1 snap-x snap-mandatory
                            sm:grid sm:grid-cols-3 sm:overflow-visible sm:pb-0
                            lg:grid-cols-6">
              {FEATURE_ITEMS.map((f, i) => (
                <Card
                  key={f.title}
                  className="border-border/60 bg-card animate-fade-up hover:border-primary/30 transition-colors
                             flex-none w-38 snap-start
                             sm:w-auto sm:flex-auto"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  <CardContent className="p-3.5 sm:p-4 flex flex-col gap-2">
                    <f.Icon className="size-4 sm:size-5 text-primary" />
                    <p className="text-xs sm:text-sm font-semibold text-foreground leading-tight">{f.title}</p>
                    <p className="text-[11px] sm:text-xs text-muted-foreground leading-snug">{f.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* ── Courses + sidebar ────────────────────────────────── */}
        <section id="courses" className="bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

            {/* Section header — title stacks above filter on mobile */}
            <div className="flex flex-col gap-3 mb-5 sm:mb-6">
              <div className="flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <h2 className="font-heading text-xl sm:text-2xl font-extrabold tracking-tight text-foreground">
                    Course Library
                  </h2>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                    {filtered.length} course{filtered.length !== 1 ? 's' : ''} available
                  </p>
                </div>
              </div>
              {/* Filter chips — full width row, scrolls on mobile */}
              <FilterBar categories={categories} active={activeFilter} onSelect={setActiveFilter} />
            </div>

            {/* Mobile search */}
            <div className="relative mb-4 sm:hidden">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search courses…"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="pl-9 rounded-full bg-secondary border-border/50"
              />
            </div>

            {/* Grid + sidebar */}
            <div className="flex gap-8 items-start">

              {/* Cards */}
              <div className="flex-1 min-w-0">
                {filtered.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 gap-4 text-muted-foreground">
                    <Search className="size-10 opacity-30" />
                    <p className="text-sm">No courses match "{search}"</p>
                    <Button variant="link" onClick={() => { setSearch(''); setActiveFilter('All'); }}>
                      Clear filters
                    </Button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                    {filtered.map((course, i) => (
                      <CourseCard
                        key={course.id}
                        course={course}
                        onPlay={setActiveCourse}
                        style={{ animationDelay: `${i * 60}ms` }}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Sticky sidebar — only on large screens */}
              <aside className="w-60 shrink-0 hidden lg:flex flex-col gap-4 sticky top-20">
                <CloudinaryBadge />
                <TechStack />
              </aside>
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer ───────────────────────────────────────────── */}
      <footer className="border-t border-border/60 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground text-center sm:text-left">Built with React 19 + Cloudinary · Tutorial project</p>
          <div className="flex items-center gap-1">
            <a href="https://cloudinary.com/documentation/cloudinary_video_player" target="_blank" rel="noreferrer"
              className="text-xs text-muted-foreground hover:text-primary transition-colors">
              Video Player Docs
            </a>
            <Separator orientation="vertical" className="h-3 mx-2 opacity-50" />
            <a href="https://cloudinary.com/documentation/react_image_transformations" target="_blank" rel="noreferrer"
              className="text-xs text-muted-foreground hover:text-primary transition-colors">
              React SDK Docs
            </a>
          </div>
        </div>
      </footer>

      {/* ── Video Player modal ───────────────────────────────── */}
      {activeCourse && (
        <Suspense fallback={null}>
          <CoursePlayer course={activeCourse} onClose={() => setActiveCourse(null)} />
        </Suspense>
      )}
    </div>
  );
}

/* ── Static data ─────────────────────────────────────────────── */

const FEATURE_ITEMS = [
  { Icon: Play,       title: 'Video Player SDK',  description: 'Full branded player & controls' },
  { Icon: ImageIcon,  title: 'Auto Poster Frame',  description: 'Smart screenshot from video' },
  { Icon: ScanSearch, title: 'Seek Thumbnails',    description: 'Sprite-based scrub preview' },
  { Icon: Zap,        title: 'Lazy Loading',       description: 'Player loads on demand' },
  { Icon: Crop,       title: 'Smart Crop',         description: 'AI gravity picks best region' },
  { Icon: Package,    title: 'f_auto / q_auto',    description: 'Optimal format & quality' },
];

function TechStack() {
  const items = [
    ['React 19',                 'useLayoutEffect · useRef'],
    ['Cloudinary Video Player',  'SDK v4 · imperative init'],
    ['@cloudinary/react',        'AdvancedImage · plugins'],
    ['@cloudinary/url-gen',      'Type-safe transformations'],
    ['Tailwind CSS v4',          '@theme · utility classes'],
    ['shadcn/ui',                'Card · Badge · Dialog · more'],
    ['TypeScript',               'Strict types throughout'],
  ];
  return (
    <Card className="border-border/60">
      <CardHeader className="pb-3 pt-4 px-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Tech Stack</p>
      </CardHeader>
      <Separator className="opacity-50" />
      <CardContent className="pt-3 pb-4 px-4 space-y-3">
        {items.map(([name, detail]) => (
          <div key={name} className="flex items-start gap-2.5">
            <span className="mt-1.5 size-1.5 rounded-full bg-primary shrink-0" />
            <div>
              <p className="text-xs font-semibold text-foreground">{name}</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">{detail}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
