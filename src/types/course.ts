export interface Chapter {
  title: string;
  /** start time in seconds */
  startTime: number;
  duration: number;
}

export interface Course {
  id: string;
  title: string;
  instructor: string;
  /** Cloudinary public_id of the video — thumbnail auto-derived via so_2 */
  videoPublicId: string;
  /** Cloudinary version string — required when the public_id path looks like a
   *  transformation parameter (e.g. starts with "cld_") so the URL parser can
   *  tell where transformations end and the public_id begins */
  videoVersion?: string;
  /** Total duration in seconds */
  duration: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
  rating: number;
  students: number;
  description: string;
  chapters: Chapter[];
  tags: string[];
}
