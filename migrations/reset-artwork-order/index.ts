import { defineMigration } from 'sanity/migrate'
import {
  groupArtworks,
  rankPatches,
  sortByDefaultOrder,
  type ArtworkDocument,
} from '../seed-artwork-order/defaultOrder'

/**
 * Puts EVERY artwork back in the site's default order (newest first, tattoo
 * work last), discarding any order set by dragging in the Studio. Use this
 * instead of the Artworks list's "Reset Order" menu, which saves whatever
 * order the list happens to show.
 *
 * Dry run by default:
 *   npx sanity migration run reset-artwork-order
 *   npx sanity migration run reset-artwork-order --no-dry-run
 */
export default defineMigration({
  title: 'Reset artwork order to default (newest first, tattoo work last)',
  documentTypes: ['artwork'],
  async *migrate(documents) {
    const groups = await groupArtworks(documents() as AsyncIterable<ArtworkDocument>)
    yield* rankPatches(sortByDefaultOrder(groups))
  },
})
