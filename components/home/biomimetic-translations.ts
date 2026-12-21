export interface HomeBiomimeticCopy {
  attractionEyebrow: string;
  attractionTitleLine1: string;
  attractionTitleLine2: string;
  attractionDesc: string;
  cues: [string, string, string, string, string];
  captureEyebrow: string;
  captureTitle: string;
  captureDesc: string;
  captureEmphasis: string;
}

export const HOME_BIOMIMETIC_TRANSLATIONS: Record<string, HomeBiomimeticCopy> = {
  en: {
    attractionEyebrow: "BIOMIMETIC ATTRACTION",
    attractionTitleLine1: "Mosquitoes follow signals.",
    attractionTitleLine2: "We recreate them.",
    attractionDesc:
      "X9 mimics the sensory cues of a human host to attract female mosquitoes seeking a blood meal.",
    cues: [
      "CO₂ (Breath)",
      "Human Scent",
      "Body Heat",
      "Humidity",
      "Visual Cues"
    ],
    captureEyebrow: "AIRFLOW CAPTURE",
    captureTitle: "Captured by Airflow.",
    captureDesc:
      "Our negative-pressure capture system draws mosquitoes into the collection chamber, where sustained airflow gradually dehydrates them.",
    captureEmphasis: "No spraying. No zapping."
  },
  de: {
    attractionEyebrow: "BIOMIMETISCHE ANZIEHUNG",
    attractionTitleLine1: "Mücken folgen Signalen.",
    attractionTitleLine2: "Wir bilden sie nach.",
    attractionDesc:
      "X9 ahmt die Sinnessignale eines menschlichen Wirts nach, um weibliche Stechmücken anzulocken.",
    cues: [
      "CO₂ (Atem)",
      "Körpergeruch",
      "Körperwärme",
      "Feuchtigkeit",
      "Visuelle Reize"
    ],
    captureEyebrow: "LUFTSTROM-ERFASSUNG",
    captureTitle: "Per Luftstrom erfasst.",
    captureDesc:
      "Unser Unterdrucksystem zieht Mücken in die Auffangkammer, wo ein konstanter Luftstrom sie nach und nach dehydriert.",
    captureEmphasis: "Kein Sprühen. Kein Stromstoß."
  },
  fr: {
    attractionEyebrow: "ATTRACTION BIOMIMÉTIQUE",
    attractionTitleLine1: "Les moustiques suivent des signaux.",
    attractionTitleLine2: "Nous les recréons.",
    attractionDesc:
      "X9 reproduit les signaux sensoriels d’un hôte humain pour attirer les moustiques femelles en quête de sang.",
    cues: [
      "CO₂ (Respiration)",
      "Odeur humaine",
      "Chaleur corporelle",
      "Humidité",
      "Signaux visuels"
    ],
    captureEyebrow: "CAPTURE PAR FLUX D’AIR",
    captureTitle: "Capturés par le flux d’air.",
    captureDesc:
      "Notre système de capture par dépression attire les moustiques dans la chambre de collecte, où un flux d’air continu les déshydrate progressivement.",
    captureEmphasis: "Sans pulvérisation. Sans électrocution."
  },
  es: {
    attractionEyebrow: "ATRACCIÓN BIOMIMÉTICA",
    attractionTitleLine1: "Los mosquitos siguen señales.",
    attractionTitleLine2: "Nosotros las recreamos.",
    attractionDesc:
      "X9 imita las señales sensoriales de un huésped humano para atraer a los mosquitos hembra que buscan sangre.",
    cues: [
      "CO₂ (Respiración)",
      "Olor humano",
      "Calor corporal",
      "Humedad",
      "Señales visuales"
    ],
    captureEyebrow: "CAPTURA POR FLUJO DE AIRE",
    captureTitle: "Capturados por flujo de aire.",
    captureDesc:
      "Nuestro sistema de captura por presión negativa atrae a los mosquitos hacia la cámara de recolección, donde el flujo de aire continuo los deshidrata gradualmente.",
    captureEmphasis: "Sin aerosoles. Sin descargas."
  },
  nl: {
    attractionEyebrow: "BIOMIMETISCHE AANTREKKING",
    attractionTitleLine1: "Muggen volgen signalen.",
    attractionTitleLine2: "Wij bootsen ze na.",
    attractionDesc:
      "X9 bootst de zintuiglijke signalen van een menselijke gastheer na om vrouwelijke muggen aan te trekken.",
    cues: [
      "CO₂ (Adem)",
      "Lichaamsgeur",
      "Lichaamswarmte",
      "Vochtigheid",
      "Visuele prikkels"
    ],
    captureEyebrow: "LUCHTSTROOMVANGST",
    captureTitle: "Gevangen door luchtstroom.",
    captureDesc:
      "Ons onderdruksysteem trekt muggen in de opvangkamer, waar een aanhoudende luchtstroom ze geleidelijk uitdroogt.",
    captureEmphasis: "Geen spray. Geen schok."
  },
  pl: {
    attractionEyebrow: "BIOMIMETYCZNE WABIENIE",
    attractionTitleLine1: "Komary podążają za sygnałami.",
    attractionTitleLine2: "My je odtwarzamy.",
    attractionDesc:
      "X9 naśladuje bodźce sensoryczne człowieka, aby przyciągać samice komarów poszukujące krwi.",
    cues: [
      "CO₂ (Oddech)",
      "Zapach człowieka",
      "Ciepło ciała",
      "Wilgotność",
      "Bodźce wzrokowe"
    ],
    captureEyebrow: "WYŁAPYWANIE PRZEPŁYWEM POWIETRZA",
    captureTitle: "Schwytane przez przepływ powietrza.",
    captureDesc:
      "System podciśnienia zasysa komary do komory zbiorczej, gdzie ciągły przepływ powietrza stopniowo je odwadnia.",
    captureEmphasis: "Bez oprysków. Bez porażenia prądem."
  },
  sv: {
    attractionEyebrow: "BIOMIMETISK LOCKELSE",
    attractionTitleLine1: "Myggor följer signaler.",
    attractionTitleLine2: "Vi återskapar dem.",
    attractionDesc:
      "X9 efterliknar en mänsklig värds sinnessignaler för att locka till sig honmyggor som söker blodmål.",
    cues: [
      "CO₂ (Andning)",
      "Mänsklig doft",
      "Kroppsvärme",
      "Luftfuktighet",
      "Visuella signaler"
    ],
    captureEyebrow: "LUFTFLÖDESFÅNGST",
    captureTitle: "Fångas med luftflöde.",
    captureDesc:
      "Vårt undertryckssystem drar in myggorna i uppsamlingskammaren, där ett jämnt luftflöde gradvis torkar ut dem.",
    captureEmphasis: "Ingen spray. Ingen elchock."
  },
  no: {
    attractionEyebrow: "BIOMIMETISK TILTREKNING",
    attractionTitleLine1: "Mygg følger signaler.",
    attractionTitleLine2: "Vi gjenskaper dem.",
    attractionDesc:
      "X9 etterligner sansesignalene til en menneskelig vert for å tiltrekke hunnmygg som søker et blodmåltid.",
    cues: [
      "CO₂ (Pust)",
      "Menneskelig lukt",
      "Kroppsvarme",
      "Luftfuktighet",
      "Visuelle signaler"
    ],
    captureEyebrow: "LUFTSTRØMSFANGST",
    captureTitle: "Fanget av luftstrøm.",
    captureDesc:
      "Vårt undertrykkssystem trekker myggen inn i oppsamlingskammeret, der vedvarende luftstrøm gradvis tørker dem ut.",
    captureEmphasis: "Ingen spray. Ingen støt."
  },
  da: {
    attractionEyebrow: "BIOMIMETISK TILTRÆKNING",
    attractionTitleLine1: "Myg følger signaler.",
    attractionTitleLine2: "Vi genskaber dem.",
    attractionDesc:
      "X9 efterligner en menneskelig værts sansesignaler for at tiltrække hunmyg, der søger et blodmåltid.",
    cues: [
      "CO₂ (Ånde)",
      "Menneskelig duft",
      "Kropsvarme",
      "Luftfugtighed",
      "Visuelle signaler"
    ],
    captureEyebrow: "LUFTSTRØMSFANGST",
    captureTitle: "Fanget af luftstrøm.",
    captureDesc:
      "Vores undertrykssystem trækker myggene ind i opsamlingskammeret, hvor vedvarende luftstrøm gradvist udtørrer dem.",
    captureEmphasis: "Ingen spray. Ingen stød."
  }
};
