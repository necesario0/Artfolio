import { defineMigration } from 'sanity/migrate'
import { groupArtworks, rankOf, rankPatches, sortByDefaultOrder, type ArtworkDocument } from './defaultOrder'

/**
 * Gives every artwork without an `orderRank` a position, newest first with
 * tattoo work last (the site's default order), after any artwork that already
 * has one. Pieces she has already placed keep their position.
 *
 * Run once, after deploying the orderable list (dry run by default):
 *   npx sanity migration run seed-artwork-order
 *   npx sanity migration run seed-artwork-order --no-dry-run
 *
 * Do not use the list's "Reset Order" menu: it assigns ranks in whatever order
 * the list happens to show. To return everything to the default order, run
 * reset-artwork-order instead.
 */
export default defineMigration({
  title: 'Seed artwork order (newest first, tattoo work last)',
  documentTypes: ['artwork'],
  async *migrate(documents) {
    const groups = await groupArtworks(documents() as AsyncIterable<ArtworkDocument>)
    const lastRank = groups
      .map(rankOf)
      .filter((rank): rank is string => rank !== undefined)
      .sort()
      .at(-1)
    yield* rankPatches(sortByDefaultOrder(groups.filter((group) => rankOf(group) === undefined)), lastRank)
  },
})
