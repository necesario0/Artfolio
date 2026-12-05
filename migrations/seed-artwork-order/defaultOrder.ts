import { LexoRank } from 'lexorank'
import { at, patch, set, type Mutation, type SanityDocument } from 'sanity/migrate'
import { SECONDARY_TAG_NAMES } from '../../src/lib/artwork'

// Stored documents always carry _id and _createdAt.
export type ArtworkDocument = SanityDocument & {
  _id: string
  _createdAt: string
  orderRank?: unknown
  tags?: string[]
}

/** A published artwork and its draft, which must share one rank. */
export type ArtworkGroup = ArtworkDocument[]

export async function groupArtworks(documents: AsyncIterable<ArtworkDocument>): Promise<ArtworkGroup[]> {
  // Group a published artwork with its draft so both get the same rank;
  // otherwise publishing the draft later would drop the rank.
  const groups = new Map<string, ArtworkGroup>()
  for await (const doc of documents) {
    const baseId = doc._id.replace(/^drafts\./, '')
    groups.set(baseId, [...(groups.get(baseId) ?? []), doc])
  }
  return [...groups.values()]
}

export const rankOf = (group: ArtworkGroup) =>
  group.map((doc) => doc.orderRank).find((rank): rank is string => typeof rank === 'string')

const isSecondary = (group: ArtworkGroup) =>
  group.some((doc) => doc.tags?.some((tag) => SECONDARY_TAG_NAMES.includes(tag.toLowerCase())))

/** The site's default order: newest first, tattoo work last. */
export function sortByDefaultOrder(groups: ArtworkGroup[]): ArtworkGroup[] {
  return groups
    .map((group) => ({
      group,
      secondary: isSecondary(group),
      createdAt: group.map((doc) => doc._createdAt).sort()[0],
    }))
    .sort((a, b) => Number(a.secondary) - Number(b.secondary) || b.createdAt.localeCompare(a.createdAt))
    .map(({ group }) => group)
}

/** Ranks the groups in the given order, starting after `after` (or from the beginning). */
export function* rankPatches(groups: ArtworkGroup[], after?: string): Generator<Mutation> {
  let rank = after ? LexoRank.parse(after) : LexoRank.min()
  for (const group of groups) {
    rank = rank.genNext().genNext()
    for (const doc of group) {
      yield patch(doc._id, at('orderRank', set(rank.toString())))
    }
  }
}
