import type { Metadata } from "next";
import "../../../styles/products.css";
import { buildPageMetadata } from "../../../lib/i18n/seo";
import { isValidLang } from "../../../lib/i18n/config";
import { ProductsPageView } from "../../../components/products/ProductsPageView";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return buildPageMetadata("products", isValidLang(lang) ? lang : "en");
}

export default function Page() {
  return (
    <ProductsPageView />
  );
}
