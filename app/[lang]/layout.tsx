import type { Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { AppShell } from "../../components/i18n/AppShell";
import { NON_DEFAULT_LANGS, isValidLang } from "../../lib/i18n/config";

export const dynamicParams = false;

export function generateStaticParams() {
  return NON_DEFAULT_LANGS.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "dark light",
  themeColor: "#071F23",
};

export default async function LocalizedLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  if (!isValidLang(lang) || lang === "en") {
    notFound();
  }
  return <AppShell lang={lang}>{children}</AppShell>;
}
