import type { Metadata } from "next";
import { buildPageMetadata } from "../../../lib/i18n/seo";
import { isValidLang } from "../../../lib/i18n/config";
import LegalPage from "../../../components/home/LegalPage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return buildPageMetadata("terms", isValidLang(lang) ? lang : "en");
}

export default function Page() {
  return (
    <LegalPage title="Terms of Use">
      <section>
        <h2>Informational purpose</h2>
        <p>
          This website presents product, technology, application, and partnership information.
          Its content is for general information and does not constitute a purchase offer,
          warranty, or commercial agreement unless explicitly stated at checkout.
        </p>
      </section>
      <section>
        <h2>Acceptable use</h2>
        <p>
          You may browse and reference the website for lawful evaluation purposes. Do not attempt
          to disrupt access, introduce malicious code, or misrepresent the website or its content.
        </p>
      </section>
      <section>
        <h2>Intellectual property</h2>
        <p>
          THANOSQUITO branding, product visuals, text, and page design remain subject to their
          respective intellectual-property rights. No ownership rights are transferred by viewing
          or downloading the website.
        </p>
      </section>
      <section>
        <h2>Content and availability</h2>
        <p>
          Product information and website content may be updated without notice. Commercial,
          technical, and regulatory details should be confirmed directly with THANOSQUITO before
          making procurement or deployment decisions.
        </p>
      </section>
    </LegalPage>
  );
}
