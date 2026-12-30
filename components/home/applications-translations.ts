export type AppMode = "residential" | "commercial";

export interface AppSceneItem {
  num: string;
  label: string;
  image: string;
  alt: string;
}

export interface AppModeCopy {
  tabLabel: string;
  heading: string;
  paragraphs: string[];
  scenes: [AppSceneItem, AppSceneItem, AppSceneItem, AppSceneItem];
  footTitle: string;
  footSub: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface HomeApplicationsCopy {
  eyebrow: string;
  title: string;
  modes: Record<AppMode, AppModeCopy>;
}

const RES_BACKYARDS = "/images/x9-res-backyards-gardens.webp";
const RES_PATIOS = "/images/x9-res-patios-decks.webp";
const RES_POOLSIDE = "/images/x9-res-poolside-areas.webp";
const RES_DINING = "/images/x9-res-outdoor-dining.webp";
const COM_HOTELS = "/images/x9-com-hotels-resorts.webp";
const COM_DINING = "/images/x9-com-outdoor-dining.webp";
const COM_EVENTS = "/images/x9-com-event-venues.webp";
const COM_LANDSCAPES = "/images/x9-com-landscapes.webp";

export const HOME_APPLICATIONS_TRANSLATIONS: Record<string, HomeApplicationsCopy> = {
  en: {
    eyebrow: "VERSATILE OUTDOOR APPLICATIONS",
    title: "Designed for the Spaces That Matter.",
    modes: {
      residential: {
        tabLabel: "Residential",
        heading: "Reclaim Your Outdoors.",
        paragraphs: [
          "Morning coffee on the patio. Afternoons by the pool. Dinner with friends.",
          "X9 is designed to fit naturally into the places you spend time outdoors."
        ],
        scenes: [
          {
            num: "01",
            label: "Backyards & Gardens",
            image: RES_BACKYARDS,
            alt: "THANOSQUITO X9 installed beside a modern residential garden and landscaped lawn"
          },
          {
            num: "02",
            label: "Patios & Decks",
            image: RES_PATIOS,
            alt: "THANOSQUITO X9 on a sunlit stone patio beside outdoor lounge seating"
          },
          {
            num: "03",
            label: "Poolside Areas",
            image: RES_POOLSIDE,
            alt: "THANOSQUITO X9 beside a modern residential pool and outdoor relaxation area"
          },
          {
            num: "04",
            label: "Outdoor Dining",
            image: RES_DINING,
            alt: "THANOSQUITO X9 complementing a residential outdoor dining area at sunset"
          }
        ],
        footTitle: "Approx. 8,000 sq. ft. (750 m²)",
        footSub: "Rated Coverage Area",
        ctaLabel: "Shop X9",
        ctaHref: "/products/#order-x9"
      },
      commercial: {
        tabLabel: "Commercial",
        heading: "Outdoor Mosquito Control for Your Business.",
        paragraphs: [
          "For hotels, resorts, restaurants and landscaped commercial spaces where the guest experience matters."
        ],
        scenes: [
          {
            num: "01",
            label: "Hotels & Resorts",
            image: COM_HOTELS,
            alt: "THANOSQUITO X9 on a sunlit pale travertine terrace at a luxury resort infinity pool courtyard"
          },
          {
            num: "02",
            label: "Outdoor Dining",
            image: COM_DINING,
            alt: "THANOSQUITO X9 on a limestone courtyard terrace at an upscale outdoor restaurant at twilight"
          },
          {
            num: "03",
            label: "Event & Leisure Venues",
            image: COM_EVENTS,
            alt: "THANOSQUITO X9 on a limestone event promenade beside a manicured lawn and hospitality pavilion"
          },
          {
            num: "04",
            label: "Commercial Landscapes",
            image: COM_LANDSCAPES,
            alt: "THANOSQUITO X9 on a modern architectural limestone plaza beside a dark-granite reflecting pool"
          }
        ],
        footTitle: "Planning an Outdoor Project?",
        footSub: "Discuss your site's mosquito control needs with our team.",
        ctaLabel: "Let's Talk About Your Project",
        ctaHref: "/contact/"
      }
    }
  },
  de: {
    eyebrow: "VIELSEITIGE AUSSENANWENDUNGEN",
    title: "Entwickelt für die Räume, die zählen.",
    modes: {
      residential: {
        tabLabel: "Privat",
        heading: "Erobern Sie Ihren Außenbereich zurück.",
        paragraphs: [
          "Morgenkaffee auf der Terrasse. Nachmittage am Pool. Abendessen mit Freunden.",
          "X9 fügt sich ganz natürlich in die Orte ein, an denen Sie Ihre Zeit im Freien verbringen."
        ],
        scenes: [
          { num: "01", label: "Gärten & Höfe", image: RES_BACKYARDS, alt: "THANOSQUITO X9 im modernen Garten" },
          { num: "02", label: "Terrassen & Decks", image: RES_PATIOS, alt: "THANOSQUITO X9 auf sonniger Terrasse" },
          { num: "03", label: "Poolbereiche", image: RES_POOLSIDE, alt: "THANOSQUITO X9 am modernen Poolbereich" },
          { num: "04", label: "Essen im Freien", image: RES_DINING, alt: "THANOSQUITO X9 im Essbereich im Freien" }
        ],
        footTitle: "Ca. 750 m² (8.000 sq. ft.)",
        footSub: "Nennwirkungsbereich",
        ctaLabel: "X9 kaufen",
        ctaHref: "/products/#order-x9"
      },
      commercial: {
        tabLabel: "Gewerbe",
        heading: "Mückenschutz im Freien für Ihr Unternehmen.",
        paragraphs: [
          "Für Hotels, Resorts, Restaurants und gestaltete Gewerbeaußenbereiche, in denen das Gästeerlebnis zählt."
        ],
        scenes: [
          { num: "01", label: "Hotels & Resorts", image: COM_HOTELS, alt: "THANOSQUITO X9 in gewerblicher Außenanlage" },
          { num: "02", label: "Außengastronomie", image: COM_DINING, alt: "THANOSQUITO X9 im Pool- und Loungebereich" },
          { num: "03", label: "Event- & Freizeitbereiche", image: COM_EVENTS, alt: "THANOSQUITO X9 in einem Event- und Freizeitbereich" },
          { num: "04", label: "Gewerbeflächen", image: COM_LANDSCAPES, alt: "THANOSQUITO X9 in weitläufiger Grünanlage" }
        ],
        footTitle: "Planen Sie ein Außenprojekt?",
        footSub: "Besprechen Sie die Anforderungen Ihres Standorts mit unserem Team.",
        ctaLabel: "Sprechen wir über Ihr Projekt",
        ctaHref: "/contact/"
      }
    }
  },
  fr: {
    eyebrow: "APPLICATIONS EXTÉRIEURES POLYVALENTES",
    title: "Conçu pour les espaces qui comptent.",
    modes: {
      residential: {
        tabLabel: "Résidentiel",
        heading: "Profitez pleinement de vos extérieurs.",
        paragraphs: [
          "Café du matin sur la terrasse. Après-midis au bord de la piscine. Dîners entre amis.",
          "X9 s’intègre naturellement aux lieux où vous passez du temps en plein air."
        ],
        scenes: [
          { num: "01", label: "Jardins & cours", image: RES_BACKYARDS, alt: "THANOSQUITO X9 dans un jardin résidentiel moderne" },
          { num: "02", label: "Terrasses & patios", image: RES_PATIOS, alt: "THANOSQUITO X9 sur une terrasse ensoleillée" },
          { num: "03", label: "Bords de piscine", image: RES_POOLSIDE, alt: "THANOSQUITO X9 au bord d’une piscine moderne" },
          { num: "04", label: "Repas en plein air", image: RES_DINING, alt: "THANOSQUITO X9 dans un coin repas extérieur" }
        ],
        footTitle: "Env. 750 m² (8 000 sq. ft.)",
        footSub: "Zone de couverture nominale",
        ctaLabel: "Découvrir X9",
        ctaHref: "/products/#order-x9"
      },
      commercial: {
        tabLabel: "Commercial",
        heading: "Protection anti-moustiques pour votre établissement.",
        paragraphs: [
          "Pour les hôtels, resorts, restaurants et espaces commerciaux paysagers où l’expérience client est essentielle."
        ],
        scenes: [
          { num: "01", label: "Hôtels & resorts", image: COM_HOTELS, alt: "THANOSQUITO X9 sur une place commerciale moderne" },
          { num: "02", label: "Restauration extérieure", image: COM_DINING, alt: "THANOSQUITO X9 près d’une piscine d’hôtel" },
          { num: "03", label: "Lieux d’événements & loisirs", image: COM_EVENTS, alt: "THANOSQUITO X9 dans un lieu d’événements et de loisirs" },
          { num: "04", label: "Espaces verts pros", image: COM_LANDSCAPES, alt: "THANOSQUITO X9 dans un parc commercial" }
        ],
        footTitle: "Un projet extérieur en préparation ?",
        footSub: "Échangez avec notre équipe sur les besoins de votre site.",
        ctaLabel: "Parlons de votre projet",
        ctaHref: "/contact/"
      }
    }
  },
  es: {
    eyebrow: "APLICACIONES EXTERIORES VERSÁTILES",
    title: "Diseñado para los espacios que importan.",
    modes: {
      residential: {
        tabLabel: "Residencial",
        heading: "Recupera tus espacios al aire libre.",
        paragraphs: [
          "Café matutino en la terraza. Tardes junto a la piscina. Cenas con amigos.",
          "X9 está diseñado para integrarse de forma natural en los lugares donde disfrutas del exterior."
        ],
        scenes: [
          { num: "01", label: "Jardines y patios", image: RES_BACKYARDS, alt: "THANOSQUITO X9 en un jardín residencial" },
          { num: "02", label: "Terrazas y cubiertas", image: RES_PATIOS, alt: "THANOSQUITO X9 en una terraza exterior" },
          { num: "03", label: "Zonas de piscina", image: RES_POOLSIDE, alt: "THANOSQUITO X9 junto a una piscina" },
          { num: "04", label: "Comedores exteriores", image: RES_DINING, alt: "THANOSQUITO X9 en una zona de comedor exterior" }
        ],
        footTitle: "Aprox. 750 m² (8.000 sq. ft.)",
        footSub: "Área de cobertura nominal",
        ctaLabel: "Comprar X9",
        ctaHref: "/products/#order-x9"
      },
      commercial: {
        tabLabel: "Comercial",
        heading: "Control de mosquitos exterior para tu negocio.",
        paragraphs: [
          "Para hoteles, resorts, restaurantes y espacios comerciales ajardinados donde la experiencia del huésped es prioritaria."
        ],
        scenes: [
          { num: "01", label: "Hoteles y resorts", image: COM_HOTELS, alt: "THANOSQUITO X9 en una plaza comercial" },
          { num: "02", label: "Restauración exterior", image: COM_DINING, alt: "THANOSQUITO X9 en zona de piscina comercial" },
          { num: "03", label: "Espacios de eventos y ocio", image: COM_EVENTS, alt: "THANOSQUITO X9 en un espacio de eventos y ocio" },
          { num: "04", label: "Paisajes comerciales", image: COM_LANDSCAPES, alt: "THANOSQUITO X9 en zona verde comercial" }
        ],
        footTitle: "¿Planificando un proyecto exterior?",
        footSub: "Consulta las necesidades de control de mosquitos de tu espacio con nuestro equipo.",
        ctaLabel: "Hablemos de tu proyecto",
        ctaHref: "/contact/"
      }
    }
  },
  nl: {
    eyebrow: "VEELZIJDIGE BUITENTOEPASSINGEN",
    title: "Ontworpen voor de plekken die ertoe doen.",
    modes: {
      residential: {
        tabLabel: "Particulier",
        heading: "Herover uw buitenruimte.",
        paragraphs: [
          "Ochtendkoffie op het terras. Middagen bij het zwembad. Dineren met vrienden.",
          "X9 past van nature op de plekken waar u graag buiten bent."
        ],
        scenes: [
          { num: "01", label: "Tuinen & achtertuinen", image: RES_BACKYARDS, alt: "THANOSQUITO X9 in een moderne tuin" },
          { num: "02", label: "Terrassen & vlonders", image: RES_PATIOS, alt: "THANOSQUITO X9 op een modern terras" },
          { num: "03", label: "Zwembadzones", image: RES_POOLSIDE, alt: "THANOSQUITO X9 bij het zwembad" },
          { num: "04", label: "Buiten dineren", image: RES_DINING, alt: "THANOSQUITO X9 bij een eethoek buiten" }
        ],
        footTitle: "Ca. 750 m² (8.000 sq. ft.)",
        footSub: "Nominaal dekkingsgebied",
        ctaLabel: "Shop X9",
        ctaHref: "/products/#order-x9"
      },
      commercial: {
        tabLabel: "Zakelijk",
        heading: "Muggenbestrijding voor uw buitenlocatie.",
        paragraphs: [
          "Voor hotels, resorts, restaurants en verzorgde commerciële buitenruimtes waar de gastbeleving centraal staat."
        ],
        scenes: [
          { num: "01", label: "Hotels & resorts", image: COM_HOTELS, alt: "THANOSQUITO X9 op een commercieel plein" },
          { num: "02", label: "Buiten dineren", image: COM_DINING, alt: "THANOSQUITO X9 bij een hospitality-zwembad" },
          { num: "03", label: "Evenement- & recreatielocaties", image: COM_EVENTS, alt: "THANOSQUITO X9 op een evenement- en recreatielocatie" },
          { num: "04", label: "Zakelijke tuinen", image: COM_LANDSCAPES, alt: "THANOSQUITO X9 op een commercieel terrein" }
        ],
        footTitle: "Een buitenproject in de planning?",
        footSub: "Bespreek de behoeften voor muggenbestrijding op uw locatie met ons team.",
        ctaLabel: "Laten we uw project bespreken",
        ctaHref: "/contact/"
      }
    }
  },
  pl: {
    eyebrow: "WSZECHSTRONNE ZASTOSOWANIA ZEWNĘTRZNE",
    title: "Stworzony dla miejsc, które mają znaczenie.",
    modes: {
      residential: {
        tabLabel: "Domowy",
        heading: "Odzyskaj swoją przestrzeń na świeżym powietrzu.",
        paragraphs: [
          "Poranna kawa na tarasie. Popołudnia nad basenem. Kolacja z przyjaciółmi.",
          "X9 zaprojektowano tak, by naturalnie wpisywał się w miejsca, w których spędzasz czas na zewnątrz."
        ],
        scenes: [
          { num: "01", label: "Ogrody i podwórka", image: RES_BACKYARDS, alt: "THANOSQUITO X9 w nowoczesnym ogrodzie" },
          { num: "02", label: "Tarasy i patio", image: RES_PATIOS, alt: "THANOSQUITO X9 na nowoczesnym tarasie" },
          { num: "03", label: "Strefy basenowe", image: RES_POOLSIDE, alt: "THANOSQUITO X9 przy basenie" },
          { num: "04", label: "Jadalnie na zewnątrz", image: RES_DINING, alt: "THANOSQUITO X9 w strefie jadalnej na zewnątrz" }
        ],
        footTitle: "Ok. 750 m² (8 000 sq. ft.)",
        footSub: "Znamionowy obszar działania",
        ctaLabel: "Kup X9",
        ctaHref: "/products/#order-x9"
      },
      commercial: {
        tabLabel: "Komercyjny",
        heading: "Ochrona przed komarami dla Twojego biznesu.",
        paragraphs: [
          "Dla hoteli, kurortów, restauracji i zagospodarowanych przestrzeni komercyjnych, gdzie liczy się komfort gości."
        ],
        scenes: [
          { num: "01", label: "Hotele i kurorty", image: COM_HOTELS, alt: "THANOSQUITO X9 na placu komercyjnym" },
          { num: "02", label: "Strefy gastronomiczne", image: COM_DINING, alt: "THANOSQUITO X9 przy basenie hotelowym" },
          { num: "03", label: "Obiekty eventowe i rekreacyjne", image: COM_EVENTS, alt: "THANOSQUITO X9 w obiekcie eventowym i rekreacyjnym" },
          { num: "04", label: "Tereny komercyjne", image: COM_LANDSCAPES, alt: "THANOSQUITO X9 na terenie zielonym" }
        ],
        footTitle: "Planujesz projekt na zewnątrz?",
        footSub: "Omów potrzeby swojego obiektu w zakresie ochrony przed komarami z naszym zespołem.",
        ctaLabel: "Porozmawiajmy o projekcie",
        ctaHref: "/contact/"
      }
    }
  },
  sv: {
    eyebrow: "MÅNGSIDIGA UTOMHUSMILJÖER",
    title: "Utformad för platserna som betyder något.",
    modes: {
      residential: {
        tabLabel: "Privat",
        heading: "Ta tillbaka din uteplats.",
        paragraphs: [
          "Morgonkaffe på terrassen. Eftermiddagar vid poolen. Middag med vänner.",
          "X9 är utformad för att smälta in naturligt där du tillbringar tid utomhus."
        ],
        scenes: [
          { num: "01", label: "Trädgårdar", image: RES_BACKYARDS, alt: "THANOSQUITO X9 i modern trädgård" },
          { num: "02", label: "Uteplatser & däck", image: RES_PATIOS, alt: "THANOSQUITO X9 på solig uteplats" },
          { num: "03", label: "Poolområden", image: RES_POOLSIDE, alt: "THANOSQUITO X9 vid poolen" },
          { num: "04", label: "Utomhusservering", image: RES_DINING, alt: "THANOSQUITO X9 vid matplats utomhus" }
        ],
        footTitle: "Ca 750 m² (8 000 sq. ft.)",
        footSub: "Beräknad täckningsyta",
        ctaLabel: "Köp X9",
        ctaHref: "/products/#order-x9"
      },
      commercial: {
        tabLabel: "Kommersiellt",
        heading: "Myggkontroll utomhus för din verksamhet.",
        paragraphs: [
          "För hotell, resorter, restauranger och anlagda kommersiella miljöer där gästupplevelsen är avgörande."
        ],
        scenes: [
          { num: "01", label: "Hotell & resorter", image: COM_HOTELS, alt: "THANOSQUITO X9 på kommersiell plats" },
          { num: "02", label: "Uteserveringar", image: COM_DINING, alt: "THANOSQUITO X9 vid hotellpool" },
          { num: "03", label: "Event- & fritidsmiljöer", image: COM_EVENTS, alt: "THANOSQUITO X9 i en event- och fritidsmiljö" },
          { num: "04", label: "Kommersiella ytor", image: COM_LANDSCAPES, alt: "THANOSQUITO X9 på kommersiell grönyta" }
        ],
        footTitle: "Planerar du ett utomhusprojekt?",
        footSub: "Diskutera din anläggnings behov av myggkontroll med vårt team.",
        ctaLabel: "Låt oss tala om ditt projekt",
        ctaHref: "/contact/"
      }
    }
  },
  no: {
    eyebrow: "ALLSIDIGE UTENDØRSBRUK",
    title: "Utformet for stedene som betyr noe.",
    modes: {
      residential: {
        tabLabel: "Privat",
        heading: "Ta tilbake uterommet ditt.",
        paragraphs: [
          "Morgenkaffe på terrassen. Ettermiddager ved bassenget. Middag med venner.",
          "X9 er utformet for å passe naturlig inn der du tilbringer tid utendørs."
        ],
        scenes: [
          { num: "01", label: "Hager og bakgårder", image: RES_BACKYARDS, alt: "THANOSQUITO X9 i moderne hage" },
          { num: "02", label: "Terrasser og dekker", image: RES_PATIOS, alt: "THANOSQUITO X9 på solrik terrasse" },
          { num: "03", label: "Bassengområder", image: RES_POOLSIDE, alt: "THANOSQUITO X9 ved bassenget" },
          { num: "04", label: "Utendørs servering", image: RES_DINING, alt: "THANOSQUITO X9 ved utendørs spiseplass" }
        ],
        footTitle: "Ca. 750 m² (8 000 sq. ft.)",
        footSub: "Nominelt dekningsområde",
        ctaLabel: "Kjøp X9",
        ctaHref: "/products/#order-x9"
      },
      commercial: {
        tabLabel: "Næring",
        heading: "Utendørs myggkontroll for bedriften din.",
        paragraphs: [
          "For hoteller, resorter, restauranter og kommersielle uteområder der gjesteopplevelsen er viktig."
        ],
        scenes: [
          { num: "01", label: "Hoteller & resorter", image: COM_HOTELS, alt: "THANOSQUITO X9 på kommersiell plass" },
          { num: "02", label: "Uteservering", image: COM_DINING, alt: "THANOSQUITO X9 ved hotellbasseng" },
          { num: "03", label: "Event- og fritidsområder", image: COM_EVENTS, alt: "THANOSQUITO X9 i et event- og fritidsområde" },
          { num: "04", label: "Kommersielle anlegg", image: COM_LANDSCAPES, alt: "THANOSQUITO X9 i grøntanlegg" }
        ],
        footTitle: "Planlegger du et utendørsprosjekt?",
        footSub: "Diskuter stedets behov for myggkontroll med teamet vårt.",
        ctaLabel: "La oss snakke om prosjektet ditt",
        ctaHref: "/contact/"
      }
    }
  },
  da: {
    eyebrow: "ALSIDIGE UDENDØRSOMRÅDER",
    title: "Designet til de rum, der betyder noget.",
    modes: {
      residential: {
        tabLabel: "Privat",
        heading: "Generobr dit udeliv.",
        paragraphs: [
          "Morgenkaffe på terrassen. Eftermiddage ved poolen. Middag med venner.",
          "X9 er designet til at passe naturligt ind i de rum, hvor du tilbringer tid udendørs."
        ],
        scenes: [
          { num: "01", label: "Haver & baggårde", image: RES_BACKYARDS, alt: "THANOSQUITO X9 i moderne have" },
          { num: "02", label: "Terrasser & dæk", image: RES_PATIOS, alt: "THANOSQUITO X9 på solrig terrasse" },
          { num: "03", label: "Poolområder", image: RES_POOLSIDE, alt: "THANOSQUITO X9 ved poolen" },
          { num: "04", label: "Udendørs spisning", image: RES_DINING, alt: "THANOSQUITO X9 ved udendørs spiseområde" }
        ],
        footTitle: "Ca. 750 m² (8.000 sq. ft.)",
        footSub: "Nominelt dækningsområde",
        ctaLabel: "Køb X9",
        ctaHref: "/products/#order-x9"
      },
      commercial: {
        tabLabel: "Erhverv",
        heading: "Udendørs myggebekæmpelse til din virksomhed.",
        paragraphs: [
          "Til hoteller, resorts, restauranter og erhvervsarealer, hvor gæsteoplevelsen er i fokus."
        ],
        scenes: [
          { num: "01", label: "Hoteller & resorts", image: COM_HOTELS, alt: "THANOSQUITO X9 på kommerciel plads" },
          { num: "02", label: "Udeservering", image: COM_DINING, alt: "THANOSQUITO X9 ved hotelpool" },
          { num: "03", label: "Event- og fritidssteder", image: COM_EVENTS, alt: "THANOSQUITO X9 på et event- og fritidssted" },
          { num: "04", label: "Erhvervslandskaber", image: COM_LANDSCAPES, alt: "THANOSQUITO X9 i grønt erhvervsområde" }
        ],
        footTitle: "Planlægger du et udendørsprojekt?",
        footSub: "Tal med vores team om dit steds behov for myggebekæmpelse.",
        ctaLabel: "Lad os tale om dit projekt",
        ctaHref: "/contact/"
      }
    }
  },
  it: {
    eyebrow: "APPLICAZIONI ESTERNE VERSATILI",
    title: "Progettato per gli spazi che contano.",
    modes: {
      residential: {
        tabLabel: "Residenziale",
        heading: "Riconquista i tuoi spazi all’aperto.",
        paragraphs: [
          "Il caffè del mattino in terrazza. I pomeriggi a bordo piscina. Le cene con gli amici.",
          "X9 è progettato per integrarsi con naturalezza nei luoghi in cui trascorri il tuo tempo all’aperto."
        ],
        scenes: [
          { num: "01", label: "Giardini e cortili", image: RES_BACKYARDS, alt: "THANOSQUITO X9 in un giardino residenziale moderno" },
          { num: "02", label: "Terrazze e patio", image: RES_PATIOS, alt: "THANOSQUITO X9 su una terrazza soleggiata" },
          { num: "03", label: "Aree piscina", image: RES_POOLSIDE, alt: "THANOSQUITO X9 vicino a una piscina moderna" },
          { num: "04", label: "Zone pranzo esterne", image: RES_DINING, alt: "THANOSQUITO X9 in una zona pranzo all’aperto" }
        ],
        footTitle: "Circa 750 m² (8.000 sq. ft.)",
        footSub: "Area di copertura nominale",
        ctaLabel: "Acquista X9",
        ctaHref: "/products/#order-x9"
      },
      commercial: {
        tabLabel: "Commerciale",
        heading: "Controllo delle zanzare all’aperto per la tua attività.",
        paragraphs: [
          "Per hotel, resort, ristoranti e spazi commerciali curati dove l’esperienza degli ospiti conta davvero."
        ],
        scenes: [
          { num: "01", label: "Hotel e resort", image: COM_HOTELS, alt: "THANOSQUITO X9 in un resort di lusso" },
          { num: "02", label: "Ristorazione esterna", image: COM_DINING, alt: "THANOSQUITO X9 in un ristorante all’aperto" },
          { num: "03", label: "Eventi e tempo libero", image: COM_EVENTS, alt: "THANOSQUITO X9 in una location per eventi" },
          { num: "04", label: "Aree verdi commerciali", image: COM_LANDSCAPES, alt: "THANOSQUITO X9 in uno spazio commerciale" }
        ],
        footTitle: "Stai pianificando un progetto esterno?",
        footSub: "Parla con il nostro team delle esigenze di controllo zanzare del tuo spazio.",
        ctaLabel: "Parliamo del tuo progetto",
        ctaHref: "/contact/"
      }
    }
  },
  pt: {
    eyebrow: "APLICAÇÕES EXTERIORES VERSÁTEIS",
    title: "Concebido para os espaços que importam.",
    modes: {
      residential: {
        tabLabel: "Residencial",
        heading: "Recupere os seus espaços exteriores.",
        paragraphs: [
          "O café da manhã no terraço. Tardes à beira da piscina. Jantares com amigos.",
          "O X9 foi concebido para se integrar naturalmente nos locais onde passa tempo ao ar livre."
        ],
        scenes: [
          { num: "01", label: "Jardins e quintais", image: RES_BACKYARDS, alt: "THANOSQUITO X9 num jardim residencial moderno" },
          { num: "02", label: "Terraços e decks", image: RES_PATIOS, alt: "THANOSQUITO X9 num terraço ensolarado" },
          { num: "03", label: "Zonas de piscina", image: RES_POOLSIDE, alt: "THANOSQUITO X9 junto a uma piscina moderna" },
          { num: "04", label: "Refeições ao ar livre", image: RES_DINING, alt: "THANOSQUITO X9 numa área de refeições exterior" }
        ],
        footTitle: "Aprox. 750 m² (8 000 sq. ft.)",
        footSub: "Área de cobertura nominal",
        ctaLabel: "Comprar X9",
        ctaHref: "/products/#order-x9"
      },
      commercial: {
        tabLabel: "Comercial",
        heading: "Controlo de mosquitos exterior para o seu negócio.",
        paragraphs: [
          "Para hotéis, resorts, restaurantes e espaços comerciais ajardinados onde a experiência do cliente é essencial."
        ],
        scenes: [
          { num: "01", label: "Hotéis e resorts", image: COM_HOTELS, alt: "THANOSQUITO X9 num resort de luxo" },
          { num: "02", label: "Restauração exterior", image: COM_DINING, alt: "THANOSQUITO X9 num restaurante ao ar livre" },
          { num: "03", label: "Eventos e lazer", image: COM_EVENTS, alt: "THANOSQUITO X9 num espaço de eventos e lazer" },
          { num: "04", label: "Paisagens comerciais", image: COM_LANDSCAPES, alt: "THANOSQUITO X9 num espaço comercial ajardinado" }
        ],
        footTitle: "Está a planear um projeto exterior?",
        footSub: "Fale com a nossa equipa sobre as necessidades de controlo de mosquitos do seu local.",
        ctaLabel: "Vamos falar sobre o seu projeto",
        ctaHref: "/contact/"
      }
    }
  },
  el: {
    eyebrow: "ΕΥΕΛΙΚΤΕΣ ΕΞΩΤΕΡΙΚΕΣ ΕΦΑΡΜΟΓΕΣ",
    title: "Σχεδιασμένο για τους χώρους που μετρούν.",
    modes: {
      residential: {
        tabLabel: "Οικιακή χρήση",
        heading: "Ανακτήστε τον εξωτερικό σας χώρο.",
        paragraphs: [
          "Πρωινός καφές στη βεράντα. Απογεύματα δίπλα στην πισίνα. Δείπνο με φίλους.",
          "Το X9 έχει σχεδιαστεί για να εντάσσεται φυσικά στα μέρη όπου περνάτε χρόνο σε εξωτερικούς χώρους."
        ],
        scenes: [
          { num: "01", label: "Κήποι και αυλές", image: RES_BACKYARDS, alt: "THANOSQUITO X9 σε σύγχρονο οικιακό κήπο" },
          { num: "02", label: "Βεράντες και ντεκ", image: RES_PATIOS, alt: "THANOSQUITO X9 σε ηλιόλουστη βεράντα" },
          { num: "03", label: "Χώροι πισίνας", image: RES_POOLSIDE, alt: "THANOSQUITO X9 δίπλα σε σύγχρονη πισίνα" },
          { num: "04", label: "Εξωτερική τραπεζαρία", image: RES_DINING, alt: "THANOSQUITO X9 σε εξωτερικό χώρο φαγητού" }
        ],
        footTitle: "Περίπου 750 m² (8.000 sq. ft.)",
        footSub: "Ονομαστική περιοχή κάλυψης",
        ctaLabel: "Αγοράστε το X9",
        ctaHref: "/products/#order-x9"
      },
      commercial: {
        tabLabel: "Επαγγελματική χρήση",
        heading: "Έλεγχος κουνουπιών εξωτερικού χώρου για την επιχείρησή σας.",
        paragraphs: [
          "Για ξενοδοχεία, θέρετρα, εστιατόρια και διαμορφωμένους επαγγελματικούς χώρους όπου η εμπειρία του επισκέπτη έχει σημασία."
        ],
        scenes: [
          { num: "01", label: "Ξενοδοχεία και θέρετρα", image: COM_HOTELS, alt: "THANOSQUITO X9 σε πολυτελές θέρετρο" },
          { num: "02", label: "Εξωτερική εστίαση", image: COM_DINING, alt: "THANOSQUITO X9 σε υπαίθριο εστιατόριο" },
          { num: "03", label: "Χώροι εκδηλώσεων και αναψυχής", image: COM_EVENTS, alt: "THANOSQUITO X9 σε χώρο εκδηλώσεων" },
          { num: "04", label: "Επαγγελματικοί χώροι πρασίνου", image: COM_LANDSCAPES, alt: "THANOSQUITO X9 σε επαγγελματικό υπαίθριο χώρο" }
        ],
        footTitle: "Σχεδιάζετε ένα εξωτερικό έργο;",
        footSub: "Συζητήστε με την ομάδα μας τις ανάγκες ελέγχου κουνουπιών του χώρου σας.",
        ctaLabel: "Ας μιλήσουμε για το έργο σας",
        ctaHref: "/contact/"
      }
    }
  },
  ar: {
    eyebrow: "تطبيقات خارجية متعددة الاستخدامات",
    title: "صُمم للمساحات التي تهمك.",
    modes: {
      residential: {
        tabLabel: "سكني",
        heading: "استعد مساحاتك الخارجية.",
        paragraphs: [
          "قهوة الصباح في الفناء. ظهيرات هادئة بجانب المسبح. عشاء مع الأصدقاء.",
          "صُمم X9 ليندمج بشكل طبيعي في الأماكن التي تقضي فيها وقتك في الهواء الطلق."
        ],
        scenes: [
          { num: "01", label: "الحدائق والأفنية", image: RES_BACKYARDS, alt: "THANOSQUITO X9 في حديقة منزلية حديثة" },
          { num: "02", label: "التراسات والأسطح الخشبية", image: RES_PATIOS, alt: "THANOSQUITO X9 على تراس مشمس" },
          { num: "03", label: "مناطق المسبح", image: RES_POOLSIDE, alt: "THANOSQUITO X9 بجانب مسبح منزلي حديث" },
          { num: "04", label: "مناطق تناول الطعام الخارجية", image: RES_DINING, alt: "THANOSQUITO X9 في منطقة طعام خارجية" }
        ],
        footTitle: "نحو 750 m² (8,000 sq. ft.)",
        footSub: "مساحة التغطية المقدّرة",
        ctaLabel: "تسوّق X9",
        ctaHref: "/products/#order-x9"
      },
      commercial: {
        tabLabel: "تجاري",
        heading: "مكافحة البعوض في الهواء الطلق لعملك.",
        paragraphs: [
          "للفنادق والمنتجعات والمطاعم والمساحات التجارية المنسقة حيث تكون تجربة الضيوف في مقدمة الأولويات."
        ],
        scenes: [
          { num: "01", label: "الفنادق والمنتجعات", image: COM_HOTELS, alt: "THANOSQUITO X9 في منتجع فاخر" },
          { num: "02", label: "المطاعم الخارجية", image: COM_DINING, alt: "THANOSQUITO X9 في مطعم خارجي" },
          { num: "03", label: "الفعاليات والترفيه", image: COM_EVENTS, alt: "THANOSQUITO X9 في موقع فعاليات وترفيه" },
          { num: "04", label: "المساحات التجارية المنسقة", image: COM_LANDSCAPES, alt: "THANOSQUITO X9 في ساحة تجارية حديثة" }
        ],
        footTitle: "هل تخطط لمشروع خارجي؟",
        footSub: "ناقش احتياجات موقعك لمكافحة البعوض مع فريقنا.",
        ctaLabel: "تحدث معنا عن مشروعك",
        ctaHref: "/contact/"
      }
    }
  }
};
