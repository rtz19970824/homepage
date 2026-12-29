import { getCollection, type CollectionEntry } from 'astro:content';

export type NoteLang = 'en' | 'zh';
export type NoteEntry = CollectionEntry<'notes'>;

export interface BilingualNoteGroup {
  slug: string;
  en?: NoteEntry;
  zh?: NoteEntry;
  date: Date;
  order: number;
  tags: string[];
}

export function parseNoteId(id: string): { slug: string; lang: NoteLang } | null {
  const parts = id.split('/');
  if (parts.length !== 2) return null;
  const [slug, rawLang] = parts;
  if (rawLang !== 'en' && rawLang !== 'zh') return null;
  return { slug, lang: rawLang };
}

export function notePath(slug: string, lang: NoteLang): string {
  return lang === 'zh' ? `/notes/zh/${slug}` : `/notes/${slug}`;
}

export function estimateReadingMinutes(body: string | undefined, lang: NoteLang): number {
  if (!body) return 1;
  const stripped = body
    .replace(/^import\s+.*$/gm, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\$\$[\s\S]*?\$\$/g, ' math ')
    .replace(/\$[^$\n]+\$/g, ' m ');
  if (lang === 'zh') {
    const cjk = (stripped.match(/[\u4e00-\u9fff]/g) ?? []).length;
    const latin = (stripped.match(/[A-Za-z0-9_]+/g) ?? []).length;
    return Math.max(1, Math.round(cjk / 380 + latin / 240));
  }
  const words = (stripped.match(/[A-Za-z0-9_'-]+/g) ?? []).length;
  return Math.max(1, Math.round(words / 220));
}

export async function getBilingualNotes(): Promise<BilingualNoteGroup[]> {
  const raw = await getCollection('notes', ({ data }) => !data.draft);
  const bySlug = new Map<string, BilingualNoteGroup>();

  for (const entry of raw) {
    const parsed = parseNoteId(entry.id);
    if (!parsed) continue;
    const existing = bySlug.get(parsed.slug);
    if (existing) {
      existing[parsed.lang] = entry;
      if (parsed.lang === 'en') {
        existing.date = entry.data.date;
        existing.tags = entry.data.tags;
        if (entry.data.order !== undefined) existing.order = entry.data.order;
      } else if (existing.order === 999 && entry.data.order !== undefined) {
        existing.order = entry.data.order;
      }
    } else {
      bySlug.set(parsed.slug, {
        slug: parsed.slug,
        [parsed.lang]: entry,
        date: entry.data.date,
        order: entry.data.order ?? 999,
        tags: entry.data.tags,
      });
    }
  }

  return Array.from(bySlug.values()).sort((a, b) => {
    const dateDiff = b.date.getTime() - a.date.getTime();
    if (dateDiff !== 0) return dateDiff;
    const orderA = a.order === 999 ? 0 : a.order;
    const orderB = b.order === 999 ? 0 : b.order;
    if (orderA !== orderB) return orderB - orderA;
    return a.slug.localeCompare(b.slug);
  });
}

export function formatNoteDate(date: Date, lang: NoteLang): string {
  if (lang === 'zh') {
    return `${date.getUTCFullYear()} 年 ${date.getUTCMonth() + 1} 月 ${date.getUTCDate()} 日`;
  }
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
