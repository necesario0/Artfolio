export interface SanityImage {
  _type?: 'image';
  asset: { _ref: string; _type: 'reference' };
  hotspot?: unknown;
  crop?: unknown;
  alt?: string;
}

export interface ArtworkPage {
  image: SanityImage;
  width: number;
  height: number;
}

export interface Artwork {
  _id: string;
  title: string;
  slug?: string;
  type: 'image' | 'video' | 'storybook';
  image: SanityImage;
  width: number;
  height: number;
  lqip?: string;
  pages?: ArtworkPage[];
  videoUrl?: string;
  videoType?: string;
  medium?: string;
  year?: string;
  description?: string;
  tags: string[];
}

/** GROQ projection for one artwork, shared by every page that shows work. */
export const ARTWORK_PROJECTION = `{
  _id,
  title,
  "slug": slug.current,
  type,
  image,
  "width": coalesce(image.asset->metadata.dimensions.width, 4),
  "height": coalesce(image.asset->metadata.dimensions.height, 5),
  "lqip": image.asset->metadata.lqip,
  "pages": images[defined(asset)]{
    "image": @,
    "width": coalesce(asset->metadata.dimensions.width, 4),
    "height": coalesce(asset->metadata.dimensions.height, 5)
  },
  "videoUrl": videoFile.asset->url,
  "videoType": videoFile.asset->mimeType,
  medium,
  year,
  description,
  "tags": coalesce(tags, [])
}`;

/** Tattoo work is secondary (PRODUCT.md): by default it goes last, in tag lists and in the order of work. */
export const SECONDARY_TAG_NAMES = ['tattoo', 'tattoos'];
const SECONDARY_TAGS = new Set(SECONDARY_TAG_NAMES);

/**
 * Her manual order from the drag-and-drop Studio list. Pieces she has not
 * placed yet fall back to newest first, with secondary (tattoo) work last.
 */
export const ARTWORK_ORDER = `order(orderRank asc, count(tags[lower(@) in ${JSON.stringify(SECONDARY_TAG_NAMES)}]) asc, _createdAt desc)`;

export interface TagCount {
  name: string;
  count: number;
}

/**
 * Counts tags and orders them: her "Gallery Tag Order" first, then the rest
 * alphabetically with secondary tags (Tattoo) last.
 */
export function orderTags(artworks: Artwork[], preferred: string[] = []): TagCount[] {
  const counts = new Map<string, number>();
  for (const artwork of artworks) {
    for (const tag of new Set(artwork.tags)) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }

  const byLower = new Map([...counts.keys()].map((tag) => [tag.toLowerCase(), tag]));
  const ordered: string[] = [];
  for (const wanted of preferred) {
    const tag = byLower.get(wanted.trim().toLowerCase());
    if (tag && !ordered.includes(tag)) ordered.push(tag);
  }

  const rest = [...counts.keys()]
    .filter((tag) => !ordered.includes(tag))
    .sort((a, b) => {
      const secondary = Number(SECONDARY_TAGS.has(a.toLowerCase())) - Number(SECONDARY_TAGS.has(b.toLowerCase()));
      return secondary || a.localeCompare(b);
    });

  return [...ordered, ...rest].map((name) => ({ name, count: counts.get(name) ?? 0 }));
}

/** Caption line under a piece: medium, year, and what kind of piece it is. */
export function artworkMeta(artwork: Artwork): string {
  const parts = [artwork.medium, artwork.year];
  if (artwork.type === 'video') parts.push('Animation');
  if (artwork.type === 'storybook') {
    const count = artwork.pages?.length ?? 0;
    parts.push(count > 1 ? `Storybook, ${count} pages` : 'Storybook');
  }
  return parts.filter(Boolean).join(' · ');
}

/**
 * Places items into weighted columns, each into the currently shortest one, so
 * the curated order reads left to right across the top instead of down the
 * first column (which is what CSS columns do).
 */
export function distributeColumns<T extends { width: number; height: number }>(
  items: T[],
  weights: number[],
  /** Caption and gutter height, as a fraction of the full row width. */
  extra = 0.07,
): { item: T; index: number }[][] {
  const total = weights.reduce((sum, w) => sum + w, 0);
  const columns = weights.map(() => [] as { item: T; index: number }[]);
  const heights = weights.map(() => 0);

  items.forEach((item, index) => {
    let target = 0;
    for (let c = 1; c < heights.length; c++) {
      if (heights[c] < heights[target] - 1e-6) target = c;
    }
    columns[target].push({ item, index });
    const ratio = item.height / Math.max(item.width, 1);
    heights[target] += (weights[target] / total) * ratio + extra;
  });

  return columns;
}
