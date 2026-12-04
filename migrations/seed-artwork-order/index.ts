import { LexoRank } from 'lexorank'
import { at, defineMigration, patch, set, type SanityDocument } from 'sanity/migrate'
import { SECONDARY_TAG_NAMES } from '../../src/lib/artwork'

/**
 * Gives every artwork without an `orderRank` a position, newest first with
 * tattoo work last (the site's default order), after any artwork that already
 * has one. This makes the drag-and-drop "Artworks" list in
 * the Studio start from the order the gallery has always used.
 *
 * Run once, after deploying the orderable list (dry run by default):
 *   npx sanity migration run seed-artwork-order
 *   npx sanity migration run seed-artwork-order --no-dry-run
 *
 * Do not use the list's "Reset Order" menu before this: with no ranks yet it
 * would assign them in an arbitrary order.
 */
// Stored documents always carry _id and _createdAt.
type ArtworkDocument = SanityDocument & {
  _id: string
  _createdAt: string
  orderRank?: unknown
  tags?: string[]
}

const isSecondary = (docs: ArtworkDocument[]) =>
  docs.some((doc) => doc.tags?.some((tag) => SECONDARY_TAG_NAMES.includes(tag.toLowerCase())))

export default defineMigration({
  title: 'Seed artwork order (newest first, tattoo work last)',
  documentTypes: ['artwork'],
  async *migrate(documents) {
    // Group a published artwork with its draft so both get the same rank;
    // otherwise publishing the draft later would drop the rank.
    const groups = new Map<string, ArtworkDocument[]>()
    for await (const doc of documents() as AsyncIterable<ArtworkDocument>) {
      const baseId = doc._id.replace(/^drafts\./, '')
      groups.set(baseId, [...(groups.get(baseId) ?? []), doc])
    }

    const rankOf = (docs: ArtworkDocument[]) =>
      docs.map((doc) => doc.orderRank).find((rank): rank is string => typeof rank === 'string')

    const ranked = [...groups.values()]
      .map(rankOf)
      .filter((rank): rank is string => rank !== undefined)
      .sort()
    let rank = ranked.length ? LexoRank.parse(ranked[ranked.length - 1]) : LexoRank.min()

    const unranked = [...groups.values()]
      .filter((docs) => rankOf(docs) === undefined)
      .map((docs) => ({
        docs,
        secondary: isSecondary(docs),
        createdAt: docs.map((d) => d._createdAt).sort()[0],
      }))
      .sort((a, b) => Number(a.secondary) - Number(b.secondary) || b.createdAt.localeCompare(a.createdAt))

    for (const { docs } of unranked) {
      rank = rank.genNext().genNext()
      for (const doc of docs) {
        yield patch(doc._id, at('orderRank', set(rank.toString())))
      }
    }
  },
})
