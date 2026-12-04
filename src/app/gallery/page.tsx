import { client } from '@/sanity/lib/client';
import { ARTWORK_ORDER, ARTWORK_PROJECTION, orderTags, type Artwork } from '@/lib/artwork';
import GalleryView from './GalleryView';
import styles from './page.module.css';

export const revalidate = 0; // Always fetch fresh data

const GALLERY_QUERY = `{
  "artworks": *[_type == "artwork"] | ${ARTWORK_ORDER} ${ARTWORK_PROJECTION},
  "settings": *[_id == "siteSettings"][0]{
    "selectedIds": selectedWork[]._ref,
    galleryTagOrder
  }
}`;

interface GalleryData {
  artworks: Artwork[];
  settings: { selectedIds: string[] | null; galleryTagOrder: string[] | null } | null;
}

export default async function GalleryPage() {
  const { artworks, settings } = await client.fetch<GalleryData>(GALLERY_QUERY);

  const byId = new Map(artworks.map((artwork) => [artwork._id, artwork]));
  const selected = (settings?.selectedIds ?? [])
    .map((id) => byId.get(id))
    .filter((artwork): artwork is Artwork => artwork !== undefined);

  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Art Gallery</h1>
      <GalleryView
        artworks={artworks}
        selected={selected}
        tags={orderTags(artworks, settings?.galleryTagOrder ?? [])}
      />
    </main>
  );
}
