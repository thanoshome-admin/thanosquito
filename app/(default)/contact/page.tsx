import "../../../styles/contact.css";
import { ContactPageView } from "../../../components/contact/ContactPageView";
import { buildPageMetadata } from "../../../lib/i18n/seo";

export const metadata = buildPageMetadata("contact", "en");

export default function ContactPage() {
  return <ContactPageView />;
}
