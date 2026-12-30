import "../../styles/home.css";
import HomePage from "../../components/home/HomePage";
import { buildPageMetadata } from "../../lib/i18n/seo";

export const metadata = buildPageMetadata("home", "en");

export default function Page() {
  return (
    <div className="tq-page-home" id="top">
      <HomePage />
    </div>
  );
}
