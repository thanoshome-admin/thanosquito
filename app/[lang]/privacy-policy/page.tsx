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
  return buildPageMetadata("privacy", isValidLang(lang) ? lang : "en");
}

export default function Page() {
  return (
    <LegalPage title="Privacy Policy">
      <section>
        <h2>Information collection</h2>
        <p>
          This website presents product, technology, application, and partnership information.
          If you submit an inquiry or proceed to WooCommerce checkout, your order and billing details
          are handled securely by the configured backend service.
        </p>
      </section>
      <section>
        <h2>Local assets</h2>
        <p>
          Fonts, icons, and images are delivered with the website. Viewing the site does not
          require requests to third-party asset services.
        </p>
      </section>
      <section>
        <h2>External communication</h2>
        <p>
          If you contact THANOSQUITO through a separate channel, any information you choose to
          provide will be governed by the privacy terms communicated through that channel.
        </p>
      </section>
      <section>
        <h2>Policy updates</h2>
        <p>
          This policy may be revised when website functionality changes. The edition date above
          identifies the version presented on this page.
        </p>
      </section>
    </LegalPage>
  );
}
