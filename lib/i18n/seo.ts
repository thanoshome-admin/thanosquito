import type { Metadata } from "next";
import { SUPPORTED_LANGS, SITE_ORIGIN, localizePath, type LangCode } from "./config";

export type PageKey =
  | "home"
  | "technology"
  | "products"
  | "about"
  | "distributors"
  | "contact"
  | "privacy"
  | "terms";

export const PAGE_PATHS: Record<PageKey, string> = {
  home: "/",
  technology: "/technology/",
  products: "/products/",
  about: "/about/",
  distributors: "/distributors/",
  contact: "/contact/",
  privacy: "/privacy-policy/",
  terms: "/terms-of-use/",
};

type SeoEntry = { title: string; description: string };

export const SEO_METADATA: Record<PageKey, Record<LangCode, SeoEntry>> = {
  home: {
    en: {
      title: "THANOSQUITO — Artificial Host Mosquito Control",
      description:
        "Explore THANOSQUITO X9 — an integrated outdoor mosquito capture system designed around host-seeking behavior.",
    },
    de: {
      title: "THANOSQUITO — Künstlicher Wirt für die Mückenbekämpfung",
      description:
        "Entdecken Sie THANOSQUITO X9 — ein integriertes Outdoor-Mückenfangsystem, entwickelt rund um das Wirtssuchverhalten.",
    },
    fr: {
      title: "THANOSQUITO — Hôte artificiel pour la lutte antimoustique",
      description:
        "Découvrez THANOSQUITO X9 — un système extérieur intégré de capture de moustiques conçu autour du comportement de recherche d’hôte.",
    },
    es: {
      title: "THANOSQUITO — Huésped artificial para el control de mosquitos",
      description:
        "Descubra THANOSQUITO X9 — un sistema integrado de captura de mosquitos para exteriores diseñado en torno a la búsqueda de huésped.",
    },
    it: {
      title: "THANOSQUITO — Ospite artificiale per il controllo delle zanzare",
      description:
        "Scopri THANOSQUITO X9 — un sistema integrato da esterno per la cattura delle zanzare progettato attorno al comportamento di ricerca dell’ospite.",
    },
    pt: {
      title: "THANOSQUITO — Hospedeiro artificial para controlo de mosquitos",
      description:
        "Conheça o THANOSQUITO X9 — um sistema exterior integrado de captura de mosquitos concebido em torno do comportamento de procura de hospedeiro.",
    },
    nl: {
      title: "THANOSQUITO — Kunstmatige gastheer voor muggenbestrijding",
      description:
        "Ontdek THANOSQUITO X9 — een geïntegreerd muggen­vangsysteem voor buiten, ontworpen rond gastheerzoekend gedrag.",
    },
    pl: {
      title: "THANOSQUITO — Sztuczny żywiciel do zwalczania komarów",
      description:
        "Poznaj THANOSQUITO X9 — zintegrowany zewnętrzny system wychwytywania komarów zaprojektowany wokół zachowań poszukiwania żywiciela.",
    },
    el: {
      title: "THANOSQUITO — Τεχνητός ξενιστής για τον έλεγχο των κουνουπιών",
      description:
        "Ανακαλύψτε το THANOSQUITO X9 — ένα ολοκληρωμένο εξωτερικό σύστημα σύλληψης κουνουπιών σχεδιασμένο γύρω από τη συμπεριφορά αναζήτησης ξενιστή.",
    },
    sv: {
      title: "THANOSQUITO — Artificiell värd för myggbekämpning",
      description:
        "Upptäck THANOSQUITO X9 — ett integrerat utomhussystem för myggfångst utformat kring värdsökande beteende.",
    },
    no: {
      title: "THANOSQUITO — Kunstig vert for myggkontroll",
      description:
        "Utforsk THANOSQUITO X9 — et integrert utendørssystem for myggfangst designet rundt vertssøkende atferd.",
    },
    da: {
      title: "THANOSQUITO — Kunstig vært til myggekontrol",
      description:
        "Oplev THANOSQUITO X9 — et integreret udendørssystem til myggefangst designet omkring værtssøgende adfærd.",
    },
    ar: {
      title: "THANOSQUITO — العائل الاصطناعي لمكافحة البعوض",
      description:
        "اكتشف THANOSQUITO X9 — نظام خارجي متكامل لاصطياد البعوض صُمم وفق سلوك البحث عن العائل.",
    },
  },
  technology: {
    en: {
      title: "Technology",
      description:
        "Explore the engineering behind THANOSQUITO X9: integrated CO₂ capture and release, host-inspired attraction cues, and fan-powered mosquito collection.",
    },
    de: {
      title: "Technologie",
      description:
        "Erfahren Sie mehr über die Technik hinter THANOSQUITO X9: integrierte CO₂-Abscheidung und -Abgabe, wirtsinspirierte Lockreize und ventilatorbetriebene Mückenerfassung.",
    },
    fr: {
      title: "Technologie",
      description:
        "Découvrez l’ingénierie de THANOSQUITO X9 : captage et libération intégrés de CO₂, signaux d’attraction inspirés de l’hôte et collecte par flux d’air.",
    },
    es: {
      title: "Tecnología",
      description:
        "Explore la ingeniería de THANOSQUITO X9: captura y liberación integradas de CO₂, señales inspiradas en el huésped y recolección mediante ventilador.",
    },
    it: {
      title: "Tecnologia",
      description:
        "Esplora l’ingegneria alla base di THANOSQUITO X9: cattura e rilascio integrati di CO₂, segnali attrattivi ispirati all’ospite e raccolta con flusso d’aria.",
    },
    pt: {
      title: "Tecnologia",
      description:
        "Explore a engenharia por detrás do THANOSQUITO X9: captura e libertação integradas de CO₂, sinais inspirados no hospedeiro e recolha por ventilação.",
    },
    nl: {
      title: "Technologie",
      description:
        "Ontdek de techniek achter THANOSQUITO X9: geïntegreerde CO₂-afvang en -afgifte, op de gastheer geïnspireerde loksignalen en vangst met ventilator.",
    },
    pl: {
      title: "Technologia",
      description:
        "Poznaj inżynierię systemu THANOSQUITO X9: zintegrowane wychwytywanie i uwalnianie CO₂, bodźce inspirowane żywicielem i wentylatorowe wyłapywanie komarów.",
    },
    el: {
      title: "Τεχνολογία",
      description:
        "Εξερευνήστε τη μηχανική πίσω από το THANOSQUITO X9: ενσωματωμένη δέσμευση και απελευθέρωση CO₂, σήματα προσέλκυσης εμπνευσμένα από τον ξενιστή και συλλογή με ροή αέρα.",
    },
    sv: {
      title: "Teknologi",
      description:
        "Utforska tekniken bakom THANOSQUITO X9: integrerad CO₂-infångning och -frigöring, värdinspirerade locksignaler och fläktdriven mygguppsamling.",
    },
    no: {
      title: "Teknologi",
      description:
        "Utforsk teknologien bak THANOSQUITO X9: integrert CO₂-fangst og -utslipp, vertsinspirerte tiltrekningssignaler og viftedrevet mygginnsamling.",
    },
    da: {
      title: "Teknologi",
      description:
        "Udforsk teknologien bag THANOSQUITO X9: integreret CO₂-opsamling og -frigivelse, værtsinspirerede tiltrækningssignaler og ventilatordrevet myggeindsamling.",
    },
    ar: {
      title: "التقنية",
      description:
        "استكشف الهندسة وراء THANOSQUITO X9: التجميع والإطلاق المتكامل لغاز CO₂، وإشارات الجذب المستوحاة من العائل، ونظام الجمع بتدفق الهواء.",
    },
  },
  products: {
    en: {
      title: "Products",
      description:
        "Explore THANOSQUITO X9, an integrated outdoor mosquito capture system designed around host-seeking behavior.",
    },
    de: {
      title: "Produkte",
      description:
        "Entdecken Sie THANOSQUITO X9, ein integriertes Outdoor-Mückenfangsystem, entwickelt rund um das Wirtssuchverhalten.",
    },
    fr: {
      title: "Produits",
      description:
        "Découvrez THANOSQUITO X9, un système extérieur intégré de capture de moustiques conçu autour du comportement de recherche d’hôte.",
    },
    es: {
      title: "Productos",
      description:
        "Descubra THANOSQUITO X9, un sistema integrado de captura de mosquitos para exteriores diseñado en torno a la búsqueda de huésped.",
    },
    it: {
      title: "Prodotti",
      description:
        "Scopri THANOSQUITO X9, un sistema integrato da esterno per la cattura delle zanzare progettato attorno al comportamento di ricerca dell’ospite.",
    },
    pt: {
      title: "Produtos",
      description:
        "Conheça o THANOSQUITO X9, um sistema exterior integrado de captura de mosquitos concebido em torno do comportamento de procura de hospedeiro.",
    },
    nl: {
      title: "Producten",
      description:
        "Ontdek THANOSQUITO X9, een geïntegreerd muggen­vangsysteem voor buiten, ontworpen rond gastheerzoekend gedrag.",
    },
    pl: {
      title: "Produkty",
      description:
        "Poznaj THANOSQUITO X9, zintegrowany zewnętrzny system wychwytywania komarów zaprojektowany wokół zachowań poszukiwania żywiciela.",
    },
    el: {
      title: "Προϊόντα",
      description:
        "Ανακαλύψτε το THANOSQUITO X9, ένα ολοκληρωμένο εξωτερικό σύστημα σύλληψης κουνουπιών σχεδιασμένο γύρω από τη συμπεριφορά αναζήτησης ξενιστή.",
    },
    sv: {
      title: "Produkter",
      description:
        "Upptäck THANOSQUITO X9, ett integrerat utomhussystem för myggfångst utformat kring värdsökande beteende.",
    },
    no: {
      title: "Produkter",
      description:
        "Utforsk THANOSQUITO X9, et integrert utendørssystem for myggfangst designet rundt vertssøkende atferd.",
    },
    da: {
      title: "Produkter",
      description:
        "Oplev THANOSQUITO X9, et integreret udendørssystem til myggefangst designet omkring værtssøgende adfærd.",
    },
    ar: {
      title: "المنتجات",
      description:
        "استكشف THANOSQUITO X9، نظام خارجي متكامل لاصطياد البعوض صُمم وفق سلوك البحث عن العائل.",
    },
  },
  about: {
    en: {
      title: "About Us",
      description:
        "Discover the thinking, design, engineering, and manufacturing foundation behind THANOSQUITO.",
    },
    de: {
      title: "Über uns",
      description:
        "Entdecken Sie die Idee, das Design, die Entwicklung und die Fertigungsgrundlage hinter THANOSQUITO.",
    },
    fr: {
      title: "À propos",
      description:
        "Découvrez la vision, le design, l’ingénierie et le socle industriel à l’origine de THANOSQUITO.",
    },
    es: {
      title: "Nosotros",
      description:
        "Descubra la filosofía, el diseño, la ingeniería y la base de fabricación detrás de THANOSQUITO.",
    },
    it: {
      title: "Chi siamo",
      description:
        "Scopri la visione, il design, l’ingegneria e le basi produttive alla base di THANOSQUITO.",
    },
    pt: {
      title: "Sobre nós",
      description:
        "Descubra a visão, o design, a engenharia e a base industrial por detrás da THANOSQUITO.",
    },
    nl: {
      title: "Over ons",
      description:
        "Ontdek de visie, het ontwerp, de techniek en de productiebasis achter THANOSQUITO.",
    },
    pl: {
      title: "O nas",
      description:
        "Poznaj ideę, wzornictwo, inżynierię i zaplecze produkcyjne stojące za marką THANOSQUITO.",
    },
    el: {
      title: "Σχετικά με εμάς",
      description:
        "Ανακαλύψτε τη φιλοσοφία, τον σχεδιασμό, τη μηχανική και την παραγωγική βάση πίσω από το THANOSQUITO.",
    },
    sv: {
      title: "Om oss",
      description:
        "Upptäck tankesättet, designen, ingenjörskonsten och tillverkningsgrunden bakom THANOSQUITO.",
    },
    no: {
      title: "Om oss",
      description:
        "Oppdag tankesettet, designet, ingeniørkunsten og produksjonsgrunnlaget bak THANOSQUITO.",
    },
    da: {
      title: "Om os",
      description:
        "Oplev tankegangen, designet, ingeniørkunsten og produktionsgrundlaget bag THANOSQUITO.",
    },
    ar: {
      title: "من نحن",
      description:
        "اكتشف الفلسفة والتصميم والهندسة والأساس التصنيعي الذي يقوم عليه THANOSQUITO.",
    },
  },
  distributors: {
    en: {
      title: "Distributors",
      description: "Explore global distribution partnerships with THANOSQUITO.",
    },
    de: {
      title: "Vertriebspartner",
      description: "Entdecken Sie globale Vertriebspartnerschaften mit THANOSQUITO.",
    },
    fr: {
      title: "Distributeurs",
      description: "Découvrez les partenariats de distribution mondiaux avec THANOSQUITO.",
    },
    es: {
      title: "Distribuidores",
      description: "Explore oportunidades globales de distribución con THANOSQUITO.",
    },
    it: {
      title: "Distributori",
      description: "Esplora le partnership di distribuzione globale con THANOSQUITO.",
    },
    pt: {
      title: "Distribuidores",
      description: "Explore parcerias globais de distribuição com a THANOSQUITO.",
    },
    nl: {
      title: "Distributeurs",
      description: "Ontdek wereldwijde distributiepartnerschappen met THANOSQUITO.",
    },
    pl: {
      title: "Dystrybutorzy",
      description: "Poznaj globalne możliwości współpracy dystrybucyjnej z THANOSQUITO.",
    },
    el: {
      title: "Διανομείς",
      description: "Εξερευνήστε παγκόσμιες συνεργασίες διανομής με τη THANOSQUITO.",
    },
    sv: {
      title: "Distributörer",
      description: "Utforska globala distributionspartnerskap med THANOSQUITO.",
    },
    no: {
      title: "Distributører",
      description: "Utforsk globale distribusjonspartnerskap med THANOSQUITO.",
    },
    da: {
      title: "Distributører",
      description: "Udforsk globale distributionspartnerskaber med THANOSQUITO.",
    },
    ar: {
      title: "الموزعون",
      description: "استكشف فرص شراكات التوزيع العالمية مع THANOSQUITO.",
    },
  },
  contact: {
    en: {
      title: "Contact",
      description:
        "Contact THANOSQUITO about product technology, distribution partnerships, and regional market opportunities.",
    },
    de: {
      title: "Kontakt",
      description:
        "Kontaktieren Sie THANOSQUITO zu Produkttechnologie, Vertriebspartnerschaften und regionalen Marktchancen.",
    },
    fr: {
      title: "Contact",
      description:
        "Contactez THANOSQUITO au sujet de la technologie produit, des partenariats de distribution et des opportunités régionales.",
    },
    es: {
      title: "Contacto",
      description:
        "Póngase en contacto con THANOSQUITO sobre tecnología de producto, acuerdos de distribución y oportunidades regionales.",
    },
    it: {
      title: "Contatti",
      description:
        "Contatta THANOSQUITO per informazioni sulla tecnologia di prodotto, partnership di distribuzione e opportunità di mercato.",
    },
    pt: {
      title: "Contacto",
      description:
        "Contacte a THANOSQUITO sobre tecnologia de produto, parcerias de distribuição e oportunidades de mercado regionais.",
    },
    nl: {
      title: "Contact",
      description:
        "Neem contact op met THANOSQUITO over producttechnologie, distributiepartnerschappen en regionale marktkansen.",
    },
    pl: {
      title: "Kontakt",
      description:
        "Skontaktuj się z THANOSQUITO w sprawie technologii produktu, współpracy dystrybucyjnej i możliwości rynkowych.",
    },
    el: {
      title: "Επικοινωνία",
      description:
        "Επικοινωνήστε με τη THANOSQUITO για την τεχνολογία προϊόντων, συνεργασίες διανομής και ευκαιρίες αγοράς.",
    },
    sv: {
      title: "Kontakt",
      description:
        "Kontakta THANOSQUITO angående produktteknik, distributionspartnerskap och regionala marknadsmöjligheter.",
    },
    no: {
      title: "Kontakt",
      description:
        "Kontakt THANOSQUITO om produktteknologi, distribusjonspartnerskap og regionale markedsmuligheter.",
    },
    da: {
      title: "Kontakt",
      description:
        "Kontakt THANOSQUITO om produktteknologi, distributionspartnerskaber og regionale markedsmuligheder.",
    },
    ar: {
      title: "اتصل بنا",
      description:
        "تواصل مع THANOSQUITO للاستفسار عن تقنية المنتج وشراكات التوزيع وفرص الأسواق الإقليمية.",
    },
  },
  privacy: {
    en: {
      title: "Privacy Policy",
      description: "Read how THANOSQUITO approaches privacy on this preview website.",
    },
    de: {
      title: "Datenschutzrichtlinie",
      description: "Erfahren Sie, wie THANOSQUITO auf dieser Vorschau-Website mit Datenschutz umgeht.",
    },
    fr: {
      title: "Politique de confidentialité",
      description: "Découvrez la politique de confidentialité de THANOSQUITO sur ce site de prévisualisation.",
    },
    es: {
      title: "Política de privacidad",
      description: "Consulte cómo gestiona THANOSQUITO la privacidad en este sitio web de vista previa.",
    },
    it: {
      title: "Informativa sulla privacy",
      description: "Scopri come THANOSQUITO gestisce la privacy su questo sito di anteprima.",
    },
    pt: {
      title: "Política de privacidade",
      description: "Saiba como a THANOSQUITO aborda a privacidade neste site de pré-visualização.",
    },
    nl: {
      title: "Privacybeleid",
      description: "Lees hoe THANOSQUITO omgaat met privacy op deze voorbeeldwebsite.",
    },
    pl: {
      title: "Polityka prywatności",
      description: "Dowiedz się, jak THANOSQUITO podchodzi do prywatności w tej wersji podglądowej strony.",
    },
    el: {
      title: "Πολιτική απορρήτου",
      description: "Διαβάστε πώς η THANOSQUITO προσεγγίζει το απόρρητο σε αυτόν τον ιστότοπο προεπισκόπησης.",
    },
    sv: {
      title: "Integritetspolicy",
      description: "Läs hur THANOSQUITO hanterar integritet på denna förhandsvisningssida.",
    },
    no: {
      title: "Personvernerklæring",
      description: "Les hvordan THANOSQUITO håndterer personvern på denne forhåndsvisningssiden.",
    },
    da: {
      title: "Privatlivspolitik",
      description: "Læs hvordan THANOSQUITO håndterer privatliv på denne forhåndsvisningsside.",
    },
    ar: {
      title: "سياسة الخصوصية",
      description: "اطّلع على سياسة الخصوصية الخاصة بـ THANOSQUITO في موقع المعاينة هذا.",
    },
  },
  terms: {
    en: {
      title: "Terms of Use",
      description: "Review the terms governing use of the THANOSQUITO preview website.",
    },
    de: {
      title: "Nutzungsbedingungen",
      description: "Lesen Sie die Bedingungen für die Nutzung der THANOSQUITO-Vorschau-Website.",
    },
    fr: {
      title: "Conditions d’utilisation",
      description: "Consultez les conditions régissant l’utilisation du site de prévisualisation THANOSQUITO.",
    },
    es: {
      title: "Términos de uso",
      description: "Revise los términos que rigen el uso del sitio web de vista previa de THANOSQUITO.",
    },
    it: {
      title: "Termini di utilizzo",
      description: "Consulta i termini che disciplinano l’utilizzo del sito di anteprima THANOSQUITO.",
    },
    pt: {
      title: "Termos de utilização",
      description: "Consulte os termos que regem a utilização do site de pré-visualização da THANOSQUITO.",
    },
    nl: {
      title: "Gebruiksvoorwaarden",
      description: "Lees de voorwaarden voor het gebruik van de THANOSQUITO-voorbeeldwebsite.",
    },
    pl: {
      title: "Warunki użytkowania",
      description: "Zapoznaj się z warunkami korzystania z wersji podglądowej strony THANOSQUITO.",
    },
    el: {
      title: "Όροι χρήσης",
      description: "Δείτε τους όρους που διέπουν τη χρήση του ιστότοπου προεπισκόπησης THANOSQUITO.",
    },
    sv: {
      title: "Användarvillkor",
      description: "Läs villkoren som gäller för användning av THANOSQUITO:s förhandsvisningssida.",
    },
    no: {
      title: "Vilkår for bruk",
      description: "Se vilkårene som gjelder for bruk av THANOSQUITO sin forhåndsvisningsside.",
    },
    da: {
      title: "Brugsbetingelser",
      description: "Læs vilkårene for brug af THANOSQUITO’s forhåndsvisningsside.",
    },
    ar: {
      title: "شروط الاستخدام",
      description: "راجع الشروط المنظمة لاستخدام موقع المعاينة الخاص بـ THANOSQUITO.",
    },
  },
};

export function buildPageMetadata(pageKey: PageKey, lang: LangCode): Metadata {
  const basePath = PAGE_PATHS[pageKey];
  const entry = SEO_METADATA[pageKey][lang] ?? SEO_METADATA[pageKey].en;
  const languagesMap: Record<string, string> = {};
  for (const code of SUPPORTED_LANGS) {
    languagesMap[code] = localizePath(basePath, code);
  }
  languagesMap["x-default"] = basePath;

  return {
    metadataBase: new URL(SITE_ORIGIN),
    title: pageKey === "home" ? { absolute: entry.title } : { absolute: `${entry.title} — THANOSQUITO` },
    description: entry.description,
    icons: {
      icon: "/favicon.svg",
    },
    alternates: {
      canonical: localizePath(basePath, lang),
      languages: languagesMap,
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
}
