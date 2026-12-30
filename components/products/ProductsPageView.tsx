import { CareMaintenance } from "./care-maintenance";
import { ControlPanel } from "./control-panel";
import { FinalCta } from "./final-cta";
import { OutdoorEnvironments } from "./outdoor-environments";
import { PageInteractions } from "./page-interactions";
import { ProductBenefits } from "./product-benefits";
import { ProductFaq } from "./product-faq";
import { ProductGallery } from "./product-gallery";
import { ProductHero } from "./product-hero";
import { ProductOverview } from "./product-overview";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { TechnicalSpecifications } from "./technical-specifications";
import { LocalizedTree } from "../i18n/LocalizedTree";

export function ProductsPageView() {
  return (
    <div className="tq-page-products" id="top">
      <SiteHeader />
      <LocalizedTree>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <main id="main-content">
          <ProductHero />
          <span className="pxh-modules-anchor" id="x9-product-modules" />
          <ProductBenefits />
          <ProductOverview />
          <ProductGallery />
          <ControlPanel />
          <CareMaintenance />
          <OutdoorEnvironments />
          <TechnicalSpecifications />
          <ProductFaq />
          <FinalCta />
        </main>
      </LocalizedTree>
      <SiteFooter />
      <PageInteractions />
    </div>
  );
}
