import type { Metadata } from "next";
import "../../../styles/about.css";
import { buildPageMetadata } from "../../../lib/i18n/seo";
import { isValidLang } from "../../../lib/i18n/config";
import { AboutPage } from "../../../components/about/AboutPage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return buildPageMetadata("about", isValidLang(lang) ? lang : "en");
}

export default function Page() {
  return (
    <div className="tq-page-about" id="top">
      <AboutPage />
    </div>
  );
}
