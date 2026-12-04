import { at, defineMigration, set } from 'sanity/migrate'
import {
  DEFAULT_COMMISSION_CONTENT as C,
  DEFAULT_CONTACT_CONTENT as K,
} from '../../src/lib/siteContent'

/**
 * Seeds Site Settings with the commission terms, payment rules, PayPal handle and
 * contact text the site currently renders from code, so the artist can edit them in
 * Studio. Only empty fields are written; anything she already filled in is kept.
 * It never touches the open/closed toggle or the optional fields (currency,
 * turnaround, email, CV, links, payment account name, reopening note).
 *
 * Dry run (default, writes nothing):  npx sanity migration run seed-commission-content
 * Apply:                              npx sanity migration run seed-commission-content --no-dry-run
 */

const keyed = <T extends object>(items: T[], prefix: string) =>
  items.map((item, index) => ({ _key: `${prefix}${index}`, ...item }))

const isEmpty = (value: unknown) =>
  value === undefined ||
  value === null ||
  (typeof value === 'string' && value.trim() === '') ||
  (Array.isArray(value) && value.length === 0)

const SEED: Record<string, unknown> = {
  orderSteps: keyed(
    C.orderSteps.map((step) => ({ _type: 'orderStep', ...step })),
    'step',
  ),
  dos: keyed(
    C.dos.map((item) => ({ _type: 'notedItem', label: item.label, ...(item.note ? { note: item.note } : {}) })),
    'do',
  ),
  donts: keyed(
    C.donts.map((item) => ({ _type: 'notedItem', label: item.label, ...(item.note ? { note: item.note } : {}) })),
    'dont',
  ),
  generalTerms: C.generalTerms,
  revisions: C.revisions,
  deadlines: C.deadlines,
  intellectualProperty: C.intellectualProperty,
  paypalHandle: C.paypalHandle,
  paymentNonAnimated: C.paymentNonAnimated,
  paymentAnimated: C.paymentAnimated,
  contactIntro: K.contactIntro,
  discordUsername: K.discordUsername,
  xHandle: K.xHandle,
  requestChecklist: K.requestChecklist,
  workIntro: K.workIntro,
}

export default defineMigration({
  title: 'Seed commission and contact content into Site Settings',
  documentTypes: ['siteSettings'],
  migrate: {
    document(doc) {
      return Object.entries(SEED)
        .filter(([field]) => isEmpty((doc as Record<string, unknown>)[field]))
        .map(([field, value]) => at(field, set(value)))
    },
  },
})
