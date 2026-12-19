import type { MarkdownInstance } from 'astro';
import { z } from 'astro:schema';
import { resolvePartMeta, toRoman } from '../data/parts';

const frontmatter = z.object({
  title: z.string(),
  part: z.string().optional(),
  section: z.string().optional(),
  order: z.number().optional(),
  date: z.coerce.date().optional(),
  summary: z.string().optional(),
});

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
}

// A build with no Markdown files must never reuse a previously cached chapter.
const files = import.meta.glob<MarkdownInstance<Record<string, unknown>>>(
  '/notes/en/**/*.md',
  { eager: true }
);

const chapters = Object.entries(files).map(([path, file]) => {
  const slug = path.split('/').pop()!.replace(/\.md$/, '');
  const data = frontmatter.parse(file.frontmatter);
  const number = slug.match(/^([0-9]+)/);
  return {
    slug,
    data,
    order: data.order ?? (number ? Number(number[1]) : 9999),
    Content: file.Content,
    dateStr: formatDate(data.date),
    headings: file.getHeadings().filter((heading) => heading.depth === 2),
  };
}).sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));

export const book = prepareChapters(chapters);

type Chapter = (typeof chapters)[number];

function prepareChapters(chapters: Chapter[]) {
  const { hasParts, groups } = groupChaptersByPart(chapters);
  let number = 0;
  const numberedGroups = groups.map((group) => ({
    ...group,
    items: group.items.map((chapter) => {
      const num = ++number;
      return {
        ...chapter,
        num,
        sections: chapter.headings.map((heading, index) => ({
          id: heading.slug,
          text: heading.text,
          label: `${num}.${index + 1}`,
        })),
      };
    }),
  }));
  const latestDate = chapters
    .map((entry) => entry.data.date)
    .filter((date): date is Date => Boolean(date))
    .sort((a, b) => b.getTime() - a.getTime())[0];

  return {
    hasParts,
    groups: numberedGroups,
    totalChapters: chapters.length,
    latestDateStr: formatDate(latestDate),
  };
}

interface ChapterGroup {
  key: string;
  roman: string | null;
  title: string | null;
  items: Chapter[];
}

function groupChaptersByPart(chapters: Chapter[]): { hasParts: boolean; groups: ChapterGroup[] } {
  const hasAnyPart = chapters.some((c) => Boolean(c.data.part || c.data.section));

  if (!hasAnyPart) {
    return {
      hasParts: false,
      groups: chapters.length > 0 ? [{ key: 'all', roman: null, title: null, items: chapters }] : [],
    };
  }

  const map = new Map<
    string,
    { key: string; title: string; sortIndex: number; firstSeen: number; items: Chapter[] }
  >();

  chapters.forEach((ch, idx) => {
    const raw = ch.data.part || ch.data.section;
    const meta = resolvePartMeta(raw) ?? {
      key: 'other',
      title: 'Other',
      sortIndex: 9999,
    };

    const existing = map.get(meta.key);
    if (existing) {
      existing.items.push(ch);
    } else {
      map.set(meta.key, {
        key: meta.key,
        title: meta.title,
        sortIndex: meta.sortIndex,
        firstSeen: idx,
        items: [ch],
      });
    }
  });

  const ordered = [...map.values()].sort((a, b) =>
    a.sortIndex !== b.sortIndex ? a.sortIndex - b.sortIndex : a.firstSeen - b.firstSeen
  );

  return {
    hasParts: true,
    groups: ordered.map((g, i) => ({
      key: g.key,
      roman: toRoman(i + 1),
      title: g.title,
      items: g.items,
    })),
  };
}

function formatDate(date: Date | undefined): string | null {
  if (!date) return null;
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}
