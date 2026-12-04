import { orderableDocumentListDeskItem } from '@sanity/orderable-document-list'
import type { StructureResolver } from 'sanity/structure'

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S, context) =>
  S.list()
    .title('Content')
    .items([
      // Site Settings Singleton
      S.listItem()
        .title('Site Settings')
        .child(
          S.document()
            .schemaType('siteSettings')
            .documentId('siteSettings')
        ),
      S.divider(),
      // Drag to reorder: this order is the gallery's "All" order and each tag's order.
      orderableDocumentListDeskItem({ type: 'artwork', title: 'Artworks', S, context }),
      S.documentTypeListItem('commission').title('Commission Types'),
    ])
