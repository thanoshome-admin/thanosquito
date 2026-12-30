import type { Viewport } from "next";
import "../globals.css";
import { AppShell } from "../../components/i18n/AppShell";
import { buildPageMetadata } from "../../lib/i18n/seo";

export const metadata = buildPageMetadata("home", "en");

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "dark light",
  themeColor: "#071F23",
};

export default function DefaultLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <AppShell lang="en">{children}</AppShell>;
}
