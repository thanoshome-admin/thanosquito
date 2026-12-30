import type { Metadata } from "next";
import "../../../styles/contact.css";
import { buildPageMetadata } from "../../../lib/i18n/seo";
import { isValidLang } from "../../../lib/i18n/config";
import { ContactPageView } from "../../../components/contact/ContactPageView";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return buildPageMetadata("contact", isValidLang(lang) ? lang : "en");
}

export default function Page() {
  return (
    <ContactPageView />
  );
}
