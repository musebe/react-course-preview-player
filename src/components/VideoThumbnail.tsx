import { CLOUD_NAME } from '@/lib/cloudinary';

interface VideoThumbnailProps {
  publicId: string;
  /** Cloudinary version string — include when the public_id path starts with
   *  characters that look like a transformation param (e.g. "cld_...").
   *  The version acts as a separator so the URL parser knows where the
   *  public_id begins: .../transforms/v{version}/{publicId}.jpg */
  version?: string;
  alt: string;
  className?: string;
}

/**
 * Generates a video-derived thumbnail using Cloudinary's frame-extraction:
 * - so_2          — grab the frame at 2 s (reliable across all video types)
 * - c_fill/g_auto — smart-crop to 16:9 keeping the main subject
 * - f_jpg/q_auto  — optimal JPEG at auto quality
 *
 * Appending .jpg to a /video/upload/ URL tells Cloudinary to return
 * a single frame as an image instead of the video.
 */
export function VideoThumbnail({ publicId, version, alt, className }: VideoThumbnailProps) {
  const versionSegment = version ? `v${version}/` : '';
  const src =
    `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/` +
    `so_2,c_fill,w_640,h_360,g_auto/f_jpg,q_auto/` +
    `${versionSegment}${publicId}.jpg`;

  return (
    <img
      src={src}
      alt={alt}
      width={640}
      height={360}
      loading="lazy"
      decoding="async"
      className={className}
    />
  );
}
