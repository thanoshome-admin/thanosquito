import "../../../styles/products.css";
import { ProductsPageView } from "../../../components/products/ProductsPageView";
import { buildPageMetadata } from "../../../lib/i18n/seo";

export const metadata = buildPageMetadata("products", "en");

export default function ProductsPage() {
  return <ProductsPageView />;
}
