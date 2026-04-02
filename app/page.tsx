import SitePage from "../components/SitePage";
import { buildPageMetadata } from "../lib/seo";
import { getSiteContent } from "../lib/translations";

export const metadata = buildPageMetadata("uz");

export default function HomePage() {
  return <SitePage lang="uz" content={getSiteContent("uz")} />;
}
