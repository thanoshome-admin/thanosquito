import type { Metadata } from "next";
import "../../styles/home.css";
import { buildPageMetadata } from "../../lib/i18n/seo";
import { isValidLang } from "../../lib/i18n/config";
import HomePage from "../../components/home/HomePage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return buildPageMetadata("home", isValidLang(lang) ? lang : "en");
}

export default function Page() {
  return (
    <div className="tq-page-home" id="top">
      <HomePage />
    </div>
  );
}
