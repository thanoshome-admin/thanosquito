export interface HomeBiomimeticCopy {
  attractionEyebrow: string;
  attractionTitleLine1: string;
  attractionTitleLine2: string;
  attractionDesc: string;
  cues: [string, string, string, string, string];
  step1Eyebrow: string;
  step1Title: string;
  step1Desc: string;
  step2Eyebrow: string;
  step2Title: string;
  step2Desc: string;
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
    step1Eyebrow: "01 — ATTRACTION",
    step1Title: "Attracted by Signals.",
    step1Desc:
      "X9 recreates multiple host-associated sensory cues to attract host-seeking female mosquitoes.",
    step2Eyebrow: "02 — CAPTURE",
    step2Title: "Captured by Airflow.",
    step2Desc:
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
    step1Eyebrow: "01 — ANZIEHUNG",
    step1Title: "Durch Signale angelockt.",
    step1Desc:
      "X9 bildet mehrere wirtsbezogene Sinnessignale nach, um wirtssuchende weibliche Stechmücken anzulocken.",
    step2Eyebrow: "02 — ERFASSUNG",
    step2Title: "Per Luftstrom erfasst.",
    step2Desc:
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
    step1Eyebrow: "01 — ATTRACTION",
    step1Title: "Attirés par les signaux.",
    step1Desc:
      "X9 recrée plusieurs signaux sensoriels associés à l’hôte pour attirer les moustiques femelles en quête d’un hôte.",
    step2Eyebrow: "02 — CAPTURE",
    step2Title: "Capturés par le flux d’air.",
    step2Desc:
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
    step1Eyebrow: "01 — ATRACCIÓN",
    step1Title: "Atraídos por señales.",
    step1Desc:
      "X9 recrea múltiples señales sensoriales asociadas al huésped para atraer a los mosquitos hembra en busca de huésped.",
    step2Eyebrow: "02 — CAPTURA",
    step2Title: "Capturados por flujo de aire.",
    step2Desc:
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
    step1Eyebrow: "01 — AANTREKKING",
    step1Title: "Aangetrokken door signalen.",
    step1Desc:
      "X9 bootst meerdere gastheergerelateerde zintuiglijke signalen na om gastheerzoekende vrouwelijke muggen aan te trekken.",
    step2Eyebrow: "02 — VANGST",
    step2Title: "Gevangen door luchtstroom.",
    step2Desc:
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
    step1Eyebrow: "01 — WABIENIE",
    step1Title: "Przyciągane sygnałami.",
    step1Desc:
      "X9 odtwarza wiele bodźców sensorycznych charakterystycznych dla gospodarza, aby przyciągać samice komarów poszukujące żywiciela.",
    step2Eyebrow: "02 — WYŁAPYWANIE",
    step2Title: "Schwytane przez przepływ powietrza.",
    step2Desc:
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
    step1Eyebrow: "01 — LOCKELSE",
    step1Title: "Lockas av signaler.",
    step1Desc:
      "X9 återskapar flera värdrelaterade sinnessignaler för att locka till sig värdsökande honmyggor.",
    step2Eyebrow: "02 — FÅNGST",
    step2Title: "Fångas med luftflöde.",
    step2Desc:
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
    step1Eyebrow: "01 — TILTREKNING",
    step1Title: "Tiltrukket av signaler.",
    step1Desc:
      "X9 gjenskaper flere vertsrelaterte sansesignaler for å tiltrekke vertssøkende hunnmygg.",
    step2Eyebrow: "02 — FANGST",
    step2Title: "Fanget av luftstrøm.",
    step2Desc:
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
    step1Eyebrow: "01 — TILTRÆKNING",
    step1Title: "Tiltrukket af signaler.",
    step1Desc:
      "X9 genskaber flere værtsrelaterede sansesignaler for at tiltrække værtssøgende hunmyg.",
    step2Eyebrow: "02 — FANGST",
    step2Title: "Fanget af luftstrøm.",
    step2Desc:
      "Vores undertrykssystem trækker myggene ind i opsamlingskammeret, hvor vedvarende luftstrøm gradvist udtørrer dem.",
    captureEmphasis: "Ingen spray. Ingen stød."
  },
  it: {
    attractionEyebrow: "ATTRAZIONE BIOMIMETICA",
    attractionTitleLine1: "Le zanzare seguono i segnali.",
    attractionTitleLine2: "Noi li ricreiamo.",
    attractionDesc:
      "X9 imita i segnali sensoriali di un ospite umano per attirare le zanzare femmine in cerca di sangue.",
    cues: [
      "CO₂ (Respiro)",
      "Odore umano",
      "Calore corporeo",
      "Umidità",
      "Segnali visivi"
    ],
    step1Eyebrow: "01 — ATTRAZIONE",
    step1Title: "Attratte dai segnali.",
    step1Desc:
      "X9 ricrea molteplici segnali sensoriali associati all’ospite per attirare le zanzare femmine in ricerca attiva.",
    step2Eyebrow: "02 — CATTURA",
    step2Title: "Catturate dal flusso d’aria.",
    step2Desc:
      "Il nostro sistema a pressione negativa attira le zanzare nella camera di raccolta, dove un flusso d’aria costante le disidrata gradualmente.",
    captureEmphasis: "Nessuno spray. Nessuna scossa."
  },
  pt: {
    attractionEyebrow: "ATRAÇÃO BIOMIMÉTICA",
    attractionTitleLine1: "Os mosquitos seguem sinais.",
    attractionTitleLine2: "Nós recriamo-los.",
    attractionDesc:
      "O X9 imita os sinais sensoriais de um hospedeiro humano para atrair mosquitos fêmea em busca de sangue.",
    cues: [
      "CO₂ (Respiração)",
      "Odor humano",
      "Calor corporal",
      "Humidade",
      "Sinais visuais"
    ],
    step1Eyebrow: "01 — ATRAÇÃO",
    step1Title: "Atraídos por sinais.",
    step1Desc:
      "O X9 recria múltiplos sinais sensoriais associados ao hospedeiro para atrair mosquitos fêmea à procura de hospedeiro.",
    step2Eyebrow: "02 — CAPTURA",
    step2Title: "Capturados por fluxo de ar.",
    step2Desc:
      "O nosso sistema de captura por pressão negativa atrai os mosquitos para a câmara de recolha, onde um fluxo de ar contínuo os desidrata gradualmente.",
    captureEmphasis: "Sem pulverizações. Sem choques."
  },
  el: {
    attractionEyebrow: "ΒΙΟΜΙΜΗΤΙΚΗ ΠΡΟΣΕΛΚΥΣΗ",
    attractionTitleLine1: "Τα κουνούπια ακολουθούν σήματα.",
    attractionTitleLine2: "Εμείς τα αναπαράγουμε.",
    attractionDesc:
      "Το X9 μιμείται τα αισθητηριακά σήματα ενός ανθρώπινου ξενιστή για να προσελκύει θηλυκά κουνούπια που αναζητούν αίμα.",
    cues: [
      "CO₂ (Αναπνοή)",
      "Ανθρώπινη οσμή",
      "Θερμότητα σώματος",
      "Υγρασία",
      "Οπτικά σήματα"
    ],
    step1Eyebrow: "01 — ΠΡΟΣΕΛΚΥΣΗ",
    step1Title: "Προσελκύονται από σήματα.",
    step1Desc:
      "Το X9 αναπαράγει πολλαπλά αισθητηριακά σήματα που σχετίζονται με τον ξενιστή για να προσελκύει θηλυκά κουνούπια σε αναζήτηση τροφής.",
    step2Eyebrow: "02 — ΣΥΛΛΗΨΗ",
    step2Title: "Συλλαμβάνονται με ροή αέρα.",
    step2Desc:
      "Το σύστημα αρνητικής πίεσης οδηγεί τα κουνούπια στον θάλαμο συλλογής, όπου η συνεχής ροή αέρα τα αφυδατώνει σταδιακά.",
    captureEmphasis: "Χωρίς ψεκασμό. Χωρίς ηλεκτροπληξία."
  },
  ar: {
    attractionEyebrow: "الجذب بالمحاكاة الحيوية",
    attractionTitleLine1: "البعوض يتبع الإشارات.",
    attractionTitleLine2: "ونحن نعيد ابتكارها.",
    attractionDesc:
      "يحاكي X9 الإشارات الحسية للعائل البشري لجذب إناث البعوض الباحثة عن وجبة دم.",
    cues: [
      "CO₂ (التنفس)",
      "رائحة الإنسان",
      "حرارة الجسم",
      "الرطوبة",
      "الإشارات البصرية"
    ],
    step1Eyebrow: "01 — الجذب",
    step1Title: "تنجذب بالإشارات.",
    step1Desc:
      "يعيد X9 توليد عدة إشارات حسية مرتبطة بالعائل لجذب إناث البعوض الباحثة عن عائل.",
    step2Eyebrow: "02 — الاصطياد",
    step2Title: "تُصطاد بتدفق الهواء.",
    step2Desc:
      "يسحب نظام الضغط السلبي البعوض إلى حجرة الجمع، حيث يعمل تدفق الهواء المستمر على تجفيفه تدريجياً.",
    captureEmphasis: "بدون رش كيميائي. بدون صعق كهربائي."
  }
};
