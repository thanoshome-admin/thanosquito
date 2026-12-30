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
        navName: "Easy Maintenance",
        navDesc: "Washable container. Replaceable consumables.",
        caption: "WASHABLE CATCH CONTAINER",
        detailTitle: "Empty, Rinse and Reuse.",
        detailDesc:
          "Simply remove, empty, and rinse the catch container. Let it dry before reinstalling. The lure and CO₂ capture module can be replaced separately.",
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
        navName: "Einfache Wartung",
        navDesc: "Abwaschbarer Behälter. Austauschbare Verbrauchsteile.",
        caption: "ABWASCHBARER FANGBEHÄLTER",
        detailTitle: "Leeren, abspülen und wiederverwenden.",
        detailDesc:
          "Nehmen Sie den Fangbehälter einfach heraus, leeren und spülen Sie ihn aus. Lassen Sie ihn vor dem Wiedereinsetzen trocknen. Der Lockstoff und das CO₂-Erfassungsmodul lassen sich separat austauschen.",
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
        navName: "Entretien facile",
        navDesc: "Bac lavable. Consommables remplaçables.",
        caption: "BAC DE COLLECTE LAVABLE",
        detailTitle: "Videz, rincez et réutilisez.",
        detailDesc:
          "Il suffit de retirer, vider et rincer le bac de collecte. Laissez-le sécher avant de le remettre en place. L’attractif et le module de capture de CO₂ peuvent être remplacés séparément.",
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
        navName: "Mantenimiento sencillo",
        navDesc: "Depósito lavable. Consumibles reemplazables.",
        caption: "DEPÓSITO DE CAPTURA LAVABLE",
        detailTitle: "Vacía, enjuaga y reutiliza.",
        detailDesc:
          "Solo tienes que retirar, vaciar y enjuagar el depósito de captura. Déjalo secar antes de volver a colocarlo. El atrayente y el módulo de captura de CO₂ se pueden sustituir por separado.",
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
        navName: "Eenvoudig onderhoud",
        navDesc: "Afwasbaar bakje. Vervangbare verbruiksdelen.",
        caption: "AFWASBAAR OPVANGBAKJE",
        detailTitle: "Legen, afspoelen en hergebruiken.",
        detailDesc:
          "Verwijder, leeg en spoel het opvangbakje eenvoudig af. Laat het drogen voordat u het terugplaatst. Het lokmiddel en de CO₂-opvangmodule kunnen afzonderlijk worden vervangen.",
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
        navName: "Łatwa konserwacja",
        navDesc: "Zmywalny pojemnik. Wymienne wkłady.",
        caption: "ZMYWALNY POJEMNIK ZBIORCZY",
        detailTitle: "Opróżnij, opłucz i użyj ponownie.",
        detailDesc:
          "Wystarczy wyjąć, opróżnić i opłukać pojemnik zbiorczy. Pozostaw go do wyschnięcia przed ponownym montażem. Wabik i moduł wychwytywania CO₂ można wymieniać osobno.",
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
        navName: "Enkelt underhåll",
        navDesc: "Tvättbar behållare. Utbytbara förbrukningsdelar.",
        caption: "TVÄTTBAR UPPSAMLINGSBEHÅLLARE",
        detailTitle: "Töm, skölj och återanvänd.",
        detailDesc:
          "Ta bara bort, töm och skölj uppsamlingsbehållaren. Låt den torka innan du sätter tillbaka den. Lockmedlet och CO₂-upptagningsmodulen kan bytas ut separat.",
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
        navName: "Enkelt vedlikehold",
        navDesc: "Vaskbar beholder. Utskiftbare forbruksdeler.",
        caption: "VASKBAR OPPSAMLINGSBEHOLDER",
        detailTitle: "Tøm, skyll og bruk igjen.",
        detailDesc:
          "Bare ta ut, tøm og skyll oppsamlingsbeholderen. La den tørke før den settes tilbake. Lokkemiddelet og CO₂-opptaksmodulen kan byttes ut separat.",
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
        navName: "Nem vedligeholdelse",
        navDesc: "Vaskbar beholder. Udskiftelige forbrugsdele.",
        caption: "VASKBAR OPSAMLINGSBEHOLDER",
        detailTitle: "Tøm, skyl og genbrug.",
        detailDesc:
          "Du skal blot fjerne, tømme og skylle opsamlingsbeholderen. Lad den tørre, før den sættes i igen. Lokkemidlet og CO₂-opsamlingsmodulet kan udskiftes separat.",
        shot: "3"
      }
    }
  },
  it: {
    eyebrow: "ESPLORATORE PRODOTTO",
    title: "Scopri X9 da vicino.",
    sub: "Seleziona una funzione per vedere come funziona X9 ogni giorno.",
    features: {
      "1": {
        navName: "Configurazione e comandi",
        navDesc: "Tre semplici passaggi per iniziare.",
        detailTitle: "Facile da configurare. Facile da usare.",
        detailDesc:
          "Inserisci l’attrattivo, collega X9 alla corrente e seleziona la modalità LOOP. Usa il display integrato per verificare la modalità attiva, l’avanzamento del ciclo e i promemoria di sostituzione dei moduli.",
        shot: "1"
      },
      "2": {
        navName: "Funzionamento automatico",
        navDesc: "Configuralo e lascialo lavorare.",
        caption: "CATTURA E RILASCIO DI CO₂",
        detailTitle: "Lascia che la modalità LOOP faccia il lavoro.",
        detailDesc:
          "In modalità LOOP, X9 cattura CO₂ per quattro ore e poi la rilascia nelle quattro ore successive. Il ciclo si ripete automaticamente.",
        energy: "Circa 2 kWh al giorno.",
        shot: "2"
      },
      "3": {
        navName: "Manutenzione semplice",
        navDesc: "Contenitore lavabile. Consumabili sostituibili.",
        caption: "CONTENITORE DI RACCOLTA LAVABILE",
        detailTitle: "Svuota, risciacqua e riutilizza.",
        detailDesc:
          "Basta rimuovere, svuotare e risciacquare il contenitore di raccolta. Lascialo asciugare prima di reinstallarlo. L’attrattivo e il modulo di cattura CO₂ possono essere sostituiti separatamente.",
        shot: "3"
      }
    }
  },
  pt: {
    eyebrow: "EXPLORADOR DO PRODUTO",
    title: "Explore o X9 de perto.",
    sub: "Selecione uma funcionalidade para ver como o X9 funciona no dia a dia.",
    features: {
      "1": {
        navName: "Configuração e controlos",
        navDesc: "Três passos simples para começar.",
        detailTitle: "Fácil de instalar. Fácil de utilizar.",
        detailDesc:
          "Insira o atrativo, ligue o X9 à corrente e selecione o modo LOOP. Utilize o ecrã integrado para verificar o modo atual, o progresso do ciclo e os lembretes de substituição dos módulos.",
        shot: "1"
      },
      "2": {
        navName: "Funcionamento automático",
        navDesc: "Configure e deixe funcionar.",
        caption: "CAPTURA E LIBERTAÇÃO DE CO₂",
        detailTitle: "Deixe o modo LOOP fazer o trabalho.",
        detailDesc:
          "No modo LOOP, o X9 capta CO₂ durante quatro horas e liberta-o nas quatro horas seguintes. O ciclo repete-se automaticamente.",
        energy: "Aprox. 2 kWh por dia.",
        shot: "2"
      },
      "3": {
        navName: "Manutenção simples",
        navDesc: "Recipiente lavável. Consumíveis substituíveis.",
        caption: "RECIPIENTE DE RECOLHA LAVÁVEL",
        detailTitle: "Esvazie, enxague e reutilize.",
        detailDesc:
          "Basta remover, esvaziar e enxaguar o recipiente de recolha. Deixe secar antes de voltar a colocar. O atrativo e o módulo de captura de CO₂ podem ser substituídos em separado.",
        shot: "3"
      }
    }
  },
  el: {
    eyebrow: "ΕΞΕΡΕΥΝΗΣΗ ΠΡΟΪΟΝΤΟΣ",
    title: "Ανακαλύψτε το X9 από κοντά.",
    sub: "Επιλέξτε μια λειτουργία για να δείτε πώς λειτουργεί το X9 στην καθημερινότητα.",
    features: {
      "1": {
        navName: "Εγκατάσταση και έλεγχος",
        navDesc: "Τρία απλά βήματα για να ξεκινήσετε.",
        detailTitle: "Εύκολη εγκατάσταση. Εύκολη χρήση.",
        detailDesc:
          "Τοποθετήστε το προσελκυστικό, συνδέστε το X9 στο ρεύμα και επιλέξτε τη λειτουργία LOOP. Χρησιμοποιήστε την ενσωματωμένη οθόνη για να ελέγχετε την τρέχουσα λειτουργία, την πρόοδο του κύκλου και τις υπενθυμίσεις αντικατάστασης μονάδων.",
        shot: "1"
      },
      "2": {
        navName: "Αυτόματη λειτουργία",
        navDesc: "Ρυθμίστε το και αφήστε το να δουλεύει.",
        caption: "ΔΕΣΜΕΥΣΗ ΚΑΙ ΑΠΕΛΕΥΘΕΡΩΣΗ CO₂",
        detailTitle: "Αφήστε τη λειτουργία LOOP να κάνει τη δουλειά.",
        detailDesc:
          "Στη λειτουργία LOOP, το X9 δεσμεύει CO₂ για τέσσερις ώρες και στη συνέχεια το απελευθερώνει τις επόμενες τέσσερις ώρες. Ο κύκλος επαναλαμβάνεται αυτόματα.",
        energy: "Περίπου 2 kWh την ημέρα.",
        shot: "2"
      },
      "3": {
        navName: "Εύκολη συντήρηση",
        navDesc: "Πλενόμενο δοχείο. Αντικαταστάσιμα αναλώσιμα.",
        caption: "ΠΛΕΝΟΜΕΝΟ ΔΟΧΕΙΟ ΣΥΛΛΟΓΗΣ",
        detailTitle: "Αδειάστε, ξεπλύνετε και επαναχρησιμοποιήστε.",
        detailDesc:
          "Απλώς αφαιρέστε, αδειάστε και ξεπλύνετε το δοχείο συλλογής. Αφήστε το να στεγνώσει πριν το επανατοποθετήσετε. Το προσελκυστικό και η μονάδα δέσμευσης CO₂ αντικαθίστανται ξεχωριστά.",
        shot: "3"
      }
    }
  },
  ar: {
    eyebrow: "مستكشف المنتج",
    title: "استكشف X9 عن قرب.",
    sub: "اختر ميزة لتتعرف على كيفية عمل X9 في الاستخدام اليومي.",
    features: {
      "1": {
        navName: "الإعداد والتحكم",
        navDesc: "ثلاث خطوات بسيطة للبدء.",
        detailTitle: "سهل الإعداد. سهل الاستخدام.",
        detailDesc:
          "أدخل مادة الجذب، وصّل X9 بالكهرباء، واختر وضع LOOP. استخدم الشاشة المدمجة لمتابعة الوضع الحالي وتقدم الدورة وتذكيرات استبدال الوحدات.",
        shot: "1"
      },
      "2": {
        navName: "التشغيل التلقائي",
        navDesc: "اضبطه ودعه يعمل.",
        caption: "التقاط وإطلاق غاز CO₂",
        detailTitle: "دع وضع LOOP يتولى المهمة.",
        detailDesc:
          "في وضع LOOP، يلتقط X9 غاز CO₂ لمدة أربع ساعات، ثم يطلقه خلال الأربع ساعات التالية. وتتكرر الدورة تلقائياً.",
        energy: "نحو 2 kWh يومياً.",
        shot: "2"
      },
      "3": {
        navName: "صيانة سهلة",
        navDesc: "حاوية قابلة للغسل. مستهلكات قابلة للاستبدال.",
        caption: "حاوية جمع قابلة للغسل",
        detailTitle: "أفرغ واشطف وأعد الاستخدام.",
        detailDesc:
          "ما عليك سوى إزالة حاوية الجمع وتفريغها وشطفها. اتركها تجف قبل إعادة تركيبها. يمكن استبدال مادة الجذب ووحدة التقاط CO₂ بشكل منفصل.",
        shot: "3"
      }
    }
  }
};
