import type { LessonMeta, Track } from './types';

const modules = import.meta.glob('/src/content/**/*.md', {
  query: '?raw',
  eager: true,
  import: 'default',
}) as Record<string, string>;

function parseFrontmatter(raw: string): { data: Record<string, any>; body: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { data: {}, body: raw };

  const yaml = match[1];
  const body = match[2];
  const data: Record<string, any> = {};

  let key = '';
  let value: any = '';
  let inMultiline = false;
  let multilineKey = '';
  let lines: string[] = [];

  for (const line of yaml.split(/\r?\n/)) {
    if (inMultiline) {
      if (/^\s{2}/.test(line) || line === '') {
        lines.push(line.replace(/^\s{2}/, ''));
        continue;
      }
      data[multilineKey] = lines.join('\n').trim();
      inMultiline = false;
      lines = [];
    }

    const kvMatch = line.match(/^(\w+):\s*(.*)$/);
    if (!kvMatch) continue;

    key = kvMatch[1];
    value = kvMatch[2].trim();

    if (value === '|') {
      inMultiline = true;
      multilineKey = key;
      lines = [];
    } else if (value.startsWith('[') && value.endsWith(']')) {
      data[key] = value.slice(1, -1).split(',').map(s => s.trim().replace(/['"]/g, ''));
    } else if (/^\d+$/.test(value)) {
      data[key] = Number(value);
    } else {
      data[key] = value.replace(/^['"]|['"]$/g, '');
    }
  }

  if (inMultiline) {
    data[multilineKey] = lines.join('\n').trim();
  }

  return { data, body };
}

function slugFromPath(path: string): string {
  return path
    .replace('/src/content/', '')
    .replace('.md', '');
}

function trackFromSlug(slug: string): string {
  return slug.split('/')[0];
}

export function loadLessons(): LessonMeta[] {
  const lessons: LessonMeta[] = [];

  for (const [path, raw] of Object.entries(modules)) {
    const { data, body } = parseFrontmatter(raw);
    const slug = slugFromPath(path);

    lessons.push({
      slug,
      title: data.title ?? slug,
      track: data.track ?? trackFromSlug(slug),
      order: data.order ?? 0,
      tags: data.tags ?? [],
      starter: data.starter ?? '',
      solution: data.solution ?? '',
      body,
    });
  }

  return lessons.sort((a, b) => {
    if (a.track !== b.track) return a.track.localeCompare(b.track);
    return a.order - b.order;
  });
}

export function buildTracks(lessons: LessonMeta[]): Track[] {
  const map = new Map<string, LessonMeta[]>();

  for (const lesson of lessons) {
    const existing = map.get(lesson.track) ?? [];
    existing.push(lesson);
    map.set(lesson.track, existing);
  }

  const order = ['foundations', 'intermediate', 'advanced', 'patterns'];
  const tracks: Track[] = [];

  for (const slug of order) {
    const trackLessons = map.get(slug);
    if (trackLessons) {
      tracks.push({
        name: slug.charAt(0).toUpperCase() + slug.slice(1),
        slug,
        lessons: trackLessons,
      });
    }
  }

  return tracks;
}
