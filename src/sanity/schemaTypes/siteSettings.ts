import { defineArrayMember, defineField, defineType } from 'sanity'

// Every text field below is optional. When a list or text is left empty, the site
// shows its built-in default (see src/lib/siteContent.ts), so nothing disappears
// until a replacement is written here.

const notedItem = defineArrayMember({
  type: 'object',
  name: 'notedItem',
  fields: [
    defineField({ name: 'label', title: 'Label', type: 'string', validation: (Rule) => Rule.required() }),
    defineField({
      name: 'note',
      title: 'Short explanation (optional)',
      type: 'string',
      description: 'Shown next to the label for visitors who may not know the term.',
    }),
  ],
  preview: { select: { title: 'label', subtitle: 'note' } },
})

const textList = (name: string, title: string, description?: string) =>
  defineField({
    name,
    title,
    type: 'array',
    of: [defineArrayMember({ type: 'string' })],
    description: description ?? 'One line per item. Leave empty to keep the current text.',
  })

export const siteSettingsType = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  groups: [
    { name: 'status', title: 'Commission status', default: true },
    { name: 'showcase', title: 'Home & Gallery' },
    { name: 'about', title: 'About' },
    { name: 'commission', title: 'Commission terms' },
    { name: 'payment', title: 'Payment' },
    { name: 'contact', title: 'Contact' },
  ],
  fields: [
    defineField({
      name: 'commissionsOpen',
      title: 'Commissions Open',
      type: 'boolean',
      initialValue: true,
      group: 'status',
      description: 'Toggle this to open or close the commission section site-wide.',
    }),
    defineField({
      name: 'reopeningNote',
      title: 'Reopening note',
      type: 'string',
      group: 'status',
      description: 'Optional. Shown while commissions are closed, e.g. "Reopening in March".',
    }),
    defineField({
      name: 'currency',
      title: 'Currency',
      type: 'string',
      group: 'status',
      description: 'Optional. Shown under the price sheet, e.g. "USD".',
    }),
    defineField({
      name: 'turnaround',
      title: 'Typical turnaround',
      type: 'string',
      group: 'status',
      description: 'Optional. Shown under the price sheet, e.g. "2 to 4 weeks".',
    }),
    defineField({
      name: 'selectedWork',
      title: 'Selected Work',
      type: 'array',
      group: 'showcase',
      description:
        'Your strongest pieces, in the order you want them seen. The first 6 appear on the home page; the gallery opens on all of them. Include at least one animation. Leave empty to hide the home section and open the gallery on all work.',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{ type: 'artwork' }],
          options: { disableNew: true },
        }),
      ],
      validation: (Rule) => [
        Rule.unique().error('This piece is already in the list.'),
        Rule.max(12).warning('Selections work best with 12 pieces or fewer.'),
      ],
    }),
    defineField({
      name: 'galleryTagOrder',
      title: 'Gallery Tag Order',
      type: 'array',
      group: 'showcase',
      description:
        'The order of the filter buttons in the gallery. Type each tag exactly as it appears on your artworks, then drag to reorder. Tags you leave out are added after these, alphabetically, with Tattoo last.',
      of: [defineArrayMember({ type: 'string' })],
      validation: (Rule) => [
        Rule.unique().error('This tag is already in the list.'),
        Rule.custom(async (tags, context) => {
          if (!tags?.length) return true
          const used = await context
            .getClient({ apiVersion: '2025-02-19' })
            .fetch<string[]>('array::unique(*[_type == "artwork"].tags[])')
          const usedLower = new Set(used.map((t) => t.toLowerCase()))
          const unknown = (tags as string[]).filter((t) => !usedLower.has(t.trim().toLowerCase()))
          if (unknown.length === 0) return true
          return `No artwork uses ${unknown.map((t) => `"${t}"`).join(', ')}. Check the spelling.`
        }).warning(),
      ],
    }),
    defineField({
      name: 'heroCaption',
      title: 'Home painting caption',
      type: 'string',
      group: 'showcase',
      description:
        'Optional. A short credit for the painting behind your name on the home page, e.g. its title and year. Shown small in the corner only when filled in.',
    }),
    defineField({
      name: 'portrait',
      title: 'Portrait',
      type: 'image',
      group: 'about',
      options: { hotspot: true },
      description: 'Optional. A photo or self-portrait shown above your name in "About the Artist". Nothing shows while this is empty.',
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative text',
          type: 'string',
          description: 'One sentence describing the picture, for visitors who use a screen reader.',
        }),
      ],
    }),
    defineField({
      name: 'artistName',
      title: 'Name',
      type: 'string',
      group: 'about',
      description: 'Leave empty to keep "Jillianne Sibal".',
    }),
    defineField({
      name: 'location',
      title: 'Based in',
      type: 'string',
      group: 'about',
      description: 'Leave empty to keep "Philippines, NCR".',
    }),
    defineField({
      name: 'bio',
      title: 'About the Artist',
      type: 'array',
      group: 'about',
      of: [defineArrayMember({ type: 'text', rows: 4 })],
      description: 'One entry per paragraph, in the order shown. Leave empty to keep the current text.',
    }),
    { ...textList('training', 'Studied', 'One line per course or school, e.g. "Multimedia Arts and Animation (college)". Leave empty to keep the current list.'), group: 'about' },
    defineField({
      name: 'toolGroups',
      title: 'Tools',
      type: 'array',
      group: 'about',
      description: 'Software, grouped by what you use it for. Leave empty to keep the current list.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'toolGroup',
          fields: [
            defineField({ name: 'label', title: 'Used for', type: 'string', description: 'e.g. Drawing, 3D' }),
            defineField({
              name: 'tools',
              title: 'Software',
              type: 'array',
              of: [defineArrayMember({ type: 'string' })],
              options: { layout: 'tags' },
            }),
          ],
          preview: {
            select: { title: 'label', tools: 'tools' },
            prepare: ({ title, tools }) => ({ title: title || 'Tools', subtitle: (tools as string[] | undefined)?.join(', ') }),
          },
        }),
      ],
    }),
    defineField({
      name: 'orderSteps',
      title: 'How to order',
      type: 'array',
      group: 'commission',
      description:
        'The steps shown on the commission page. The Request button appears under the second step and your PayPal details under the last step. Leave empty to keep the current steps.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'orderStep',
          fields: [
            defineField({ name: 'title', title: 'Step', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({ name: 'body', title: 'Details', type: 'text', rows: 2 }),
          ],
          preview: { select: { title: 'title', subtitle: 'body' } },
        }),
      ],
    }),
    defineField({
      name: 'dos',
      title: "Do's",
      type: 'array',
      group: 'commission',
      of: [notedItem],
      description: 'What you will draw. Leave empty to keep the current list.',
    }),
    defineField({
      name: 'donts',
      title: "Don'ts",
      type: 'array',
      group: 'commission',
      of: [notedItem],
      description: 'What you will not draw. Leave empty to keep the current list.',
    }),
    { ...textList('generalTerms', 'General terms'), group: 'commission' },
    { ...textList('revisions', 'Revisions'), group: 'commission' },
    { ...textList('deadlines', 'Deadlines'), group: 'commission' },
    { ...textList('intellectualProperty', 'Intellectual property rights'), group: 'commission' },
    defineField({
      name: 'paypalHandle',
      title: 'PayPal handle',
      type: 'string',
      group: 'payment',
      description: 'Shown in the "Pay once I confirm" step, e.g. @epicswagcat.',
    }),
    defineField({
      name: 'paymentAccountName',
      title: 'Payment account name',
      type: 'string',
      group: 'payment',
      description: 'Optional. The name clients will see on the PayPal account, so they know they are paying you.',
    }),
    { ...textList('paymentNonAnimated', 'Payment rules: non-animated'), group: 'payment' },
    { ...textList('paymentAnimated', 'Payment rules: animated'), group: 'payment' },
    defineField({
      name: 'contactIntro',
      title: 'Contact page intro',
      type: 'text',
      rows: 3,
      group: 'contact',
    }),
    defineField({
      name: 'discordUsername',
      title: 'Discord username',
      type: 'string',
      group: 'contact',
      description: 'Without the @, e.g. chilovesyuu. Visitors copy this to add you.',
    }),
    defineField({
      name: 'xHandle',
      title: 'X (Twitter) handle',
      type: 'string',
      group: 'contact',
      description: 'Without the @, e.g. chilovesyuu.',
    }),
    {
      ...textList('requestChecklist', 'What to send with a commission request'),
      group: 'contact',
    },
    defineField({
      name: 'workIntro',
      title: 'Work inquiries intro',
      type: 'string',
      group: 'contact',
    }),
    defineField({
      name: 'email',
      title: 'Work email',
      type: 'string',
      group: 'contact',
      description: 'Optional. Shown under "Work inquiries" for studios and recruiters.',
      validation: (Rule) => Rule.email(),
    }),
    defineField({
      name: 'cvFile',
      title: 'CV / resume (PDF)',
      type: 'file',
      group: 'contact',
      options: { accept: 'application/pdf' },
      description: 'Optional. Offered as a download under "Work inquiries".',
    }),
    defineField({
      name: 'artstationUrl',
      title: 'ArtStation URL',
      type: 'url',
      group: 'contact',
      description: 'Optional.',
    }),
    defineField({
      name: 'linkedinUrl',
      title: 'LinkedIn URL',
      type: 'url',
      group: 'contact',
      description: 'Optional.',
    }),
  ],
  // A singleton: without this the Studio titles it from its first field values.
  preview: { prepare: () => ({ title: 'Site Settings' }) },
})
