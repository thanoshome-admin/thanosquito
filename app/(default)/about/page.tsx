import "../../../styles/about.css";
import { AboutPage } from "../../../components/about/AboutPage";
import { buildPageMetadata } from "../../../lib/i18n/seo";

export const metadata = buildPageMetadata("about", "en");

export default function Page() {
  return (
    <div className="tq-page-about" id="top">
      <AboutPage />
    </div>
  );
}
