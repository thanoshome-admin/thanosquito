import "../../../styles/distributors.css";
import { DistributorsPage } from "../../../components/distributors/DistributorsPage";
import { buildPageMetadata } from "../../../lib/i18n/seo";

export const metadata = buildPageMetadata("distributors", "en");

export default function Page() {
  return (
    <div className="tq-page-distributors" id="top">
      <DistributorsPage />
    </div>
  );
}
