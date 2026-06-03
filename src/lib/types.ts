export interface LessonMeta {
  slug: string;
  title: string;
  track: string;
  order: number;
  tags: string[];
  starter: string;
  solution: string;
  body: string;
}

export interface Track {
  name: string;
  slug: string;
  lessons: LessonMeta[];
}
