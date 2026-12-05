import { at, defineMigration, set } from 'sanity/migrate'
import { DEFAULT_ABOUT_CONTENT as A } from '../../src/lib/siteContent'

/**
 * Seeds Site Settings with the home page "About the Artist" content the site
 * currently renders from code (name, location, bio paragraphs, what she studied,
 * and her tools), so the artist can edit it in Studio. Only empty fields are
 * written; anything she already filled in is kept. The portrait and the home
 * painting caption are optional and are never written.
 *
 * Dry run (default, writes nothing):  npx sanity migration run seed-about-content
 * Apply:                              npx sanity migration run seed-about-content --no-dry-run
 */

const isEmpty = (value: unknown) =>
  value === undefined ||
  value === null ||
  (typeof value === 'string' && value.trim() === '') ||
  (Array.isArray(value) && value.length === 0)

const SEED: Record<string, unknown> = {
  artistName: A.name,
  location: A.location,
  bio: A.bio,
  training: A.training,
  toolGroups: A.toolGroups.map((group, index) => ({
    _key: `tools${index}`,
    _type: 'toolGroup',
    label: group.label,
    tools: group.tools,
  })),
}

export default defineMigration({
  title: 'Seed the About the Artist content into Site Settings',
  documentTypes: ['siteSettings'],
  migrate: {
    document(doc) {
      return Object.entries(SEED)
        .filter(([field]) => isEmpty((doc as Record<string, unknown>)[field]))
        .map(([field, value]) => at(field, set(value)))
    },
  },
})
