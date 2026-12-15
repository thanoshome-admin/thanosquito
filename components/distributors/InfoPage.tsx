import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";

export function InfoPage({ eyebrow, title, children, id }: { eyebrow: string; title: string; children: ReactNode; id?: string }) {
  return (
    <>
      <Header />
      <main id="main-content" className="info-main">
        <section className="info-hero" id={id}>
          <div className="dist-container">
            <p className="dist-eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
          </div>
        </section>
        <section className="info-content">
          <div className="dist-container info-prose">{children}</div>
        </section>
      </main>
      <Footer />
    </>
  );
}
