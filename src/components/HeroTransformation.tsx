import { useState } from 'react';
import { AdvancedImage, placeholder } from '@cloudinary/react';
import { fill, thumbnail } from '@cloudinary/url-gen/actions/resize';
import { autoGravity, focusOn } from '@cloudinary/url-gen/qualifiers/gravity';
import { FocusOn } from '@cloudinary/url-gen/qualifiers/focusOn';
import { format, quality } from '@cloudinary/url-gen/actions/delivery';
import { auto as autoFmt } from '@cloudinary/url-gen/qualifiers/format';
import { auto as autoQual } from '@cloudinary/url-gen/qualifiers/quality';
import { sepia } from '@cloudinary/url-gen/actions/effect';
import { cld } from '@/lib/cloudinary';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

type TransformId = 'original' | 'smart-crop' | 'face' | 'sepia' | 'thumb';

const DEMOS: { id: TransformId; label: string; code: string; description: string }[] = [
  { id: 'original',   label: 'Original',   code: 'f_auto,q_auto',    description: 'Auto format + quality — zero extra params' },
  { id: 'smart-crop', label: 'Smart Crop',  code: 'c_fill,g_auto',   description: 'AI picks the most interesting region' },
  { id: 'face',       label: 'Face Focus',  code: 'g_face',          description: 'Centers on detected faces' },
  { id: 'sepia',      label: 'Sepia',       code: 'e_sepia',         description: 'Artistic filter applied server-side' },
  { id: 'thumb',      label: 'Thumbnail',   code: 'c_thumb,g_face',  description: 'Tight face-aware crop' },
];

/**
 * Interactive Cloudinary transformation switcher.
 * Shows beginners how the URL-Gen SDK chains resize + effect + delivery.
 */
export function HeroTransformation() {
  const [active, setActive] = useState<TransformId>('original');

  function buildImage(id: TransformId) {
    const base = cld.image('main-sample');
    switch (id) {
      case 'original':
        return base.delivery(format(autoFmt())).delivery(quality(autoQual()));
      case 'smart-crop':
        return base
          .resize(fill().width(640).height(400).gravity(autoGravity()))
          .delivery(format(autoFmt())).delivery(quality(autoQual()));
      case 'face':
        return base
          .resize(fill().width(640).height(400).gravity(focusOn(FocusOn.faces())))
          .delivery(format(autoFmt())).delivery(quality(autoQual()));
      case 'sepia':
        return base
          .resize(fill().width(640).height(400).gravity(autoGravity()))
          .effect(sepia())
          .delivery(format(autoFmt())).delivery(quality(autoQual()));
      case 'thumb':
        return base
          .resize(thumbnail().width(640).height(400).gravity(focusOn(FocusOn.faces())))
          .delivery(format(autoFmt())).delivery(quality(autoQual()));
    }
  }

  const current = DEMOS.find(d => d.id === active)!;

  return (
    <Card className="overflow-hidden border-border/60">
      {/* Image preview */}
      <div className="relative bg-muted" style={{ aspectRatio: '16/10' }}>
        <AdvancedImage
          key={active}
          cldImg={buildImage(active)}
          alt="Cloudinary transformation demo"
          className="w-full h-full object-cover animate-fade-in"
          plugins={[placeholder({ mode: 'blur' })]}
        />

        {/* Info overlay */}
        <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2">
          <div className="rounded-xl bg-background/85 backdrop-blur-sm px-3 py-2 space-y-0.5">
            <p className="text-sm font-semibold text-foreground">{current.label}</p>
            <p className="text-xs text-muted-foreground">{current.description}</p>
          </div>
          <Badge variant="outline" className="font-mono text-[11px] border-primary/40 text-primary bg-primary/10 shrink-0">
            {current.code}
          </Badge>
        </div>
      </div>

      {/* Transform controls */}
      <div className="flex flex-wrap gap-1.5 p-3 border-t border-border/50 bg-card">
        {DEMOS.map(d => (
          <Button
            key={d.id}
            size="sm"
            variant={active === d.id ? 'default' : 'ghost'}
            onClick={() => setActive(d.id)}
            className={cn(
              'rounded-full h-7 px-3 text-xs',
              active !== d.id && 'text-muted-foreground hover:text-foreground'
            )}
          >
            {d.label}
          </Button>
        ))}
      </div>
    </Card>
  );
}
