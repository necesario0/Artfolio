import { client } from '@/sanity/lib/client';
import type { SiteSettingsDoc } from './siteContent';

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
  linkedinUrl
}`;

export interface SanityImageRef {
  _type: 'image';
  asset: { _ref: string; _type: 'reference' };
  alt?: string;
}

export interface CommissionTier {
  _id: string;
  name: string;
  image?: SanityImageRef;
  /** Intrinsic image size, so frames keep the artwork's natural aspect ratio. */
  dimensions?: { width: number; height: number };
  prices: { label: string; value: string }[];
}

const COMMISSION_QUERY = `{
  "settings": *[_type == "siteSettings"][0]${SITE_SETTINGS_PROJECTION},
  "tiers": *[_type == "commission"] | order(order asc) {
    _id,
    name,
    image,
    "dimensions": image.asset->metadata.dimensions{width, height},
    "prices": coalesce(prices[defined(label) || defined(value)]{
      "label": coalesce(label, ""),
      "value": coalesce(value, "")
    }, [])
  }
}`;

/**
 * Settings plus commission tiers. A missing settings document means "closed":
 * the site should never advertise open commissions it cannot confirm.
 */
export async function getCommissionData(): Promise<{
  settings: SiteSettingsDoc | null;
  commissionsOpen: boolean;
  tiers: CommissionTier[];
}> {
  const res = await client.fetch<{ settings: SiteSettingsDoc | null; tiers: CommissionTier[] | null }>(
    COMMISSION_QUERY,
  );
  return {
    settings: res?.settings ?? null,
    commissionsOpen: res?.settings?.commissionsOpen === true,
    tiers: (res?.tiers ?? []).filter((tier) => tier?.name),
  };
}
