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
}

export const HOME_EARLY_EXPERIENCES_TRANSLATIONS: Record<string, HomeEarlyExperiencesCopy> = {
  en: {
    eyebrow: "THE X9 EXPERIENCE",
    title: "Experience the Difference.",
    description: "A different approach to mosquito control, designed around everyday outdoor living.",
    items: [
      {
        num: "01",
        title: "Mosquito Capture",
        body: "See what X9 captures. The collection chamber makes it easy to check captured mosquitoes and observe the system in action."
      },
      {
        num: "02",
        title: "Setup & Everyday Use",
        body: "From initial setup to everyday operation, X9 is designed to fit naturally into your outdoor routine, with intuitive controls and straightforward maintenance."
      },
      {
        num: "03",
        title: "Life Without Gas Tanks",
        body: "No external gas tanks to purchase, store, or replace. An integrated CO₂ supply simplifies everyday operation."
      }
    ]
  },
  de: {
    eyebrow: "DAS X9-ERLEBNIS",
    title: "Erleben Sie den Unterschied.",
    description: "Ein neuer Ansatz zur Mückenbekämpfung, entwickelt für den Alltag im Freien.",
    items: [
      {
        num: "01",
        title: "Mückenfang",
        body: "Sehen Sie, was X9 einfängt. In der Auffangkammer lassen sich gefangene Mücken einfach überprüfen und die Arbeit des Systems direkt beobachten."
      },
      {
        num: "02",
        title: "Aufbau & Alltagsnutzung",
        body: "Vom ersten Aufbau bis zum täglichen Betrieb fügt sich X9 mit intuitiver Bedienung und unkomplizierter Pflege ganz natürlich in Ihren Alltag im Freien ein."
      },
      {
        num: "03",
        title: "Ohne Gasflaschen",
        body: "Keine externen Gasflaschen zum Kaufen, Lagern oder Austauschen. Eine integrierte CO₂-Versorgung vereinfacht den täglichen Betrieb."
      }
    ]
  },
  fr: {
    eyebrow: "L’EXPÉRIENCE X9",
    title: "Découvrez la différence.",
    description: "Une approche différente de la lutte anti-moustiques, pensée pour la vie en plein air au quotidien.",
    items: [
      {
        num: "01",
        title: "Capture des moustiques",
        body: "Voyez ce que X9 capture. La chambre de collecte permet de vérifier facilement les moustiques capturés et d’observer le système en action."
      },
      {
        num: "02",
        title: "Installation & usage quotidien",
        body: "De la première installation à l’utilisation quotidienne, X9 s’intègre naturellement à votre routine extérieure grâce à des commandes intuitives et un entretien simple."
      },
      {
        num: "03",
        title: "Sans bouteilles de gaz",
        body: "Plus besoin d’acheter, de stocker ni de remplacer des bouteilles de gaz externes. Une alimentation intégrée en CO₂ simplifie le fonctionnement quotidien."
      }
    ]
  },
  es: {
    eyebrow: "LA EXPERIENCIA X9",
    title: "Experimenta la diferencia.",
    description: "Un enfoque diferente para el control de mosquitos, diseñado para la vida diaria al aire libre.",
    items: [
      {
        num: "01",
        title: "Captura de mosquitos",
        body: "Mira lo que captura X9. La cámara de recolección facilita comprobar los mosquitos atrapados y observar el sistema en funcionamiento."
      },
      {
        num: "02",
        title: "Instalación y uso diario",
        body: "Desde la instalación inicial hasta el uso cotidiano, X9 está diseñado para integrarse de forma natural en tu rutina exterior, con controles intuitivos y un mantenimiento sencillo."
      },
      {
        num: "03",
        title: "Vida sin bombonas de gas",
        body: "Sin bombonas de gas externas que comprar, almacenar ni sustituir. Un suministro integrado de CO₂ simplifica la operación diaria."
      }
    ]
  },
  nl: {
    eyebrow: "DE X9-ERVARING",
    title: "Ervaar het verschil.",
    description: "Een andere aanpak van muggenbestrijding, ontworpen rond het dagelijkse buitenleven.",
    items: [
      {
        num: "01",
        title: "Muggenvangst",
        body: "Zie wat X9 vangt. De opvangkamer maakt het eenvoudig om gevangen muggen te controleren en het systeem in werking te zien."
      },
      {
        num: "02",
        title: "Installatie & dagelijks gebruik",
        body: "Van de eerste installatie tot het dagelijkse gebruik past X9 van nature in uw buitenroutine, met intuïtieve bediening en eenvoudig onderhoud."
      },
      {
        num: "03",
        title: "Leven zonder gasflessen",
        body: "Geen externe gasflessen meer om te kopen, op te slaan of te vervangen. Een geïntegreerde CO₂-toevoer vereenvoudigt het dagelijkse gebruik."
      }
    ]
  },
  pl: {
    eyebrow: "DOŚWIADCZENIE X9",
    title: "Poczuj różnicę.",
    description: "Inne podejście do ochrony przed komarami, zaprojektowane z myślą o codziennym życiu na świeżym powietrzu.",
    items: [
      {
        num: "01",
        title: "Odławianie komarów",
        body: "Zobacz, co wyłapuje X9. Komora zbierająca ułatwia sprawdzanie odłowionych komarów i obserwowanie działania systemu w praktyce."
      },
      {
        num: "02",
        title: "Konfiguracja i codzienna obsługa",
        body: "Od pierwszego uruchomienia po codzienne działanie — X9 naturalnie wpisuje się w Twoją rutynę na zewnątrz dzięki intuicyjnemu sterowaniu i prostej konserwacji."
      },
      {
        num: "03",
        title: "Bez butli z gazem",
        body: "Bez konieczności kupowania, przechowywania i wymiany zewnętrznych butli gazowych. Zintegrowane zasilanie CO₂ upraszcza codzienną obsługę."
      }
    ]
  },
  sv: {
    eyebrow: "X9-UPPLEVELSEN",
    title: "Upplev skillnaden.",
    description: "Ett annorlunda sätt att hantera mygg, utformat för vardagslivet utomhus.",
    items: [
      {
        num: "01",
        title: "Myggfångst",
        body: "Se vad X9 fångar. Uppsamlingskammaren gör det enkelt att kontrollera fångade myggor och se systemet i arbete."
      },
      {
        num: "02",
        title: "Installation & vardagsanvändning",
        body: "Från första installation till daglig drift är X9 utformad för att smälta in naturligt i din utomhusrutin med intuitiva reglage och enkelt underhåll."
      },
      {
        num: "03",
        title: "Utan gasolflaskor",
        body: "Inga externa gasolflaskor att köpa, förvara eller byta ut. En integrerad CO₂-försörjning förenklar den dagliga användningen."
      }
    ]
  },
  no: {
    eyebrow: "X9-OPPLEVELSEN",
    title: "Opplev forskjellen.",
    description: "En annen tilnærming til myggkontroll, utformet for hverdagslivet utendørs.",
    items: [
      {
        num: "01",
        title: "Myggfangst",
        body: "Se hva X9 fanger. Oppsamlingskammeret gjør det enkelt å sjekke fangede mygg og observere systemet i bruk."
      },
      {
        num: "02",
        title: "Oppsett og daglig bruk",
        body: "Fra første oppsett til daglig drift er X9 utformet for å passe naturlig inn i uterutinen din, med intuitive kontroller og enkelt vedlikehold."
      },
      {
        num: "03",
        title: "Uten gassflasker",
        body: "Ingen eksterne gassflasker å kjøpe, oppbevare eller bytte ut. En integrert CO₂-forsyning forenkler den daglige driften."
      }
    ]
  },
  da: {
    eyebrow: "X9-OPLEVELSEN",
    title: "Oplev forskellen.",
    description: "En anderledes tilgang til myggebekæmpelse, designet til hverdagen udendørs.",
    items: [
      {
        num: "01",
        title: "Myggefangst",
        body: "Se hvad X9 fanger. Opsamlingskammeret gør det nemt at tjekke fangede myg og observere systemet i drift."
      },
      {
        num: "02",
        title: "Opsætning og hverdagsbrug",
        body: "Fra første opsætning til daglig drift er X9 designet til at passe naturligt ind i din udendørs rutine med intuitiv betjening og enkel vedligeholdelse."
      },
      {
        num: "03",
        title: "Livet uden gasflasker",
        body: "Ingen eksterne gasflasker at købe, opbevare eller udskifte. En integreret CO₂-forsyning gør den daglige drift enklere."
      }
    ]
  }
};
