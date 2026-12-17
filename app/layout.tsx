import type { Metadata, Viewport } from "next";
import "./globals.css";
import { CartProvider } from "../components/commerce/CartProvider";
import { CommerceUI } from "../components/commerce/CommerceUI";
import { BackToTopButton } from "../components/commerce/BackToTopButton";

export const metadata: Metadata = {
  title: {
    default: "THANOSQUITO — Artificial Host Mosquito Control",
    template: "%s — THANOSQUITO",
  },
  description:
    "Explore THANOSQUITO X9 — an integrated outdoor mosquito capture system designed around host-seeking behavior.",
  icons: {
    icon: "/favicon.svg",
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
      "max-video-preview": -1,
      "max-image-preview": "none",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "dark light",
  themeColor: "#071F23",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <CartProvider>
          {children}
          <CommerceUI />
          <BackToTopButton />
        </CartProvider>
      </body>
    </html>
  );
}
