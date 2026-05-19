import { AdvancedImage, lazyload, placeholder, responsive } from '@cloudinary/react';
import { fill } from '@cloudinary/url-gen/actions/resize';
import { autoGravity } from '@cloudinary/url-gen/qualifiers/gravity';
import { format, quality } from '@cloudinary/url-gen/actions/delivery';
import { auto as autoFmt } from '@cloudinary/url-gen/qualifiers/format';
import { auto as autoQual } from '@cloudinary/url-gen/qualifiers/quality';
import { cld } from '@/lib/cloudinary';

interface CloudinaryImageProps {
  publicId: string;
  width: number;
  height: number;
  alt: string;
  className?: string;
}

/**
 * Delivers an auto-formatted, auto-quality, smart-cropped Cloudinary image.
 * Uses responsive srcset + lazy loading + blur placeholder out of the box.
 */
export function CloudinaryImage({ publicId, width, height, alt, className }: CloudinaryImageProps) {
  const img = cld
    .image(publicId)
    .resize(fill().width(width).height(height).gravity(autoGravity()))
    .delivery(format(autoFmt()))
    .delivery(quality(autoQual()));

  return (
    <AdvancedImage
      cldImg={img}
      alt={alt}
      className={className}
      plugins={[lazyload(), placeholder({ mode: 'blur' }), responsive({ steps: 200 })]}
    />
  );
}
