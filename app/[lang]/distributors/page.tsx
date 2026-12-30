import type { Metadata } from "next";
import "../../../styles/distributors.css";
import { buildPageMetadata } from "../../../lib/i18n/seo";
import { isValidLang } from "../../../lib/i18n/config";
import { DistributorsPage } from "../../../components/distributors/DistributorsPage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return buildPageMetadata("distributors", isValidLang(lang) ? lang : "en");
}

export default function Page() {
  return (
    <div className="tq-page-distributors" id="top">
      <DistributorsPage />
    </div>
  );
}
