import Navbar from '@/components/Navbar';
import { getCommissionsOpenSafe } from '@/lib/siteSettings';

export default async function NavbarWrapper() {
  return <Navbar commissionsOpen={await getCommissionsOpenSafe()} />;
}
