import { Cloudinary } from '@cloudinary/url-gen';
import { fill, thumbnail, scale } from '@cloudinary/url-gen/actions/resize';
import { format, quality } from '@cloudinary/url-gen/actions/delivery';
import { auto as autoFmt } from '@cloudinary/url-gen/qualifiers/format';
import { auto as autoQual } from '@cloudinary/url-gen/qualifiers/quality';
import { autoGravity, focusOn } from '@cloudinary/url-gen/qualifiers/gravity';
import { FocusOn } from '@cloudinary/url-gen/qualifiers/focusOn';

export const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;

/** Single Cloudinary instance — share across the whole app */
export const cld = new Cloudinary({
  cloud: { cloudName: CLOUD_NAME },
  url: { secure: true },
});

export { fill, thumbnail, scale, format, quality, autoFmt, autoQual, autoGravity, focusOn, FocusOn };
