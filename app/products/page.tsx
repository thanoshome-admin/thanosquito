import type { Metadata } from "next";
import "../../styles/products.css";
import { BuyX9Section } from "../../components/products/BuyX9Section";
import { CareMaintenance } from "../../components/products/care-maintenance";
import { ColorOptions } from "../../components/products/color-options";
import { ControlPanel } from "../../components/products/control-panel";
import { FinalCta } from "../../components/products/final-cta";
import { OutdoorEnvironments } from "../../components/products/outdoor-environments";
import { PageInteractions } from "../../components/products/page-interactions";
import { ProductBenefits } from "../../components/products/product-benefits";
import { ProductFaq } from "../../components/products/product-faq";
import { ProductGallery } from "../../components/products/product-gallery";
import { ProductHero } from "../../components/products/product-hero";
import { ProductOverview } from "../../components/products/product-overview";
import { SiteFooter } from "../../components/products/site-footer";
import { SiteHeader } from "../../components/products/site-header";
import { TechnicalSpecifications } from "../../components/products/technical-specifications";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore THANOSQUITO X9, an integrated outdoor mosquito capture system designed around host-seeking behavior.",
};

export default function ProductsPage() {
  return (
    <div className="tq-page-products" id="top">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content">
        <ProductHero />
        <span className="pxh-modules-anchor" id="x9-product-modules" />
        <ProductBenefits />
        <ProductOverview />
        <ColorOptions />
        <BuyX9Section />
        <ProductGallery />
        <ControlPanel />
        <CareMaintenance />
        <OutdoorEnvironments />
        <TechnicalSpecifications />
        <ProductFaq />
        <FinalCta />
      </main>
      <SiteFooter />
      <PageInteractions />
    </div>
  );
}
