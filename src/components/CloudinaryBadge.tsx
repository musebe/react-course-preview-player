import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

const FEATURES = [
  'f_auto — Auto format',
  'q_auto — Auto quality',
  'g_auto — Smart crop',
  'Lazy loading',
  'Blur placeholder',
  'Responsive srcset',
];

/** Sidebar card showing active Cloudinary features — great for tutorial visibility */
export function CloudinaryBadge() {
  return (
    <Card className="border-primary/20 bg-primary/5">
      <CardHeader className="pb-3 pt-4 px-4">
        <div className="flex items-center gap-3">
          <div className="size-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
              <path d="M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">Cloudinary Active</p>
            <p className="text-xs text-muted-foreground">Delivering all media</p>
          </div>
        </div>
      </CardHeader>
      <Separator className="opacity-20" />
      <CardContent className="pt-3 pb-4 px-4">
        <ul className="space-y-2">
          {FEATURES.map(f => (
            <li key={f} className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-primary shrink-0" />
              <span className="text-xs text-muted-foreground">{f}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
