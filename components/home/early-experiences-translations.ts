export interface EarlyExperienceItem {
  num: string;
  title: string;
  body: string;
}

export interface HomeEarlyExperiencesCopy {
  eyebrow: string;
  title: string;
  description: string;
  items: [EarlyExperienceItem, EarlyExperienceItem, EarlyExperienceItem];
  previewNote: string;
}

export const HOME_EARLY_EXPERIENCES_TRANSLATIONS: Record<string, HomeEarlyExperiencesCopy> = {
  en: {
    eyebrow: "EARLY USER EXPERIENCES",
    title: "Early Experiences with X9.",
    description: "Real-world perspectives on a different approach to outdoor mosquito control.",
    items: [
      {
        num: "01",
        title: "Mosquito Capture",
        body: "Being able to see the mosquitoes collected inside the unit makes it easier to understand how the system works."
      },
      {
        num: "02",
        title: "Setup & Everyday Use",
        body: "The setup process is straightforward, and the controls are easy to understand, making X9 simple to incorporate into an outdoor routine."
      },
      {
        num: "03",
        title: "Life Without Gas Tanks",
        body: "Not having to purchase, store, or replace external gas tanks makes managing the system much more convenient."
      }
    ],
    previewNote: "Preview sample content — to be replaced with verified early trial feedback prior to launch."
  },
  de: {
    eyebrow: "ERSTE NUTZERERFAHRUNGEN",
    title: "Erste Erfahrungen mit X9.",
    description: "Eindrücke aus der Praxis zu einem neuen Ansatz der Mückenbekämpfung im Freien.",
    items: [
      {
        num: "01",
        title: "Mückenfang",
        body: "Die im Gerät gesammelten Mücken sehen zu können, macht die Funktionsweise des Systems leichter nachvollziehbar."
      },
      {
        num: "02",
        title: "Aufbau & Alltagsnutzung",
        body: "Die Einrichtung ist unkompliziert und die Bedienung leicht verständlich, sodass sich X9 mühelos in den Alltag im Freien integrieren lässt."
      },
      {
        num: "03",
        title: "Ohne Gasflaschen",
        body: "Keine externen Gasflaschen kaufen, lagern oder austauschen zu müssen, macht den Umgang mit dem System deutlich komfortabler."
      }
    ],
    previewNote: "Vorschau-Beispielinhalt — wird vor dem offiziellen Start durch geprüfte Rückmeldungen aus dem Frühtest ersetzt."
  },
  fr: {
    eyebrow: "PREMIERS RETOURS D’UTILISATEURS",
    title: "Premières expériences avec X9.",
    description: "Des retours concrets sur une approche différente de la lutte anti-moustiques en extérieur.",
    items: [
      {
        num: "01",
        title: "Capture des moustiques",
        body: "Pouvoir voir les moustiques recueillis à l’intérieur de l’appareil permet de mieux comprendre le fonctionnement du système."
      },
      {
        num: "02",
        title: "Installation & usage quotidien",
        body: "L’installation est simple et les commandes sont intuitives, ce qui permet d’intégrer facilement X9 à une routine extérieure."
      },
      {
        num: "03",
        title: "Sans bouteilles de gaz",
        body: "Ne pas avoir à acheter, stocker ni remplacer de bouteilles de gaz externes rend la gestion du système bien plus pratique."
      }
    ],
    previewNote: "Contenu d’exemple en aperçu — à remplacer par des retours d’essai vérifiés avant le lancement."
  },
  es: {
    eyebrow: "PRIMERAS EXPERIENCIAS",
    title: "Primeras experiencias con X9.",
    description: "Perspectivas reales sobre un enfoque diferente para el control de mosquitos en exteriores.",
    items: [
      {
        num: "01",
        title: "Captura de mosquitos",
        body: "Poder ver los mosquitos recogidos en el interior del equipo facilita comprender cómo funciona el sistema."
      },
      {
        num: "02",
        title: "Instalación y uso diario",
        body: "El proceso de instalación es sencillo y los controles son fáciles de entender, lo que permite integrar X9 fácilmente en la rutina exterior."
      },
      {
        num: "03",
        title: "Vida sin bombonas de gas",
        body: "No tener que comprar, almacenar ni sustituir bombonas de gas externas hace que gestionar el sistema sea mucho más cómodo."
      }
    ],
    previewNote: "Contenido de ejemplo en vista previa — se sustituirá por opiniones verificadas de pruebas iniciales antes del lanzamiento."
  },
  nl: {
    eyebrow: "EERSTE GEBRUIKERSERVARINGEN",
    title: "Eerste ervaringen met X9.",
    description: "Praktijkervaringen met een andere aanpak van muggenbestrijding buitenshuis.",
    items: [
      {
        num: "01",
        title: "Muggenvangst",
        body: "De gevangen muggen in het apparaat kunnen zien, maakt het eenvoudiger om te begrijpen hoe het systeem werkt."
      },
      {
        num: "02",
        title: "Installatie & dagelijks gebruik",
        body: "De installatie is overzichtelijk en de bediening is eenvoudig te begrijpen, waardoor X9 moeiteloos past in het dagelijkse buitenleven."
      },
      {
        num: "03",
        title: "Leven zonder gasflessen",
        body: "Geen externe gasflessen hoeven te kopen, op te slaan of te vervangen maakt het beheer van het systeem een stuk praktischer."
      }
    ],
    previewNote: "Voorbeeldinhoud voor voorvertoning — wordt vóór de lancering vervangen door geverifieerde feedback uit de eerste testfase."
  },
  pl: {
    eyebrow: "PIERWSZE OPINIE UŻYTKOWNIKÓW",
    title: "Pierwsze doświadczenia z X9.",
    description: "Praktyczne spojrzenie na inne podejście do ochrony przed komarami na zewnątrz.",
    items: [
      {
        num: "01",
        title: "Odławianie komarów",
        body: "Możliwość zobaczenia komarów zebranych wewnątrz urządzenia ułatwia zrozumienie działania całego systemu."
      },
      {
        num: "02",
        title: "Konfiguracja i codzienna obsługa",
        body: "Proces uruchamiania jest prosty, a panel sterowania przejrzysty, dzięki czemu X9 łatwo włączyć do codziennego użytkowania na zewnątrz."
      },
      {
        num: "03",
        title: "Bez butli z gazem",
        body: "Brak konieczności kupowania, przechowywania i wymiany zewnętrznych butli gazowych sprawia, że obsługa systemu jest znacznie wygodniejsza."
      }
    ],
    previewNote: "Przykładowa treść podglądu — przed premierą zostanie zastąpiona zweryfikowanymi opiniami z wczesnych testów."
  },
  sv: {
    eyebrow: "TIDIGA ANVÄNDARUPPLEVELSER",
    title: "Tidiga erfarenheter av X9.",
    description: "Praktiska perspektiv på ett annorlunda sätt att hantera mygg utomhus.",
    items: [
      {
        num: "01",
        title: "Myggfångst",
        body: "Att kunna se myggorna som samlas inne i enheten gör det lättare att förstå hur systemet fungerar."
      },
      {
        num: "02",
        title: "Installation & vardagsanvändning",
        body: "Installationen är smidig och reglagen är lätta att förstå, vilket gör X9 enkel att få in i en utomhusrutin."
      },
      {
        num: "03",
        title: "Utan gasolflaskor",
        body: "Att slippa köpa, förvara eller byta externa gasolflaskor gör systemet betydligt bekvämare att hantera."
      }
    ],
    previewNote: "Förhandsvisning med exempeltext — ersätts med verifierad feedback från tidiga tester före lansering."
  },
  no: {
    eyebrow: "TIDLIGE BRUKERERFARINGER",
    title: "Tidlige erfaringer med X9.",
    description: "Praktiske perspektiver på en annen tilnærming til utendørs myggkontroll.",
    items: [
      {
        num: "01",
        title: "Myggfangst",
        body: "Å kunne se myggene som samles inne i enheten, gjør det enklere å forstå hvordan systemet fungerer."
      },
      {
        num: "02",
        title: "Oppsett og daglig bruk",
        body: "Oppsettet er enkelt og kontrollene er lette å forstå, slik at X9 enkelt passer inn i en utendørs rutine."
      },
      {
        num: "03",
        title: "Uten gassflasker",
        body: "Å slippe å kjøpe, oppbevare eller bytte eksterne gassflasker gjør det langt enklere å håndtere systemet."
      }
    ],
    previewNote: "Eksempelinnhold for forhåndsvisning — erstattes med verifiserte tilbakemeldinger fra tidlige tester før lansering."
  },
  da: {
    eyebrow: "TIDLIGE BRUGEROPLEVELSER",
    title: "Tidlige erfaringer med X9.",
    description: "Praktiske perspektiver på en anderledes tilgang til udendørs myggebekæmpelse.",
    items: [
      {
        num: "01",
        title: "Myggefangst",
        body: "At kunne se de myg, der samles inde i enheden, gør det lettere at forstå, hvordan systemet fungerer."
      },
      {
        num: "02",
        title: "Opsætning og hverdagsbrug",
        body: "Opsætningen er enkel, og betjeningen er let at forstå, hvilket gør X9 nem at indpasse i en udendørs rutine."
      },
      {
        num: "03",
        title: "Livet uden gasflasker",
        body: "At slippe for at købe, opbevare eller udskifte eksterne gasflasker gør det langt mere bekvemt at håndtere systemet."
      }
    ],
    previewNote: "Eksempelindhold til forhåndsvisning — erstattes med verificeret feedback fra tidlige tests før lancering."
  }
};
