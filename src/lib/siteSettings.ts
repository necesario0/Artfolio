import { cache } from 'react';
import { client } from '@/sanity/lib/client';
import type { SanityImage } from './artwork';
import type { SiteSettingsDoc } from './siteContent';

/**
 * The one place the site reads Site Settings. Every page and the navbar go
 * through `getSiteSettings`, which React dedupes to one Sanity request per render.
 */

export const SITE_SETTINGS_PROJECTION = `{
  commissionsOpen,
  reopeningNote,
  currency,
  turnaround,
  paypalHandle,
  paymentAccountName,
  dos[]{label, note},
  donts[]{label, note},
  generalTerms,
  paymentNonAnimated,
  paymentAnimated,
  revisions,
  deadlines,
  intellectualProperty,
  orderSteps[]{title, body},
  discordUsername,
  xHandle,
  contactIntro,
  requestChecklist,
  workIntro,
  email,
  "cvUrl": cvFile.asset->url,
  artstationUrl,
  linkedinUrl,
  artistName,
  location,
  bio,
  training,
  toolGroups[]{label, tools},
  heroCaption,
  "portrait": portrait{..., "lqip": asset->metadata.lqip, "dimensions": asset->metadata.dimensions{width, height}},
  "selectedIds": selectedWork[]._ref,
  galleryTagOrder
}`;

export interface PortraitImage extends SanityImage {
  lqip?: string;
  dimensions?: { width: number; height: number };
}

/** Site Settings with the fields only the home page and gallery read. */
export interface SiteSettings extends SiteSettingsDoc {
  portrait?: PortraitImage | null;
  selectedIds?: string[] | null;
  galleryTagOrder?: string[] | null;
}

const SITE_SETTINGS_QUERY = `*[_id == "siteSettings"][0]${SITE_SETTINGS_PROJECTION}`;

/** Site Settings, or null when the document does not exist yet. Throws when Sanity is unreachable. */
export const getSiteSettings = cache(async (): Promise<SiteSettings | null> => {
  return (await client.fetch<SiteSettings | null>(SITE_SETTINGS_QUERY)) ?? null;
});

/**
 * Commissions count as open only when Sanity explicitly says so. Missing settings
 * or a failed request must never advertise open commissions.
 */
export function isCommissionsOpen(settings: SiteSettingsDoc | null | undefined): boolean {
  return settings?.commissionsOpen === true;
}

/** For chrome that must not fail the page (the navbar): closed when Sanity cannot answer. */
export async function getCommissionsOpenSafe(): Promise<boolean> {
  try {
    return isCommissionsOpen(await getSiteSettings());
  } catch (error) {
    console.error('Could not load site settings', error);
    return false;
  }
}

export interface CommissionTier {
  _id: string;
  name: string;
  image?: SanityImage;
  /** Intrinsic image size, so frames keep the artwork's natural aspect ratio. */
  dimensions?: { width: number; height: number };
  prices: { label: string; value: string }[];
  /** Optional example animation, played when the example is opened full size. */
  videoUrl?: string;
  videoType?: string;
}

const TIERS_QUERY = `*[_type == "commission"] | order(order asc) {
    _id,
    name,
    image,
    "dimensions": image.asset->metadata.dimensions{width, height},
    "videoUrl": exampleVideo.asset->url,
    "videoType": exampleVideo.asset->mimeType,
    "prices": coalesce(prices[defined(label) || defined(value)]{
      "label": coalesce(label, ""),
      "value": coalesce(value, "")
    }, [])
  }`;

/**
 * Settings plus commission tiers. A missing settings document means "closed":
 * the site should never advertise open commissions it cannot confirm.
 */
export async function getCommissionData(): Promise<{
  settings: SiteSettings | null;
  commissionsOpen: boolean;
  tiers: CommissionTier[];
}> {
  const [settings, tiers] = await Promise.all([
    getSiteSettings(),
    client.fetch<CommissionTier[] | null>(TIERS_QUERY),
  ]);
  return {
    settings,
    commissionsOpen: isCommissionsOpen(settings),
    tiers: (tiers ?? []).filter((tier) => tier?.name),
  };
}
