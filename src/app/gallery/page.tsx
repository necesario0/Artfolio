import { client } from '@/sanity/lib/client';
import { ARTWORK_ORDER, ARTWORK_PROJECTION, orderTags, type Artwork } from '@/lib/artwork';
import { getSiteSettings } from '@/lib/siteSettings';
import GalleryView from './GalleryView';
import styles from './page.module.css';

// Rendered per request: the active chip comes from the URL (?tag=, ?view=all), and
// reads go through Sanity's CDN. A failed request shows error.tsx.
export const revalidate = 0;

const ARTWORKS_QUERY = `*[_type == "artwork"] | ${ARTWORK_ORDER} ${ARTWORK_PROJECTION}`;

export default async function GalleryPage() {
  const [artworks, settings] = await Promise.all([
    client.fetch<Artwork[] | null>(ARTWORKS_QUERY).then((result) => result ?? []),
    getSiteSettings(),
  ]);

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
