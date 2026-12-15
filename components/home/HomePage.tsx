"use client";

import SiteHeader from "./SiteHeader";
import HomeContent from "./HomeContent";
import SiteFooter from "./SiteFooter";
import useSiteInteractions from "./useSiteInteractions";

export default function HomePage() {
  useSiteInteractions();

  return (
    <>
      <SiteHeader />
      <HomeContent />
      <SiteFooter />
    </>
  );
}
