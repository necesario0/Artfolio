import { orderRankField, orderRankOrdering } from '@sanity/orderable-document-list'
import { defineField, defineType } from 'sanity'

// Read aloud to visitors who use a screen reader, in place of the picture.
const altField = defineField({
  name: 'alt',
  title: 'Alternative text',
  type: 'string',
  description:
    'Describe what the picture shows in one sentence, for visitors who cannot see it (e.g. "Two girls walking past a flowering fence at dusk"). Leave the title out; it is read already.',
  validation: (Rule) =>
    Rule.custom((alt) => (alt?.trim() ? true : 'A short description helps visitors who use a screen reader.')).warning(),
})

// Browsers (Safari and iOS in particular) only play these reliably.
const PLAYABLE_VIDEO_TYPES = ['video/mp4', 'video/webm']

export const artworkType = defineType({
  name: 'artwork',
  title: 'Artwork',
  type: 'document',
  orderings: [orderRankOrdering],
  fields: [
    // Drag-and-drop position in the "Artworks" list; drives the gallery order.
    // New uploads go to the top, matching the previous newest-first order.
    orderRankField({ type: 'artwork', newItemPosition: 'before' }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required().error('A title is required'),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required().error('A slug is required. Click "Generate" if you have a title.'),
    }),
    defineField({
      name: 'type',
      title: 'Media Type',
      type: 'string',
      options: {
        list: [
          { title: 'Image', value: 'image' },
          { title: 'Video', value: 'video' },
          { title: 'Multiple Images', value: 'storybook' },
        ],
        layout: 'radio',
      },
      initialValue: 'image',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Thumbnail / Cover Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [altField],
      validation: (Rule) => Rule.required().error('A cover image is required.'),
    }),
    defineField({
      name: 'images',
      title: 'Storybook Pages',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true }, fields: [altField] }],
      hidden: ({ document }) => document?.type !== 'storybook',
      description: 'Add multiple pages for your storybook.',
    }),
    defineField({
      name: 'videoFile',
      title: 'Video File',
      type: 'file',
      options: {
        accept: PLAYABLE_VIDEO_TYPES.join(','),
      },
      hidden: ({ document }) => document?.type !== 'video',
      description:
        'Upload an MP4 or WebM file. Other formats (MKV, MOV) do not play on iPhone or Safari, so export to MP4 first.',
      validation: (Rule) =>
        Rule.custom(async (file, context) => {
          const ref = file?.asset?._ref
          if (!ref) return true
          const mimeType = await context
            .getClient({ apiVersion: '2025-02-19' })
            .fetch<string | null>('*[_id == $ref][0].mimeType', { ref })
          if (!mimeType || PLAYABLE_VIDEO_TYPES.includes(mimeType)) return true
          return 'This video format does not play on iPhone or Safari. Re-export it as MP4 and upload it again.'
        }).warning(),
    }),
    defineField({
      name: 'medium',
      title: 'Medium',
      type: 'string',
      description: 'e.g. Oil on Canvas, Digital, Charcoal',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'year',
      title: 'Year',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      description: 'Optional. Shown under the piece when it is opened full size.',
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        layout: 'tags',
      },
      validation: (Rule) => Rule.min(1).error('Please add at least one tag.'),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'image',
    },
  },
})
