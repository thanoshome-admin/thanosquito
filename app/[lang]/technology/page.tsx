import type { Metadata } from "next";
import "../../../styles/technology.css";
import { buildPageMetadata } from "../../../lib/i18n/seo";
import { isValidLang } from "../../../lib/i18n/config";
import TechnologyPage from "../../../components/technology/TechnologyPage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return buildPageMetadata("technology", isValidLang(lang) ? lang : "en");
}

export default function Page() {
  return (
    <div className="tq-page-technology" id="top">
      <TechnologyPage />
    </div>
  );
}
