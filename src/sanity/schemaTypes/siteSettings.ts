import { defineArrayMember, defineField, defineType } from 'sanity'

export const siteSettingsType = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'commissionsOpen',
      title: 'Commissions Open',
      type: 'boolean',
      initialValue: true,
      description: 'Toggle this to open or close the commission section site-wide.',
    }),
    defineField({
      name: 'selectedWork',
      title: 'Selected Work',
      type: 'array',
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
  ],
  // A singleton: without this the Studio titles it from its first field values.
  preview: {
    prepare: () => ({ title: 'Site Settings' }),
  },
})
