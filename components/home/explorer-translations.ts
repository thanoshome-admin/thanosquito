export interface HomeExplorerFeatureCopy {
  navName: string;
  navDesc: string;
  detailTitle: string;
  detailDesc: string;
  caption?: string;
  energy?: string;
  shot: "1" | "2" | "3";
}

export interface HomeExplorerCopy {
  eyebrow: string;
  title: string;
  sub: string;
  features: Record<"1" | "2" | "3", HomeExplorerFeatureCopy>;
}

export const HOME_EXPLORER_TRANSLATIONS: Record<string, HomeExplorerCopy> = {
  en: {
    eyebrow: "PRODUCT EXPLORER",
    title: "Explore X9 Up Close.",
    sub: "Select a feature to see how X9 works in everyday use.",
    features: {
      "1": {
        navName: "Setup & Controls",
        navDesc: "Three simple steps to get started.",
        detailTitle: "Easy to Set Up. Easy to Use.",
        detailDesc:
          "Insert the lure, plug in X9, and select LOOP mode. Use the built-in display to check the current mode, cycle progress, and module replacement reminders.",
        shot: "1"
      },
      "2": {
        navName: "Automatic Operation",
        navDesc: "Set it up and let it run.",
        caption: "CO₂ CAPTURE & RELEASE",
        detailTitle: "Let LOOP Mode Do the Work.",
        detailDesc:
          "In LOOP mode, X9 captures CO₂ for four hours, then releases it over the next four hours. The cycle repeats automatically.",
        energy: "Approx. 2 kWh per day.",
        shot: "2"
      },
      "3": {
        navName: "Capture & Maintenance",
        navDesc: "Designed for easy routine care.",
        caption: "Removable & Washable Catch Container",
        detailTitle: "Easy to Care For.",
        detailDesc:
          "X9 is designed for straightforward routine maintenance. Simply remove, empty, and rinse the catch container, then allow it to dry before reinstalling. The lure and CO₂ capture module can be replaced separately.",
        shot: "3"
      }
    }
  },
  de: {
    eyebrow: "PRODUKT-ENTDECKER",
    title: "X9 aus der Nähe entdecken.",
    sub: "Wählen Sie eine Funktion, um X9 im täglichen Einsatz zu erleben.",
    features: {
      "1": {
        navName: "Einrichtung & Bedienung",
        navDesc: "In drei einfachen Schritten startklar.",
        detailTitle: "Einfach einzurichten. Einfach zu bedienen.",
        detailDesc:
          "Setzen Sie den Lockstoff ein, schließen Sie X9 an und wählen Sie den LOOP-Modus. Über das integrierte Display sehen Sie den aktuellen Modus, den Zyklusfortschritt sowie Hinweise zum Modulwechsel.",
        shot: "1"
      },
      "2": {
        navName: "Automatischer Betrieb",
        navDesc: "Einrichten und einfach laufen lassen.",
        caption: "CO₂-ERFASSUNG & -ABGABE",
        detailTitle: "Der LOOP-Modus übernimmt die Arbeit.",
        detailDesc:
          "Im LOOP-Modus erfasst X9 vier Stunden lang CO₂ und gibt es in den folgenden vier Stunden ab. Der Zyklus wiederholt sich automatisch.",
        energy: "Ca. 2 kWh pro Tag.",
        shot: "2"
      },
      "3": {
        navName: "Fang & Wartung",
        navDesc: "Entwickelt für unkomplizierte Pflege.",
        caption: "Herausnehmbarer & abwaschbarer Fangbehälter",
        detailTitle: "Einfach zu pflegen.",
        detailDesc:
          "X9 ist für eine unkomplizierte Routinewartung ausgelegt. Nehmen Sie den Fangbehälter einfach heraus, leeren und spülen Sie ihn aus und lassen Sie ihn vor dem Wiedereinsetzen trocknen. Der Lockstoff und das CO₂-Erfassungsmodul lassen sich separat austauschen.",
        shot: "3"
      }
    }
  },
  fr: {
    eyebrow: "EXPLORATEUR PRODUIT",
    title: "Découvrez X9 de près.",
    sub: "Sélectionnez une fonction pour voir comment X9 fonctionne au quotidien.",
    features: {
      "1": {
        navName: "Installation & commandes",
        navDesc: "Trois étapes simples pour démarrer.",
        detailTitle: "Facile à installer. Facile à utiliser.",
        detailDesc:
          "Insérez l’attractif, branchez X9 et sélectionnez le mode LOOP. L’écran intégré permet de vérifier le mode actif, l’avancement du cycle et les rappels de remplacement des modules.",
        shot: "1"
      },
      "2": {
        navName: "Fonctionnement automatique",
        navDesc: "Installez-le et laissez-le fonctionner.",
        caption: "CAPTURE & LIBÉRATION DU CO₂",
        detailTitle: "Laissez le mode LOOP faire le travail.",
        detailDesc:
          "En mode LOOP, X9 capture le CO₂ pendant quatre heures, puis le libère durant les quatre heures suivantes. Le cycle se répète automatiquement.",
        energy: "Environ 2 kWh par jour.",
        shot: "2"
      },
      "3": {
        navName: "Capture & entretien",
        navDesc: "Conçu pour un entretien courant facile.",
        caption: "Bac de collecte amovible et lavable",
        detailTitle: "Facile à entretenir.",
        detailDesc:
          "X9 est conçu pour un entretien courant simple. Il suffit de retirer, vider et rincer le bac de collecte, puis de le laisser sécher avant de le remettre en place. L’attractif et le module de capture de CO₂ peuvent être remplacés séparément.",
        shot: "3"
      }
    }
  },
  es: {
    eyebrow: "EXPLORADOR DE PRODUCTO",
    title: "Descubre X9 de cerca.",
    sub: "Selecciona una función para ver cómo funciona X9 en el uso diario.",
    features: {
      "1": {
        navName: "Instalación y controles",
        navDesc: "Tres sencillos pasos para empezar.",
        detailTitle: "Fácil de instalar. Fácil de usar.",
        detailDesc:
          "Inserta el atrayente, conecta X9 y selecciona el modo LOOP. Usa la pantalla integrada para consultar el modo actual, el progreso del ciclo y los recordatorios de sustitución de módulos.",
        shot: "1"
      },
      "2": {
        navName: "Funcionamiento automático",
        navDesc: "Configúralo y déjalo funcionar.",
        caption: "CAPTURA Y LIBERACIÓN DE CO₂",
        detailTitle: "Deja que el modo LOOP haga el trabajo.",
        detailDesc:
          "En el modo LOOP, X9 captura CO₂ durante cuatro horas y luego lo libera durante las siguientes cuatro horas. El ciclo se repite automáticamente.",
        energy: "Aprox. 2 kWh al día.",
        shot: "2"
      },
      "3": {
        navName: "Captura y mantenimiento",
        navDesc: "Diseñado para un cuidado sencillo.",
        caption: "Depósito de captura extraíble y lavable",
        detailTitle: "Fácil de mantener.",
        detailDesc:
          "X9 está diseñado para un mantenimiento rutinario sencillo. Solo tienes que retirar, vaciar y enjuagar el depósito de captura, y dejarlo secar antes de volver a colocarlo. El atrayente y el módulo de captura de CO₂ se pueden sustituir por separado.",
        shot: "3"
      }
    }
  },
  nl: {
    eyebrow: "PRODUCTVERKENNER",
    title: "Ontdek X9 van dichtbij.",
    sub: "Selecteer een functie om te zien hoe X9 in het dagelijks gebruik werkt.",
    features: {
      "1": {
        navName: "Installatie & bediening",
        navDesc: "Drie eenvoudige stappen om te starten.",
        detailTitle: "Eenvoudig in te stellen. Eenvoudig in gebruik.",
        detailDesc:
          "Plaats het lokmiddel, sluit X9 aan en kies de LOOP-modus. Op het ingebouwde display ziet u de huidige modus, de cyclusvoortgang en herinneringen voor modulevervanging.",
        shot: "1"
      },
      "2": {
        navName: "Automatische werking",
        navDesc: "Instellen en laten draaien.",
        caption: "CO₂-OPNAME & -AFGIFTE",
        detailTitle: "Laat de LOOP-modus het werk doen.",
        detailDesc:
          "In de LOOP-modus vangt X9 vier uur lang CO₂ op en geeft dit in de daaropvolgende vier uur weer af. De cyclus herhaalt zich automatisch.",
        energy: "Ca. 2 kWh per dag.",
        shot: "2"
      },
      "3": {
        navName: "Vangst & onderhoud",
        navDesc: "Ontworpen voor eenvoudig dagelijks onderhoud.",
        caption: "Uitneembaar & afwasbaar opvangbakje",
        detailTitle: "Eenvoudig te onderhouden.",
        detailDesc:
          "X9 is ontworpen voor eenvoudig routineonderhoud. Verwijder, leeg en spoel het opvangbakje af en laat het drogen voordat u het terugplaatst. Het lokmiddel en de CO₂-opvangmodule kunnen afzonderlijk worden vervangen.",
        shot: "3"
      }
    }
  },
  pl: {
    eyebrow: "EKSPLORATOR PRODUKTU",
    title: "Poznaj X9 z bliska.",
    sub: "Wybierz funkcję, aby zobaczyć, jak X9 sprawdza się na co dzień.",
    features: {
      "1": {
        navName: "Konfiguracja i sterowanie",
        navDesc: "Trzy proste kroki na start.",
        detailTitle: "Łatwy w konfiguracji. Łatwy w obsłudze.",
        detailDesc:
          "Włóż wabik, podłącz X9 do zasilania i wybierz tryb LOOP. Na wbudowanym wyświetlaczu sprawdzisz bieżący tryb, postęp cyklu oraz przypomnienia o wymianie modułów.",
        shot: "1"
      },
      "2": {
        navName: "Automatyczna praca",
        navDesc: "Ustaw i pozwól mu działać.",
        caption: "WYCHWYTYWANIE I UWALNIANIE CO₂",
        detailTitle: "Niech tryb LOOP wykona pracę.",
        detailDesc:
          "W trybie LOOP urządzenie X9 wychwytuje CO₂ przez cztery godziny, a następnie uwalnia go przez kolejne cztery godziny. Cykl powtarza się automatycznie.",
        energy: "Ok. 2 kWh dziennie.",
        shot: "2"
      },
      "3": {
        navName: "Wyłapywanie i konserwacja",
        navDesc: "Zaprojektowany do łatwej pielęgnacji.",
        caption: "Wyjmowany i zmywalny pojemnik zbiorczy",
        detailTitle: "Łatwy w utrzymaniu.",
        detailDesc:
          "X9 zaprojektowano z myślą o prostej rutynowej konserwacji. Wystarczy wyjąć, opróżnić i opłukać pojemnik zbiorczy, a następnie pozostawić go do wyschnięcia przed ponownym montażem. Wabik i moduł wychwytywania CO₂ można wymieniać osobno.",
        shot: "3"
      }
    }
  },
  sv: {
    eyebrow: "PRODUKTUTFORSKARE",
    title: "Utforska X9 på nära håll.",
    sub: "Välj en funktion för att se hur X9 fungerar i vardagen.",
    features: {
      "1": {
        navName: "Installation & kontroller",
        navDesc: "Tre enkla steg för att komma igång.",
        detailTitle: "Enkel att installera. Enkel att använda.",
        detailDesc:
          "Sätt i lockmedlet, anslut X9 och välj LOOP-läge. På den inbyggda displayen ser du aktuellt läge, cykelns förlopp och påminnelser om modulbyte.",
        shot: "1"
      },
      "2": {
        navName: "Automatisk drift",
        navDesc: "Ställ in och låt den arbeta.",
        caption: "CO₂-UPPTAGNING & FRIGÖRING",
        detailTitle: "Låt LOOP-läget göra jobbet.",
        detailDesc:
          "I LOOP-läge fångar X9 upp CO₂ i fyra timmar och frigör det under de följande fyra timmarna. Cykeln upprepas automatiskt.",
        energy: "Ca 2 kWh per dag.",
        shot: "2"
      },
      "3": {
        navName: "Fångst & underhåll",
        navDesc: "Utformad för enkel rutinmässig skötsel.",
        caption: "Avtagbar & tvättbar uppsamlingsbehållare",
        detailTitle: "Enkel att sköta.",
        detailDesc:
          "X9 är utformad för enkelt löpande underhåll. Ta bara bort, töm och skölj uppsamlingsbehållaren och låt den torka innan du sätter tillbaka den. Lockmedlet och CO₂-upptagningsmodulen kan bytas ut separat.",
        shot: "3"
      }
    }
  },
  no: {
    eyebrow: "PRODUKTUTFORSKER",
    title: "Utforsk X9 på nært hold.",
    sub: "Velg en funksjon for å se hvordan X9 fungerer i hverdagen.",
    features: {
      "1": {
        navName: "Oppsett og kontroller",
        navDesc: "Tre enkle trinn for å komme i gang.",
        detailTitle: "Enkel å sette opp. Enkel å bruke.",
        detailDesc:
          "Sett inn lokkemiddelet, koble til X9 og velg LOOP-modus. Bruk den innebygde skjermen til å sjekke gjeldende modus, syklusfremdrift og påminnelser om modulbytte.",
        shot: "1"
      },
      "2": {
        navName: "Automatisk drift",
        navDesc: "Sett den opp og la den gå.",
        caption: "CO₂-OPPTAK OG FRIGJØRING",
        detailTitle: "La LOOP-modus gjøre jobben.",
        detailDesc:
          "I LOOP-modus fanger X9 opp CO₂ i fire timer og frigjør det over de neste fire timene. Syklusen gjentas automatisk.",
        energy: "Ca. 2 kWh per dag.",
        shot: "2"
      },
      "3": {
        navName: "Fangst og vedlikehold",
        navDesc: "Utformet for enkelt rutinemessig stell.",
        caption: "Avtakbar og vaskbar oppsamlingsbeholder",
        detailTitle: "Enkel å ta vare på.",
        detailDesc:
          "X9 er utformet for enkelt rutinemessig vedlikehold. Bare ta ut, tøm og skyll oppsamlingsbeholderen, og la den tørke før den settes tilbake. Lokkemiddelet og CO₂-opptaksmodulen kan byttes ut separat.",
        shot: "3"
      }
    }
  },
  da: {
    eyebrow: "PRODUKTUDFORSKER",
    title: "Udforsk X9 tæt på.",
    sub: "Vælg en funktion for at se, hvordan X9 fungerer i hverdagen.",
    features: {
      "1": {
        navName: "Opsætning og betjening",
        navDesc: "Tre enkle trin for at komme i gang.",
        detailTitle: "Nem at sætte op. Nem at bruge.",
        detailDesc:
          "Indsæt lokkemidlet, tilslut X9 og vælg LOOP-tilstand. Brug det indbyggede display til at tjekke den aktuelle tilstand, cyklussens forløb og påmindelser om moduludskiftning.",
        shot: "1"
      },
      "2": {
        navName: "Automatisk drift",
        navDesc: "Sæt den op og lad den køre.",
        caption: "CO₂-OPSAMLING OG -FRIGIVELSE",
        detailTitle: "Lad LOOP-tilstand gøre arbejdet.",
        detailDesc:
          "I LOOP-tilstand opsamler X9 CO₂ i fire timer og frigiver det over de næste fire timer. Cyklussen gentages automatisk.",
        energy: "Ca. 2 kWh pr. dag.",
        shot: "2"
      },
      "3": {
        navName: "Fangst og vedligeholdelse",
        navDesc: "Designet til nem daglig pleje.",
        caption: "Aftagelig og vaskbar opsamlingsbeholder",
        detailTitle: "Nem at vedligeholde.",
        detailDesc:
          "X9 er designet til ligetil rutinemæssig vedligeholdelse. Du skal blot fjerne, tømme og skylle opsamlingsbeholderen og lade den tørre, før den sættes i igen. Lokkemidlet og CO₂-opsamlingsmodulet kan udskiftes separat.",
        shot: "3"
      }
    }
  }
};
