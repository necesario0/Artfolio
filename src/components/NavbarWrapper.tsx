import { client } from "@/sanity/lib/client";
import Navbar from "@/components/Navbar";

export const revalidate = 0; // Always fetch fresh data

const SETTINGS_QUERY = `*[_type == "siteSettings"][0]{commissionsOpen}`;

/**
 * Commissions count as open only when Sanity explicitly says so. Missing
 * settings or a failed fetch must never advertise open commissions.
 */
async function getCommissionsOpen(): Promise<boolean> {
  try {
    const settings = await client.fetch<{ commissionsOpen?: boolean } | null>(SETTINGS_QUERY);
    return settings?.commissionsOpen === true;
  } catch (error) {
    console.error("Navbar: could not load site settings", error);
    return false;
  }
}

export default async function NavbarWrapper() {
  const commissionsOpen = await getCommissionsOpen();

  return <Navbar commissionsOpen={commissionsOpen} />;
}
