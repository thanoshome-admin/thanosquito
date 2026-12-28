export interface X9SpecTranslations {
  dailyEnergyLabel: string;
  dailyEnergyValue: string;
  coverageLabel: string;
  coverageValue: string;
  coverageFootnote: string;
}

export const X9_SPEC_TRANSLATIONS: Record<string, X9SpecTranslations> = {
  en: {
    dailyEnergyLabel: "Daily Energy Use",
    dailyEnergyValue: "Approx. 2 kWh/day",
    coverageLabel: "Stated Coverage Area",
    coverageValue: "Approx. 8,000 sq. ft. (750 m²)**",
    coverageFootnote:
      "**Coverage depends on mosquito species, placement, and environmental conditions. The stated coverage area requires supporting validation before publication as a verified performance claim.",
  },
  es: {
    dailyEnergyLabel: "Consumo energético diario",
    dailyEnergyValue: "Aprox. 2 kWh/día",
    coverageLabel: "Área de cobertura declarada",
    coverageValue: "Aprox. 8,000 sq. ft. (750 m²)**",
    coverageFootnote:
      "**La cobertura depende de la especie de mosquito, la ubicación y las condiciones ambientales. El área de cobertura declarada requiere validación adicional antes de publicarse como una afirmación de rendimiento verificada.",
  },
  fr: {
    dailyEnergyLabel: "Consommation énergétique quotidienne",
    dailyEnergyValue: "Env. 2 kWh/jour",
    coverageLabel: "Zone de couverture annoncée",
    coverageValue: "Env. 8 000 sq. ft. (750 m²)**",
    coverageFootnote:
      "**La couverture dépend de l’espèce de moustique, de l’emplacement et des conditions environnementales. La zone de couverture annoncée nécessite une validation complémentaire avant publication comme performance vérifiée.",
  },
  de: {
    dailyEnergyLabel: "Täglicher Energieverbrauch",
    dailyEnergyValue: "Ca. 2 kWh/Tag",
    coverageLabel: "Angegebene Abdeckungsfläche",
    coverageValue: "Ca. 8.000 sq. ft. (750 m²)**",
    coverageFootnote:
      "**Die Abdeckung hängt von der Mückenart, dem Aufstellort und den Umgebungsbedingungen ab. Die angegebene Abdeckungsfläche bedarf einer ergänzenden Validierung, bevor sie als verifizierte Leistungsangabe veröffentlicht wird.",
  },
  nl: {
    dailyEnergyLabel: "Dagelijks energieverbruik",
    dailyEnergyValue: "Ca. 2 kWh/dag",
    coverageLabel: "Opgegeven dekkingsgebied",
    coverageValue: "Ca. 8.000 sq. ft. (750 m²)**",
    coverageFootnote:
      "**De dekking is afhankelijk van de muggensoort, de plaatsing en de omgevingsomstandigheden. Het opgegeven dekkingsgebied vereist aanvullende validatie voordat het als geverifieerde prestatieclaim wordt gepubliceerd.",
  },
  no: {
    dailyEnergyLabel: "Daglig energiforbruk",
    dailyEnergyValue: "Ca. 2 kWh/dag",
    coverageLabel: "Oppgitt dekningsområde",
    coverageValue: "Ca. 8 000 sq. ft. (750 m²)**",
    coverageFootnote:
      "**Dekningen avhenger av myggart, plassering og miljøforhold. Det oppgitte dekningsområdet krever ytterligere validering før det kan publiseres som en verifisert ytelsespåstand.",
  },
  sv: {
    dailyEnergyLabel: "Daglig energiförbrukning",
    dailyEnergyValue: "Ca 2 kWh/dag",
    coverageLabel: "Angiven täckningsyta",
    coverageValue: "Ca 8 000 sq. ft. (750 m²)**",
    coverageFootnote:
      "**Täckningen beror på myggart, placering och omgivningsförhållanden. Den angivna täckningsytan kräver kompletterande validering innan den publiceras som ett verifierat prestandapåstående.",
  },
  da: {
    dailyEnergyLabel: "Dagligt energiforbrug",
    dailyEnergyValue: "Ca. 2 kWh/dag",
    coverageLabel: "Angivet dækningsområde",
    coverageValue: "Ca. 8.000 sq. ft. (750 m²)**",
    coverageFootnote:
      "**Dækningen afhænger af myggeart, placering og miljøforhold. Det angivne dækningsområde kræver supplerende validering, før det offentliggøres som en verificeret ydeevnepåstand.",
  },
  pl: {
    dailyEnergyLabel: "Dzienne zużycie energii",
    dailyEnergyValue: "Ok. 2 kWh/dzień",
    coverageLabel: "Deklarowany obszar działania",
    coverageValue: "Ok. 8 000 sq. ft. (750 m²)**",
    coverageFootnote:
      "**Zasięg zależy od gatunku komarów, miejsca ustawienia oraz warunków środowiskowych. Deklarowany obszar działania wymaga dodatkowej walidacji przed publikacją jako zweryfikowany parametr skuteczności.",
  },
};
