export interface PartDefinition {
  key: string;
  title: string;
}

/**
 * Ordered course parts. Add, rename, or reorder entries here anytime.
 * Any custom `part:` value used in a note's frontmatter also works automatically.
 */
export const PARTS: PartDefinition[] = [];

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

export function toRoman(n: number): string {
  return ROMAN[n - 1] ?? String(n);
}

export function resolvePartMeta(rawPart: string | undefined) {
  const cleaned = rawPart?.trim();
  if (!cleaned) return null;

  const lower = cleaned.toLowerCase();
  const idx = PARTS.findIndex(
    (p) => p.key === lower || p.title.toLowerCase() === lower
  );

  if (idx !== -1) {
    return {
      key: PARTS[idx].key,
      title: PARTS[idx].title,
      sortIndex: idx,
    };
  }

  const slug = lower.replace(/[^a-z0-9]+/gi, '-').replace(/^-+|-+$/g, '') || 'custom';
  return {
    key: slug,
    title: cleaned,
    sortIndex: PARTS.length + 100,
  };
}
