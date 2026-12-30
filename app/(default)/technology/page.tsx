import "../../../styles/technology.css";
import TechnologyPage from "../../../components/technology/TechnologyPage";
import { buildPageMetadata } from "../../../lib/i18n/seo";

export const metadata = buildPageMetadata("technology", "en");

export default function Page() {
  return (
    <div className="tq-page-technology" id="top">
      <TechnologyPage />
    </div>
  );
}
