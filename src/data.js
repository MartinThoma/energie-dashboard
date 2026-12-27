// Every number the app shows, exactly as its source prints it, with the source it comes from.
// Nothing is computed here (see model.js) and nothing is typed anywhere else, so an update means:
// change the numbers here, change `asOf`, run `make test`. The tests check that parts add up to
// the totals the sources state, which catches most typing errors.

/** `asOf` is the publication or data date the source itself gives. */
export const SOURCES = {
  ageb: {
    publisher: "AG Energiebilanzen",
    title: "Auswertungstabellen zur Energiebilanz Deutschland 1990 bis 2025",
    asOf: "September 2026",
    url: "https://ag-energiebilanzen.de/daten-und-fakten/auswertungstabellen/",
  },
  agebUse: {
    publisher: "AG Energiebilanzen",
    title: "Anwendungsbilanzen zur Energiebilanz Deutschland 2023 und 2024",
    asOf: "März 2026",
    url: "https://ag-energiebilanzen.de/wp-content/uploads/EBD24e_AnwBil.pdf",
  },
  emissions: {
    publisher: "Umweltbundesamt",
    title: "Emissionsübersichten nach Sektoren des Bundes-Klimaschutzgesetzes 1990 bis 2025",
    asOf: "12.03.2026",
    url: "https://www.umweltbundesamt.de/system/files/document/Emissions%C3%BCbersichten%20KSG-Sektoren%201990-2025.xlsx",
  },
  emissionsPage: {
    publisher: "Umweltbundesamt",
    title: "Treibhausgas-Emissionen in Deutschland",
    asOf: "02.07.2026",
    url: "https://www.umweltbundesamt.de/daten/umweltzustand-trends/klima/treibhausgas-emissionen-in-deutschland",
  },
  emissionsProjection: {
    publisher: "Bundesumweltministerium, Umweltbundesamt",
    title: "Treibhausgasdaten zeigen: Klimaschutz braucht neuen Schub",
    asOf: "14.03.2026",
    url: "https://www.umweltbundesamt.de/presse/pressemitteilungen/treibhausgasdaten-zeigen-klimaschutz-braucht-neuen",
  },
  emissionsDrop2023: {
    publisher: "Umweltbundesamt",
    title: "Finale Daten für 2023: Klimaschädliche Emissionen sanken um zehn Prozent",
    asOf: "15.01.2025",
    url: "https://www.umweltbundesamt.de/presse/pressemitteilungen/finale-daten-fuer-2023-klimaschaedliche-emissionen",
  },
  renewablesActStart: {
    publisher: "Umweltbundesamt",
    title: "2000: Erneuerbare Energien werden per Gesetz gefördert",
    asOf: "05.10.2020",
    url: "https://www.umweltbundesamt.de/2000",
  },
  emissionsTrading: {
    publisher: "Umweltbundesamt",
    title: "Der Europäische Emissionshandel",
    asOf: "24.09.2026",
    url: "https://www.umweltbundesamt.de/daten/umweltzustand-trends/klima/der-europaeische-emissionshandel",
  },
  emissionsDrop2009: {
    publisher: "Umweltbundesamt",
    title: "Klimaschutz: Treibhausgasemissionen im Jahr 2009 um 8,4 Prozent gesunken",
    asOf: "05.03.2010",
    url: "https://www.umweltbundesamt.de/presse/pressemitteilungen/klimaschutz-treibhausgasemissionen-im-jahr-2009-um",
  },
  bulbPhaseOut: {
    publisher: "Umweltbundesamt",
    title: "Häufige Fragen zum Thema Licht",
    asOf: "23.07.2014",
    url: "https://www.umweltbundesamt.de/themen/klima-energie/energiesparen/licht/haeufige-fragen-thema-licht",
  },
  emissionTargetsPage: {
    publisher: "Umweltbundesamt",
    title: "Treibhausgasminderungsziele Deutschlands",
    asOf: "30.06.2026",
    url: "https://www.umweltbundesamt.de/daten/umweltzustand-trends/klima/treibhausgasminderungsziele-deutschlands",
  },
  fuelEmissionsAct: {
    publisher: "Bundesrecht",
    title: "Brennstoffemissionshandelsgesetz, §\u00a010",
    asOf: "abgerufen im Dezember 2026",
    url: "https://www.gesetze-im-internet.de/behg/__10.html",
  },
  lampPhaseOut: {
    publisher: "licht.de",
    title: "Zeitplan und Übersichten zum Lampenausstieg",
    asOf: "abgerufen im Dezember 2026",
    url: "https://www.licht.de/de/lichtthemen/lampenausstieg/zeitplan-fuer-den-ausstieg",
  },
  bdew: {
    publisher: "BDEW",
    title: "Stromerzeugung und -verbrauch in Deutschland 1991 bis 2025",
    asOf: "28.07.2026",
    url: "https://www.bdew.de/media/documents/20260728_D_Stromerzeugung1991_2025.pdf",
  },
  bdew2026: {
    publisher: "BDEW",
    title: "Stromerzeugung und -verbrauch 2026, vorläufig und teilweise geschätzt",
    asOf: "08.12.2026",
    url: "https://www.bdew.de/media/documents/STRERZ_Tabelle_2026_12_08.pdf",
  },
  powerPrice: {
    publisher: "BDEW",
    title: "Strompreisanalyse Oktober 2026",
    asOf: "Oktober 2026",
    url: "https://www.bdew.de/media/documents/BDEW_Strompreisanalyse_102026_1.pdf",
  },
  monitoring: {
    publisher: "Bundesnetzagentur, Bundeskartellamt",
    title: "Monitoringbericht Energie 2025 (Berichtsjahr 2024)",
    asOf: "2025",
    url: "https://data.bundesnetzagentur.de/Bundesnetzagentur/SharedDocs/Mediathek/Monitoringberichte/monitoringberichtenergie2025.pdf",
  },
  renewables: {
    publisher: "Bundesnetzagentur",
    title: "Statistik zur Stromerzeugungsleistung erneuerbarer Energieträger (Bruttoleistung)",
    asOf: "14.12.2026",
    url: "https://www.bundesnetzagentur.de/DE/Fachthemen/ElektrizitaetundGas/ErneuerbareEnergien/EE-Statistik/start.html",
  },
  plants: {
    publisher: "Bundesnetzagentur",
    title: "Kraftwerksliste (Nettoleistung)",
    asOf: "05.11.2026",
    url: "https://www.bundesnetzagentur.de/DE/Fachthemen/ElektrizitaetundGas/Versorgungssicherheit/Erzeugungskapazitaeten/Kraftwerksliste/start.html",
  },
  framework: {
    publisher: "Bundesnetzagentur",
    title: "Genehmigung des Szenariorahmens 2025-2037/2045",
    asOf: "April 2025",
    url: "https://www.netzentwicklungsplan.de/sites/default/files/2025-04/Genehmigung%20Szenariorahmen%202025_0.pdf",
  },
  gridPlan: {
    publisher: "Übertragungsnetzbetreiber",
    title: "Netzentwicklungsplan Strom 2037/2045 (2025), 2. Entwurf, Kapitel 2",
    asOf: "März 2026",
    url: "https://www.netzentwicklungsplan.de/sites/default/files/2026-03/NEP_2037_2045_V2025_2_Entwurf_Kap2.pdf",
  },
  gridPlanResults: {
    publisher: "Übertragungsnetzbetreiber",
    title: "Netzentwicklungsplan Strom 2037/2045 (2025), 2. Entwurf, Kapitel 3",
    asOf: "März 2026",
    url: "https://www.netzentwicklungsplan.de/sites/default/files/2026-03/NEP_2037_2045_V2025_2_Entwurf_Kap3.pdf",
  },
  smard: {
    publisher: "Bundesnetzagentur | SMARD.de",
    title: "Stromerzeugung und Stromverbrauch je Stunde 2025, CC BY 4.0, umgerechnet",
    asOf: "2025",
    url: "https://www.smard.de/home/downloadcenter/download-marktdaten/",
  },
  dwd: {
    publisher: "Deutscher Wetterdienst",
    title: "Lufttemperatur je Stunde an zwölf Stationen, CC BY 4.0, umgerechnet",
    asOf: "2012 und 2025",
    url: "https://opendata.dwd.de/climate_environment/CDC/observations_germany/climate/hourly/air_temperature/historical/",
  },
  dwdLull: {
    publisher: "Deutscher Wetterdienst",
    title: "Pressemitteilung zur Klima-Pressekonferenz: Wind- und Sonnenflauten",
    asOf: "März 2018",
    url: "https://www.dwd.de/DE/presse/pressemitteilungen/DE/2018/20180306_pressemitteilung_klima_pk_news.html",
  },
  pumpedStorage: {
    publisher: "Bundeswirtschaftsministerium",
    title: "Fragen und Antworten zur Stromspeicher-Strategie",
    asOf: "abgerufen Dezember 2026",
    url: "https://www.bundeswirtschaftsministerium.de/Redaktion/DE/FAQ/Stromspeicher-Strategie/faq-stromspeicher-strategie.html",
  },
  heatPumpEfficiency: {
    publisher: "Ruhnau, Hirth und Praktiknjo",
    title: "Time series of heat demand and heat pump efficiency for energy system modeling, Scientific Data",
    asOf: "Oktober 2019",
    url: "https://doi.org/10.1038/s41597-019-0199-y",
  },
  gridPlanSummary: {
    publisher: "Übertragungsnetzbetreiber",
    title: "Netzentwicklungsplan Strom 2037/2045 (2025), 2. Entwurf kompakt",
    asOf: "April 2026",
    url: "https://www.netzentwicklungsplan.de/sites/default/files/2026-04/NEP_2037_2045_V2025_2_Entwurf_kompakt_DE.pdf",
  },
  gridPlanApproval: {
    publisher: "Bundesnetzagentur",
    title: "Bundesnetzagentur bestätigt Netzentwicklungsplan Strom 2025-2037/2045",
    asOf: "10.12.2026",
    url: "https://www.bundesnetzagentur.de/SharedDocs/Pressemitteilungen/DE/2026/20261210_NEP.html",
  },
  climateAct: {
    publisher: "Bundesrecht",
    title: "Bundes-Klimaschutzgesetz, §\u00a03",
    asOf: "abgerufen im Dezember 2026",
    url: "https://www.gesetze-im-internet.de/ksg/__3.html",
  },
  renewablesAct: {
    publisher: "Bundesrecht",
    title: "Erneuerbare-Energien-Gesetz, §§\u00a01 und 4",
    asOf: "abgerufen im Dezember 2026",
    url: "https://www.gesetze-im-internet.de/eeg_2014/__4.html",
  },
  windPipeline: {
    publisher: "Ohmnify",
    title: "Jahresrückblick 2026: Erneuerbare in Zahlen",
    asOf: "22.12.2026",
    url: "https://www.ohmnify.io/reports/jahresrueckblick/2026",
  },
  permitReport: {
    publisher: "Bundesministerium für Wirtschaft und Energie",
    title: "Bericht des Bund-Länder-Kooperationsausschusses 2026",
    asOf: "Oktober 2026",
    url: "https://www.bundeswirtschaftsministerium.de/Redaktion/DE/Downloads/E/EEG-Kooperationsausschuss/2026/bericht-bund-laender-kooperationsausschuss-2026.pdf?__blob=publicationFile&v=2",
  },
  windStatus: {
    publisher: "Fachagentur Wind und Solar",
    title: "Status des Windenergieausbaus an Land in Deutschland, 1. Halbjahr 2026 (im Auftrag von BWE und VDMA)",
    asOf: "23.07.2026",
    url: "https://www.wind-energie.de/fileadmin/redaktion/dokumente/publikationen-oeffentlich/themen/06-zahlen-und-fakten/20260723_Status_des_Windenergieausbaus_an_Land_Halbjahr_2026_DE.pdf",
  },
  windAreaAct: {
    publisher: "Bundesrecht",
    title: "Windenergieflächenbedarfsgesetz, §\u00a06b",
    asOf: "abgerufen im Dezember 2026",
    url: "https://www.gesetze-im-internet.de/windbg/__6b.html",
  },
  emissionControlAct: {
    publisher: "Bundesrecht",
    title: "Bundes-Immissionsschutzgesetz, §\u00a010a",
    asOf: "abgerufen im Dezember 2026",
    url: "https://www.gesetze-im-internet.de/bimschg/__10a.html",
  },
  permitDigital: {
    publisher: "Umweltministerium Baden-Württemberg",
    title: "Schnellere Genehmigungen für Windkraft-Anlagen durch Digitalisierung",
    asOf: "24.02.2026",
    url: "https://um.baden-wuerttemberg.de/de/presse-service/presse/pressemitteilung/pid/schnellere-genehmigungen-fuer-windkraft-anlagen-durch-digitalisierung-1",
  },
  offshoreAct: {
    publisher: "Bundesrecht",
    title: "Windenergie-auf-See-Gesetz, §\u00a01",
    asOf: "abgerufen im Dezember 2026",
    url: "https://www.gesetze-im-internet.de/windseeg/__1.html",
  },
  demand2030: {
    publisher: "BDEW",
    title: "Kurzpapier zum Energiewende-Monitoringbericht von EWI und BET",
    asOf: "25.09.2025",
    url: "https://www.bdew.de/media/documents/2025-09-25_Kurzpapier_Monitoring.pdf",
  },
  generationCost: {
    publisher: "Fraunhofer ISE",
    title: "Stromgestehungskosten erneuerbare Energien",
    asOf: "Juli 2024",
    url: "https://www.ise.fraunhofer.de/content/dam/ise/de/documents/publications/studies/DE2024_ISE_Studie_Stromgestehungskosten_Erneuerbare_Energien.pdf",
  },
  fossilImports: {
    publisher: "KfW Research (Johannes Rode), nach Statistischem Bundesamt",
    title: "Die Importrechnung für Öl, Gas und Kohle dürfte 2026 deutlich steigen",
    asOf: "15.10.2026",
    url: "https://www.kfw.de/PDF/Download-Center/Konzernthemen/Research/PDF-Auf-einen-Blick/2026_10_15_fossile_Importe.pdf",
  },
  gridLifetimes: {
    publisher: "Bundesrecht",
    title: "Stromnetzentgeltverordnung, Anlage 1: Betriebsgewöhnliche Nutzungsdauern",
    asOf: "abgerufen im Dezember 2026",
    url: "https://www.gesetze-im-internet.de/stromnev/anlage_1.html",
  },
  oilStocks: {
    publisher: "Bundesrecht",
    title: "Erdölbevorratungsgesetz, §\u00a03: Bevorratungspflicht",
    asOf: "abgerufen im Dezember 2026",
    url: "https://www.gesetze-im-internet.de/erd_lbevg_2012/__3.html",
  },
  gasStorageBdew: {
    publisher: "BDEW",
    title: "Gasversorgung sichern: Marktmechanismen und Vorsorge verbinden",
    asOf: "28.09.2026",
    url: "https://www.bdew.de/energie/gas-gasspeicher-fuellstaende-versorgung/",
  },
  gasStorageInes: {
    publisher: "Initiative Energien Speichern (Verband der Speicherbetreiber)",
    title: "Gasspeicherkapazitäten",
    asOf: "abgerufen im Dezember 2026",
    url: "https://energien-speichern.de/erdgasspeicher/gasspeicherkapazitaeten/",
  },
  gasScenarios: {
    publisher: "Initiative Energien Speichern (Verband der Speicherbetreiber)",
    title: "INES Gas-Szenarien: Niedrige Speicherfüllstände gefährden Versorgungssicherheit bei extremer Kälte",
    asOf: "10.11.2026",
    url: "https://energien-speichern.de/ines-gas-szenarien-niedrige-speicherfuellstaende-gefaehrden-versorgungssicherheit-bei-extremer-kaelte/",
  },
  gas2025: {
    publisher: "Bundesnetzagentur",
    title: "Rückblick: Gasversorgung im Jahr 2025",
    asOf: "Januar 2026",
    url: "https://www.bundesnetzagentur.de/DE/Gasversorgung/a_2025/start.htm",
  },
  gasAlarm2022: {
    publisher: "Bundeszentrale für politische Bildung",
    title: "Habeck ruft zweite Stufe eines Notfallplans aus",
    asOf: "24.06.2022",
    url: "https://www.bpb.de/kurz-knapp/taegliche-dosis-politik/509729/habeck-ruft-zweite-stufe-eines-notfallplans-aus/",
  },
  nordStream: {
    publisher: "Deutscher Bundestag",
    title: "Antwort der Bundesregierung, Drucksache 20/4758: Die Anschläge auf die Nord-Stream-Erdgasleitung",
    asOf: "30.11.2022",
    url: "https://dserver.bundestag.de/btd/20/047/2004758.pdf",
  },
  nordStreamTrial: {
    publisher: "Correctiv",
    title: "Verteidiger: „Nord Stream war eine Waffe Russlands“",
    asOf: "15.10.2026",
    url: "https://correctiv.org/aktuelles/international/2026/10/15/verteidiger-nord-stream-war-eine-waffe-russlands/",
  },
  kaSatEu: {
    publisher: "Europäische Union, Hoher Vertreter",
    title: "Russian cyber operations against Ukraine: Declaration on behalf of the European Union (englisch)",
    asOf: "10.05.2022",
    url: "https://www.eeas.europa.eu/delegations/ukraine/russian-cyber-operations-against-ukraine-declaration-high-representative-behalf_en",
  },
  outageBerlin: {
    publisher: "Stromnetz Berlin",
    title: "Steglitz-Zehlendorf: Aktueller Stand",
    asOf: "10.01.2026",
    url: "https://www.stromnetz.berlin/fur-berlin/steglitz-zehlendorf/",
  },
  outageBerlinBpb: {
    publisher: "Bundeszentrale für politische Bildung",
    title: "Stromausfall in Berlin",
    asOf: "08.01.2026",
    url: "https://www.bpb.de/kurz-knapp/taegliche-dosis-politik/574274/stromausfall-in-berlin/",
  },
  cyberPoland: {
    publisher: "CERT Polska",
    title: "Energy Sector Incident Report – 29 December 2025 (englisch)",
    asOf: "30.01.2026",
    url: "https://cert.pl/uploads/docs/CERT_Polska_Energy_Sector_Incident_Report_2025.pdf",
  },
  satelliteWind: {
    publisher: "ZfK",
    title: "Satelliten-Störung schränkt Betrieb von Windkraftanlagen ein",
    asOf: "01.03.2022",
    url: "https://www.zfk.de/energie/strom/satelliten-stoerung-schraenkt-betrieb-von-windkraftanlagen-ein",
  },
  invertersChina: {
    publisher: "pv magazine, nach einer Antwort der Bundesregierung",
    title: "Cybersecurity: Bundesregierung prüft regulatorische Schritte gegen chinesische Wechselrichter",
    asOf: "29.06.2026",
    url: "https://www.pv-magazine.de/2026/06/29/cybersecurity-bundesregierung-prueft-regulatorische-schritte-gegen-chinesische-wechselrichter/",
  },
  invertersBsi: {
    publisher: "pv magazine",
    title: "Solarspitzen-Gesetz: BSI warnt vor Zugriff chinesischer Hersteller auf deutsche Photovoltaik-Anlagen",
    asOf: "20.01.2025",
    url: "https://www.pv-magazine.de/2025/01/20/solarspitzen-gesetz-bsi-warnt-vor-zugriff-chinesischer-hersteller-auf-deutsche-photovoltaik-anlagen/",
  },
  solarBackup: {
    publisher: "Solarserver, nach dem TÜV-Verband",
    title: "Notstrom mit Solaranlagen: TÜV-Verband legt Checkliste vor",
    asOf: "24.02.2026",
    url: "https://www.solarserver.de/2026/02/24/notstrom-mit-solaranlagen-tuev-verband-legt-checkliste-vor",
  },
  frequencyRetrofit: {
    publisher: "VDE FNN, BSW-Solar, BDEW, ZVEH, ZVEI",
    title: "Nachrüstung von Solarstromanlagen zur Lösung der 50,2-Hz-Problematik geplant",
    asOf: "20.09.2011",
    url: "https://www.vde.com/resource/blob/824828/e0b227dba34542c12db365dc745af6b1/vde-fnn-studie-50-2hz-pressemitteilung-data.pdf",
  },
  iberia: {
    publisher: "ENTSO-E",
    title: "Final Report on the Grid Incident in Spain and Portugal on 28 April 2025 (englisch)",
    asOf: "20.03.2026",
    url: "https://eepublicdownloads.blob.core.windows.net/public-cdn-container/clean-documents/Publications/2025/iberian-blackout/Final%20Report%20on%20the%20Grid%20Incident%20in%20Spain%20and%20Portugal%20on%2028%20April%202025.pdf",
  },
  solarFires: {
    publisher: "Fraunhofer ISE, TÜV Rheinland",
    title: "Projekt zu Brandrisiken bei PV-Anlagen erfolgreich abgeschlossen",
    asOf: "16.04.2015",
    url: "https://www.ise.fraunhofer.de/de/presse-und-medien/presseinformationen/2015/projekt-zu-brandrisiken-bei-pv-anlagen-erfolgreich-abgeschlossen-tuev-rheinland-und-fraunhofer-ise-veroeffentlichen-leitfaden.html",
  },
  storageRegister: {
    publisher: "Bundesnetzagentur",
    title: "Marktstammdatenregister, eigene Auswertung: Batteriespeicher ab 1 MWh",
    asOf: "25.12.2026",
    url: "https://www.marktstammdatenregister.de/MaStR/Einheit/Einheiten/ErweiterteOeffentlicheEinheitenuebersicht",
  },
  leagBoxberg: {
    publisher: "LEAG",
    title: "LEAG Clean Power und Sungrow realisieren GigaBattery Boxberg 1000",
    asOf: "04.12.2026",
    url: "https://www.leag.de/de/news/details/leag-clean-power-und-sungrow-realisieren-gigabattery-boxberg-1000/",
  },
  leagConstruction: {
    publisher: "Batteriespeicher-Report",
    title: "LEAG-Batteriespeicher Jänschwalde und Boxberg: Baustart für 5.600 MWh in der Lausitz",
    asOf: "03.10.2026",
    url: "https://batteriespeicher-report.de/aktuelles/leag-5600-mwh-jaenschwalde-boxberg",
  },
  leagGas: {
    publisher: "LEAG",
    title: "LEAG erhält Zuschläge für sieben Zukunftskraftwerke in der Lausitz und in Bayern",
    asOf: "03.11.2026",
    url: "https://www.leag.de/de/news/details/leag-erhaelt-zuschlaege-fuer-sieben-zukunftskraftwerke-in-der-lausitz-und-in-bayern/",
  },
  batterySimulation: {
    publisher: "Fraunhofer ISE",
    title: "Was Batteriespeicher am Strommarkt bewirken: Simulation mit den Börsengeboten von 2025",
    asOf: "21.09.2026",
    url: "https://www.ise.fraunhofer.de/content/dam/ise/de/documents/presseinformationen/2026/Dokumentation_Batteriespeicher_Strommarkt_2025.pdf",
  },
  batteryFailures: {
    publisher: "EPRI",
    title: "Risk Factors and Failure Statistics of Lithium Ion BESS (englisch)",
    asOf: "Oktober 2026",
    url: "https://www.wpr.org/wp-content/uploads/2026/10/3002034920_Risk-Factors-and-Failure-Statistics-of-Lithium-Ion-BESS.pdf",
  },
  ariadne: {
    publisher: "Kopernikus-Projekt Ariadne",
    title: "Eine kosteneffiziente Energiewende: Wo liegen die entscheidenden Hebel?",
    asOf: "Mai 2025",
    url: "https://ariadneprojekt.de/media/2025/05/Ariadne-kompakt_Szenarien2025_Mai2025.pdf",
  },
  aurora: {
    publisher: "Aurora Energy Research, im Auftrag der EnBW",
    title: "Systemkostenstudie",
    asOf: "April 2025",
    url: "https://auroraer.com/wp-content/uploads/2025/04/Aurora_EnBW_Systemkostenstudie_Apr-25_public.pdf",
  },
  osmGrid: {
    publisher: "© OpenStreetMap-Mitwirkende (ODbL), aufbereitet von PyPSA-Eur",
    title: "Prebuilt Electricity Network for PyPSA-Eur based on OpenStreetMap Data, Version 0.7",
    asOf: "12.02.2026",
    url: "https://zenodo.org/records/18619025",
  },
  scigridGas: {
    publisher: "DLR, SciGRID_gas (CC BY 4.0), verändert",
    title: "SciGRID_gas IGGIELGNC-1, Version 0.2",
    asOf: "Datenstand 2021",
    url: "https://zenodo.org/records/5509988",
  },
  gridMonitoring: { publisher: "Bundesnetzagentur", title: "Monitoring des Netzausbaus, Stand nach dem zweiten Quartal 2026", asOf: "30.06.2026", url: "https://www.netzausbau.de/Daten/monitoring/de.html" },
  bbplg1: { publisher: "Bundesnetzagentur", title: "Vorhaben 1: Emden/Ost – Osterath (A-Nord)", asOf: "02.12.2026", url: "https://www.netzausbau.de/Vorhaben/ansicht/de.html?nummer=1&gruppe=bbplg" },
  bbplg2: { publisher: "Bundesnetzagentur", title: "Vorhaben 2: Osterath – Philippsburg (Ultranet)", asOf: "03.12.2026", url: "https://www.netzausbau.de/Vorhaben/ansicht/de.html?nummer=2&gruppe=bbplg" },
  bbplg3: { publisher: "Bundesnetzagentur", title: "Vorhaben 3: Brunsbüttel – Großgartach (SuedLink)", asOf: "25.11.2026", url: "https://www.netzausbau.de/Vorhaben/ansicht/de.html?nummer=3&gruppe=bbplg" },
  bbplg4: { publisher: "Bundesnetzagentur", title: "Vorhaben 4: Wilster – Bergrheinfeld/West (SuedLink)", asOf: "25.11.2026", url: "https://www.netzausbau.de/Vorhaben/ansicht/de.html?nummer=4&gruppe=bbplg" },
  bbplg5: { publisher: "Bundesnetzagentur", title: "Vorhaben 5: Wolmirstedt – Isar (SuedOstLink)", asOf: "04.12.2026", url: "https://www.netzausbau.de/Vorhaben/ansicht/de.html?nummer=5&gruppe=bbplg" },
  aNordCost: { publisher: "Amprion", title: "Baustart für A-Nord in Nordrhein-Westfalen", asOf: "11.04.2025", url: "https://www.amprion.net/Presse/Presse-Detailseite_80640.html" },
  ultranetCost: { publisher: "TransnetBW", title: "Erster Gleichstromfluss bei ULTRANET", asOf: "04.12.2026", url: "https://www.transnetbw.de/de/newsroom/news/erster-Gleichstromfluss-bei-ULTRANET" },
  dcCosts: { publisher: "Deutscher Bundestag", title: "Antwort der Bundesregierung, Drucksache 21/2519: Kosten und Leistungsfähigkeit der Nord-Süd-Stromtrasse", asOf: "03.11.2025", url: "https://dserver.bundestag.de/btd/21/025/2102519.pdf" },
  distributionPlans: { publisher: "Bundesnetzagentur, SMARD", title: "Update: Verteilernetze bis 2045", asOf: "27.03.2025", url: "https://www.smard.de/page/home/topic-article/444/215544" },
  gasSupply: { publisher: "Bundesnetzagentur", title: "Aktuelle Lage Gasversorgung: Speicherfüllstände", asOf: "täglich aktualisiert", url: "https://www.bundesnetzagentur.de/DE/Gasversorgung/aktuelle_gasversorgung/start.html" },
  agsi: { publisher: "Gas Infrastructure Europe", title: "AGSI+: Gasspeicher in Deutschland (englisch)", asOf: "täglich aktualisiert", url: "https://agsi.gie.eu/data-overview/DE" },
  gridExpansion: {
    publisher: "Bundesnetzagentur",
    title: "Netzausbau: Vorhaben nach Bundesbedarfsplangesetz",
    asOf: "abgerufen im Dezember 2026",
    url: "https://www.netzausbau.de/",
  },
  heatingValues: {
    publisher: "AG Energiebilanzen",
    title: "Heizwerte der Energieträger 2005 bis 2021",
    asOf: "April 2022",
    url: "https://ag-energiebilanzen.de/wp-content/uploads/2022/04/Heizwerte_2005-2021.pdf",
  },
  adacEv: {
    publisher: "ADAC",
    title: "Test E-Autos: So hoch sind Reichweite und Verbrauch wirklich",
    asOf: "2026",
    url: "https://www.adac.de/rund-ums-fahrzeug/elektromobilitaet/elektroauto/stromverbrauch-elektroautos-adac-test/",
  },
  heatPumpField: {
    publisher: "Fraunhofer ISE",
    title: "Wärmepumpen heizen auch im Altbau klimafreundlich (Feldtest WP-QS im Bestand)",
    asOf: "03.11.2025",
    url: "https://www.ise.fraunhofer.de/content/dam/ise/de/documents/presseinformationen/2025/3025_ISE_PI_Waermepumpen-heizen-auch-im-Altbau-klimafreundlich.pdf",
  },
  lightbulbs: {
    publisher: "Martin Thoma",
    title: "Is it worth changing the Lightbulb?",
    asOf: "18.09.2021",
    url: "https://martin-thoma.com/is-it-worth-changing-the-lightbulb/",
  },
  efficiencyAct: {
    publisher: "Bundesrecht",
    title: "Energieeffizienzgesetz, §\u00a04",
    asOf: "abgerufen im Dezember 2026",
    url: "https://www.gesetze-im-internet.de/enefg/__4.html",
  },
  heatPlansAll: {
    publisher: "Öko-Institut, Fraunhofer ISE",
    title: "Auswertung der Kommunalen Wärmeplanung im Projekt KOMpare, 2. Ausgabe",
    asOf: "24.08.2026",
    url: "https://www.oeko.de/fileadmin/oekodoc/Komm-Waermeplanung-DE.pdf",
  },
  population: {
    publisher: "Statistisches Bundesamt",
    title: "Städte nach Fläche, Bevölkerung und Bevölkerungsdichte",
    asOf: "31.12.2024",
    url: "https://www.destatis.de/DE/Themen/Laender-Regionen/Regionales/Gemeindeverzeichnis/Administrativ/05-staedte.html",
  },
  heatPlanBerlin: {
    publisher: "Senatsverwaltung für Mobilität, Verkehr, Klimaschutz und Umwelt Berlin",
    title: "Berliner Wärmeplan 2026",
    asOf: "Juni 2026",
    url: "https://www.berlin.de/sen/uvk/_assets/klimaschutz/waermewende/waermeplan/berliner-waermeplan-2026.pdf",
  },
  heatPlanHamburg: {
    publisher: "Behörde für Umwelt, Klima, Energie und Agrarwirtschaft Hamburg",
    title: "Bericht zum Wärmeplan für Hamburg",
    asOf: "Juni 2026",
    url: "https://www.hamburg.de/resource/blob/1177442/ab152a7d2cdaefc84d41abf2a8a8e6af/d-bericht-zum-waermeplan-final-data.pdf",
  },
  heatPlanMunich: {
    publisher: "FfE, Stadtwerke München, Landeshauptstadt München",
    title: "Wärmestrategie München",
    asOf: "März 2024",
    url: "https://datenraum-waermeplanung.de/public/v1/waermeplan/091620000000/8b92fd20-f54d-4e2b-86d5-2bff9537e50c",
  },
  heatPlanStatus: {
    publisher: "Deutsche Energie-Agentur (dena)",
    title: "Datensatz zum Status quo der Kommunalen Wärmeplanung",
    asOf: "08.12.2026",
    url: "https://api.kww-halle.de/fileadmin/user_upload/KWW-Datensatz_Status-quo-KWP_Dezember-2026.xlsx",
  },
  heatPlanningAct: {
    publisher: "Deutscher Bundestag, Bundesrat",
    title: "Gesetz zur Änderung des Wärmeplanungsgesetzes, Drucksache 731/26",
    asOf: "11.12.2026",
    url: "https://dserver.bundestag.de/brd/2026/0731-26.pdf",
  },
  heatPlanAtlas: {
    publisher: "Kompetenzzentrum Kommunale Wärmewende (dena)",
    title: "Status quo der Kommunalen Wärmeplanung und Wärmewendeatlas",
    asOf: "abgerufen im Dezember 2026",
    url: "https://www.kww-halle.de/hintergrund/waermewende-status-quo",
  },
  map: {
    publisher: "Bundesamt für Kartographie und Geodäsie",
    title: "Verwaltungsgebiete 1:5 000 000 (VG5000), Datenquellen",
    asOf: "abgerufen im Dezember 2026",
    url: "https://sgx.geodatenzentrum.de/web_public/gdz/datenquellen/datenquellen_vg_nuts.pdf",
  },
  hydrogenFnb: {
    publisher: "FNB Gas, über gwf Gas + Energie",
    title: "Zwei Jahre Wasserstoff-Kernnetz: Aus dem Plan entsteht ein Netz",
    asOf: "Oktober 2026",
    url: "https://gwf-gas.de/verbaende/zwei-jahre-wasserstoff-kernnetz-aus-dem-plan-entsteht-ein-netz/",
  },
  hydrogenCoreGrid: {
    publisher: "Bundesnetzagentur",
    title: "Genehmigung des Wasserstoff-Kernnetzes mit Maßnahmenlisten",
    asOf: "Oktober 2024",
    url: "https://www.bundesnetzagentur.de/wasserstoff-kernnetz",
  },
  hydrogenStatus: {
    publisher: "Bundesnetzagentur, Netzbetreiber",
    title: "Netzentwicklungsplan Gas und Wasserstoff 2025, zweiter Entwurf, mit Umsetzungsstand und Maßnahmenkarte",
    asOf: "Juni 2026, Umsetzungsstand vom 01.09.2025",
    url: "https://www.bundesnetzagentur.de/DE/Fachthemen/ElektrizitaetundGas/NEP/Gas/start.html",
  },
  plattlingHeatPlan: {
    publisher: "Stadt Plattling",
    title: "Kommunale Wärmeplanung, Abschlussbericht zur öffentlichen Auslegung (Entwurf)",
    asOf: "04.03.2026",
    url: "https://www.esb.de/_Resources/Persistent/e/c/a/1/eca199fc9757124c855397e74907b697dfecbe35/20260319_Kommunale%20W%C3%A4rmeplanung%20Plattling_Abschlussbericht_final.pdf",
  },
  hydrogenMonitor: {
    publisher: "EWI im Auftrag des BDEW",
    title: "Wasserstoffmonitor Q4/2026",
    asOf: "30.09.2026",
    url: "https://www.bdew.de/energie/gas-wasserstoff-biogas/wasserstoffmonitor/",
  },
  hydrogenGascade: {
    publisher: "GASCADE",
    title: "GASCADE nimmt 400 Kilometer Wasserstoff-Kernnetz in Betrieb",
    asOf: "Dezember 2025",
    url: "https://www.mynewsdesk.com/de/die-gas-und-wasserstoffwirtschaft/news/gascade-commissioning-400-kilometer-hydrogen-backbone-network-504296",
  },
  hydrogenGetH2: {
    publisher: "RWE, OGE, Nowega, SYNEQT",
    title: "GET H2 Nukleus nimmt Fahrt auf: Erster Wasserstoff aus Lingen erreicht Marl",
    asOf: "04.08.2026",
    url: "https://www.rwe.com/-/media/RWE/documents/07-presse/rwe-generation-se/2026/2026-08-04-get-h2-nukleus-nimmt-fahrt-auf.pdf",
  },
  hydrogenEmdenLine: {
    publisher: "Energie & Management",
    title: "EWE baut Anschluss ans H2-Kernnetz",
    asOf: "Juli 2026",
    url: "https://www.energie-und-management.de/nachrichten/energieerzeugung/detail/ewe-baut-anschluss-ans-h2-kernnetz-368693",
  },
  hydrogenIndustry: {
    publisher: "CHEMIE TECHNIK",
    title: "Wie sieht das neue Wasserstoff-Netz für Deutschland aus?",
    asOf: "Februar 2025",
    url: "https://www.chemietechnik.de/energie-utilities/wasserstoff/plaene-fuer-ein-nationales-wasserstoff-netz-in-deutschland-341.html",
  },
  electrolysis2025: {
    publisher: "VALVE WORLD EXPO",
    title: "Rückblick auf das Wasserstoffjahr 2025: Ludwigshafen, Oberhausen, Hamburg",
    asOf: "2025",
    url: "https://www.valveworldexpo.de/de/Media_News/News/Themen/R%C3%BCckblick_auf_das_Wasserstoffjahr_2025",
  },
  electrolysisLauchstaedt: {
    publisher: "Uniper, VNG, über chemie.de",
    title: "Energiepark Bad Lauchstädt produziert erstmals Grünen Wasserstoff",
    asOf: "November 2026",
    url: "https://www.chemie.de/news/1190357/energiepark-bad-lauchstaedt-produziert-erstmals-gruenen-wasserstoff.html",
  },
  electrolysisLingen: {
    publisher: "ingenieur.de",
    title: "400 MW Elektrolyse im Bau: Deutschlands Wasserstoff-Zentrum beliefert jetzt Chemie im Ruhrgebiet",
    asOf: "09.12.2026",
    url: "https://www.ingenieur.de/technik/fachbereiche/energie/wasserstoff-statt-erdol-diese-stadt-baut-mehr-elektrolyse-als-der-rest-des-landes/",
  },
  electrolysisHamburg: {
    publisher: "H2 News",
    title: "Hamburg: Letzte Module für 100-MW-Elektrolyseur eingetroffen (englisch)",
    asOf: "02.09.2026",
    url: "https://h2-news.de/en/wirtschaft-unternehmen/hamburg-letzte-module-fuer-100-mw-elektrolyseur-eingetroffen/",
  },
  electrolysisWesseling: {
    publisher: "H2 international",
    title: "100 MW PEM Electrolyser Refhyne 2: ITM Power Delivers First Stacks (englisch)",
    asOf: "21.09.2026",
    url: "https://www.h2-international.com/h2-production/h2-production-100-mw-pem-electrolyser-refhyne-2-itm-power-delivers-first-stacks",
  },
  electrolysisSalzgitter: {
    publisher: "Mannesmann Line Pipe",
    title: "SALCOS-Baustelle Salzgitter",
    asOf: "2026",
    url: "https://magazin.mannesmann-linepipe.com/de/2026/titelthema/salcos-baustelle-salzgitter/",
  },
  electrolysisLeuna: {
    publisher: "Klimareporter",
    title: "Sicherheitsvorfälle bremsen grünen Wasserstoff in Leuna aus",
    asOf: "28.09.2026",
    url: "https://klimareporter.de/technik/sicherheitsvorfaelle-bremsen-gruenen-wasserstoff-in-leuna-aus",
  },
  geonames: {
    publisher: "GeoNames",
    title: "Ortskoordinaten Deutschland, CC BY 4.0, gerundet",
    asOf: "Dezember 2026",
    url: "https://www.geonames.org/",
  },
};

// ---------- Heute: Verbrauch ----------

export const FINAL_ENERGY_YEARS = [1990, 2024, 2025];
/** Tables 6.1 to 6.4 and 6.6 of `ageb`, in petajoules; 2025 is provisional. */
export const FINAL_ENERGY_PJ = {
  industry: {
    hardCoal: [501.3, 285.5, 265.6],
    lignite: [367.9, 56.5, 54.0],
    oil: [351.2, 80.0, 82.5],
    gas: [892.8, 782.5, 752.5],
    renewables: [14.7, 121.4, 117.2],
    other: [0, 74.6, 73.3],
    electricity: [748.2, 669.7, 643.0],
    districtHeat: [100.9, 117.3, 116.6],
    total: [2977.0, 2187.5, 2104.7],
  },
  households: {
    hardCoal: [38, 1.7, 1.3],
    lignite: [351.3, 5.5, 5.7],
    oil: [740, 423.2, 405.5],
    gas: [607, 812.6, 861.1],
    renewables: [38.7, 365.9, 411.0],
    other: [0, 0, 0],
    electricity: [422, 476.1, 477.1],
    districtHeat: [160, 185.3, 193.3],
    total: [2357, 2270.3, 2355.0],
  },
  services: {
    hardCoal: [31.6, 0.0, 0.0],
    lignite: [256.2, 0, 0],
    oil: [640.8, 171.5, 169.5],
    gas: [289.0, 341.5, 371.2],
    renewables: [0.7, 142.8, 151.6],
    other: [0, 0, 0],
    electricity: [418.9, 459.2, 472.8],
    districtHeat: [122.3, 81.6, 92.5],
    total: [1759.5, 1196.7, 1257.6],
  },
  transport: {
    hardCoal: [0.6, 0, 0],
    lignite: [0, 0, 0],
    oil: [2329.0, 2298.3, 2357.8],
    gas: [0, 2.2, 0.7],
    renewables: [0, 123.0, 144.6],
    other: [0, 0, 0],
    electricity: [49.2, 62.5, 68.0],
    districtHeat: [0, 0, 0],
    total: [2378.8, 2486.0, 2571.0],
  },
  all: {
    hardCoal: [571.5, 287.2, 266.9],
    lignite: [975.4, 62.0, 59.7],
    oil: [4061.1, 2973.0, 3015.3],
    gas: [1788.8, 1938.8, 1985.5],
    renewables: [54.1, 753.1, 824.4],
    other: [0, 74.6, 73.3],
    electricity: [1638.3, 1667.6, 1660.9],
    districtHeat: [383.1, 384.2, 402.4],
    total: [9472.3, 8140.6, 8288.4],
  },
};

/** Table 2.1 of `ageb`: primary energy 2024 in petajoules. */
export const PRIMARY_ENERGY_2024_PJ = {
  hardCoal: 773.6,
  lignite: 809.5,
  oil: 3830.1,
  gas: 2732.9,
  renewables: 2127.2,
  other: 203.2,
  exchange: 94.6,
  total: 10571.0,
};

/** `agebUse`, final energy 2024 by purpose, in petajoules. */
export const ENERGY_USE_2024_PJ = {
  industry: { heat: 1610.5, cold: 49.7, motion: 468.5, computing: 26.7, light: 32.1, total: 2187.5 },
  households: { heat: 2018.5, cold: 112.7, motion: 20.7, computing: 80.7, light: 37.8, total: 2270.3 },
  services: { heat: 682.2, cold: 43.4, motion: 161.7, computing: 159.3, light: 150.1, total: 1196.7 },
  transport: { heat: 12.9, cold: 2.5, motion: 2447.3, computing: 10.4, light: 12.9, total: 2486.0 },
  all: { heat: 4324.1, cold: 208.3, motion: 3098.2, computing: 277.1, light: 232.9, total: 8140.6 },
};

// ---------- Heute: Emissionen ----------

export const EMISSION_YEARS = Array.from({ length: 36 }, (_, i) => 1990 + i);
/**
 * `emissions`, sheet "THG kurz": greenhouse gases in thousand tonnes of CO₂ equivalent, without land use
 * and forests, one value per year of EMISSION_YEARS; 2025 is an estimate.
 */
export const EMISSIONS_KT = [
  1253127.9, 1206392.3, 1157977.0, 1148482.6, 1130813.9, 1123404.1, 1140199.9, 1104782.6, 1079982.5,
  1045537.5, 1042998.2, 1057082.3, 1036658.0, 1030538.8, 1010676.3, 988947.5, 1001999.0, 963510.9,
  964925.1, 901284.5, 933249.9, 907615.2, 916945.4, 936610.2, 895231.9, 898605.7, 899030.1,
  886279.8, 850135.0, 798000.5, 730972.4, 762772.7, 749266.4, 669578.4, 649769.5, 648866.6,
];
/** The same sheet: the sectors of the Klimaschutzgesetz in 2024 and 2025. */
export const EMISSIONS_BY_SECTOR_KT = {
  energy: [189698.6, 189088.0],
  industry: [149767.1, 144141.7],
  buildings: [99998.0, 103365.9],
  transport: [144182.3, 146305.2],
  agriculture: [60846.1, 60842.5],
  waste: [5277.3, 5123.5],
};
/** `emissionsPage`: share of all greenhouse gases 2025 that comes from burning fossil fuels, in percent. */
export const EMISSIONS_FROM_FUEL_PERCENT = 83.9;
/** `climateAct`: cut against 1990 in percent, at least. */
export const EMISSION_TARGETS_PERCENT = { 2030: 65, 2040: 88 };
/**
 * `emissionsProjection`: cut by 2030 in percent with the measures in place in November 2025, and the cut
 * per year that the target for 2030 needs from 2026 on, in million tonnes.
 */
export const EMISSIONS_PROJECTION = { cut2030Percent: 62.6, neededPerYearMt: 42 };
/**
 * What readers know from everyday life or see as a dip in the emissions, in the order of the years. `source` is
 * the key of the source that gives the date. No entry says how much it cut: the sources don't give that on the
 * same basis as the emissions. The text has no full stop, because the link to the source follows it.
 */
export const EMISSION_MILESTONES = [
  { year: 2000, title: "Erneuerbare-Energien-Gesetz", text: "Strom aus Wind, Sonne und Biomasse bekommt eine feste Vergütung", source: "renewablesActStart" },
  { year: 2005, title: "EU-Emissionshandel", text: "Kraftwerke und große Fabriken brauchen für jede Tonne CO₂ eine Berechtigung", source: "emissionsTrading" },
  { year: 2009, title: "Wirtschaftskrise", text: "Die Industrie stößt viel weniger aus und braucht weniger Strom", source: "emissionsDrop2009" },
  { year: 2012, title: "Aus für Glühlampen", text: "Seit September dürfen sie bis auf Ausnahmen nicht mehr neu in den Handel", source: "bulbPhaseOut" },
  { year: 2020, title: "Corona-Pandemie", text: "Ihre Folgen erklären nur einen Teil des Rückgangs von 2019 auf 2020", source: "emissionTargetsPage" },
  { year: 2021, title: "CO₂-Preis fürs Heizen und Tanken", text: "Er beginnt bei 25 Euro je Tonne", source: "fuelEmissionsAct" },
  { year: 2023, title: "Praktisch nur noch LEDs", text: "Auch Leuchtstoffröhren und kleine Halogenlampen (G4, G9) dürfen nicht mehr neu in den Handel. Reste werden noch verkauft", source: "lampPhaseOut" },
];

// ---------- Heute: Strom ----------

export const POWER_YEARS = Array.from({ length: 21 }, (_, i) => 2005 + i);
/** `bdew`, gross figures in TWh, one value per year of POWER_YEARS; 2025 is provisional. */
export const POWER_GENERATION_TWH = {
  total: [615.8, 632.8, 633.7, 634.7, 590.0, 626.5, 607.5, 624.1, 632.9, 621.7, 642.0, 644.8, 647.2, 639.5, 606.6, 572.5, 586.4, 571.1, 503.8, 493.9, 499.4],
  nuclear: [163.0, 167.4, 140.5, 148.8, 134.9, 140.6, 108.0, 99.5, 97.3, 97.1, 91.8, 84.6, 76.3, 76.0, 75.1, 64.4, 69.1, 34.7, 7.2, 0, 0],
  lignite: [154.1, 151.1, 155.1, 150.6, 145.6, 145.9, 150.1, 160.7, 160.9, 155.8, 154.5, 149.5, 148.4, 145.6, 114.0, 91.7, 110.1, 116.2, 86.3, 78.8, 74.2],
  hardCoal: [134.1, 137.9, 142.0, 124.6, 107.9, 117.0, 112.4, 116.4, 127.3, 118.6, 117.7, 112.2, 92.9, 82.6, 57.5, 42.8, 54.6, 63.7, 38.5, 26.9, 29.8],
  gas: [72.2, 74.7, 77.5, 88.5, 80.3, 88.8, 85.7, 75.9, 67.0, 60.6, 61.5, 80.6, 86.0, 81.6, 89.9, 94.7, 90.3, 79.0, 76.6, 81.6, 86.4],
  oil: [11.9, 10.8, 9.8, 9.5, 9.9, 8.6, 7.0, 7.5, 7.0, 5.5, 6.1, 5.7, 5.5, 5.1, 4.8, 4.7, 4.6, 5.8, 4.9, 4.3, 4.0],
  hydro: [19.6, 20.0, 21.2, 20.4, 19.0, 21.0, 17.7, 22.1, 23.0, 19.6, 19.0, 20.5, 20.2, 17.9, 20.2, 18.7, 19.4, 16.5, 18.8, 21.4, 16.0],
  windOnshore: [27.9, 31.4, 40.5, 41.4, 39.5, 38.8, 49.2, 51.0, 52.0, 57.0, 72.2, 67.9, 88.0, 90.9, 101.1, 104.5, 90.6, 100.1, 118.1, 112.9, 107.1],
  windOffshore: [0, 0, 0, 0, 0.038, 0.2, 0.6, 0.7, 0.9, 1.5, 8.3, 12.3, 17.6, 19.5, 24.7, 27.3, 24.4, 25.2, 24.0, 26.1, 26.7],
  solar: [1.3, 2.2, 3.1, 4.4, 6.6, 11.7, 20.6, 27.5, 31.5, 36.5, 39.2, 38.6, 39.8, 45.9, 46.7, 51.0, 50.6, 61.0, 62.9, 75.6, 90.0],
  biomass: [11.5, 15.0, 20.1, 23.3, 26.5, 29.1, 32.1, 38.4, 40.1, 42.2, 44.6, 45.0, 45.0, 47.5, 47.1, 48.1, 47.6, 45.2, 43.4, 43.3, 43.1],
  waste: [3.2, 3.9, 4.5, 4.7, 4.3, 4.7, 4.8, 5.0, 5.4, 6.1, 5.8, 5.9, 6.0, 6.2, 5.8, 5.8, 5.8, 5.6, 5.7, 5.5, 5.6],
  geothermal: [0, 0, 0, 0.017, 0.019, 0.028, 0.019, 0.025, 0.1, 0.1, 0.1, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2],
  otherFossil: [17.1, 18.4, 19.4, 18.5, 15.6, 20.2, 19.5, 19.4, 20.4, 21.1, 21.4, 21.7, 21.5, 20.6, 19.5, 18.3, 19.2, 17.9, 17.1, 17.1, 16.5],
  exchange: [-8.5, -19.8, -19.1, -22.4, -14.3, -17.7, -6.3, -23.1, -33.8, -35.6, -51.8, -53.7, -55.0, -51.2, -34.9, -20.9, -20.4, -28.3, 8.3, 24.2, 17.8],
  grossConsumption: [607.3, 613.0, 614.6, 612.2, 575.7, 608.8, 601.3, 601.0, 599.1, 586.1, 590.2, 591.1, 592.2, 588.3, 571.7, 551.6, 566.0, 542.8, 512.2, 518.1, 517.2],
};

/** `bdew2026`: provisional, partly estimated. Shares in percent, energy in TWh. */
export const POWER_2026 = {
  renewablesShareOfConsumption: 58.6,
  renewables: 307.0,
  windOnshore: 111.6,
  windOffshore: 30.6,
  solar: 103.9,
  grossGeneration: 527.2,
  grossConsumption: 524.1,
  exchange: -3.0,
};

/**
 * `powerPrice`, page 10: average price of new contracts for households in ct/kWh in 2026, as of October,
 * with the basic charge. `gridFeeDrop` is how much the grid fee fell against 2025 (summary of the report).
 */
export const POWER_PRICE_2026 = {
  consumptionKwh: 3500,
  total: 37.3,
  procurement: 15.41,
  gridFee: 9.24,
  valueAddedTax: 5.95,
  powerTax: 2.05,
  levies: { offshoreGrid: 0.941, specialGridUse: 1.559, combinedHeatPower: 0.446, concession: 1.666 },
  gridFeeDrop: 1.7,
};

// ---------- Heute: Netze ----------

/** Tables 21/22 of `monitoring` (2024): circuit length in thousand km; ranges from its glossary. */
export const GRID_LEVELS = [
  { id: "extraHigh", name: "Höchstspannung", range: "über 125 kV", length: 38.1, role: "Fernübertragung zwischen den Regionen und mit dem Ausland. Betrieben von vier Übertragungsnetzbetreibern." },
  { id: "high", name: "Hochspannung", range: "72,5 bis 125 kV", length: 95.8, role: "Verteilt den Strom in die Regionen und versorgt große Industriebetriebe." },
  { id: "medium", name: "Mittelspannung", range: "1 bis 72,5 kV", length: 534.9, role: "Verbindet Orte und Stadtteile und versorgt größere Betriebe." },
  { id: "low", name: "Niederspannung", range: "bis 1 kV", length: 1304.9, role: "Führt bis ins Haus: Haushalte, Wärmepumpen, Ladepunkte und Dachsolaranlagen." },
];
export const GRID_FACTS = {
  totalLength: 1973.8,
  operators: 855,
  peakLoad: 75.8, // GW, 15.01.2024
  outageMinutes: 11.7, // SAIDI, low and medium voltage
  congestionEnergy: 30.32, // TWh
  congestionCost: 2.9, // bn €
};

/**
 * The large direct-current lines under construction, from their project pages (`bbplg1` to `bbplg5`),
 * drawn as a straight line between their converter sites: longitude and latitude of the nearby town.
 * The lines run from north to south, the direction in which they mostly carry power.
 * km: route length; doneKm: "fertiggestellt" on the project page at `asOf`; none is in operation.
 * DC3 and DC4 share most of their route in one trench: never add their kilometres.
 * cost: the developers' figure; for SuedLink and SuedOstLink only the sum `dcCosts` exists.
 */
export const PLANNED_DC_LINES = [
  {
    name: "A-Nord", code: "DC1", from: ["Emden", 7.25, 53.37], to: ["Osterath", 6.62, 51.27],
    km: 304, doneKm: 64, gw: 2, build: "Erdkabel, Freileitung", operators: "Amprion", commissioning: 2027,
    phase: "im Bau", asOf: "02.12.2026", source: "bbplg1", cost: { text: "rund 3 Mrd. Euro", source: "aNordCost" },
  },
  {
    name: "Ultranet", code: "DC2", from: ["Osterath", 6.62, 51.27], to: ["Philippsburg", 8.44, 49.25],
    km: 342, doneKm: 202, gw: 2, build: "Freileitung, meist auf vorhandenen Masten", operators: "Amprion, TransnetBW", commissioning: 2026,
    phase: "im Bau; am 4. Dezember 2026 floss der erste Gleichstrom", asOf: "03.12.2026", source: "bbplg2", cost: { text: "rund 2,4 Mrd. Euro", source: "ultranetCost" },
  },
  {
    name: "SuedLink", code: "DC3", from: ["Brunsbüttel", 9.14, 53.9], to: ["Großgartach", 9.12, 49.14],
    km: 693, doneKm: 72, gw: 2, build: "Erdkabel", operators: "TenneT, TransnetBW", commissioning: 2028,
    phase: "im Bau", asOf: "25.11.2026", source: "bbplg3", cost: null,
  },
  {
    name: "SuedLink", code: "DC4", from: ["Wilster", 9.37, 53.92], to: ["Bergrheinfeld", 10.18, 50.0],
    km: 539, doneKm: 45, gw: 2, build: "Erdkabel, Freileitung", operators: "TenneT, TransnetBW", commissioning: 2028,
    phase: "im Bau", asOf: "25.11.2026", source: "bbplg4", cost: null,
  },
  {
    name: "SuedOstLink", code: "DC5", from: ["Wolmirstedt", 11.63, 52.25], to: ["Isar bei Landshut", 12.29, 48.6],
    km: 543, doneKm: 96, gw: 2, build: "Erdkabel, Freileitung", operators: "50Hertz, TenneT", commissioning: 2027,
    phase: "im Bau", asOf: "04.12.2026", source: "bbplg5", cost: null,
  },
];
/** `dcCosts`: planned and spent cost of BBPlG projects 3, 4, 5 and 5a together, in billion €. */
export const DC_COSTS_BN = { planned: 13.6, spent: 6.4 };
/** `dcCosts`: cost rates of the grid development plan 2023 in million € per km of new route. */
export const COST_PER_KM_MIO = { dcCable: 6.6, ac380: 4.5 };
/** `gridMonitoring`, as of 30.06.2026: lines in the grid expansion laws (BBPlG and EnLAG) in km. */
export const EXPANSION_LAW_KM = { total: 15071 + 1808, operating: 2983 };
/**
 * Tables of `distributionPlans`: grid expansion that the 82 largest distribution operators planned
 * (Netzausbaupläne 2024, as of 31.12.2023), without pure replacement. bn: billion € in 2024–2033 and
 * 2034–2045; km: thousand km of lines built or reinforced in the same periods. In km, each
 * transformer level counts with the lower voltage level; `null`: no separate value.
 */
export const DISTRIBUTION_PLANS = [
  { id: "high", name: "Hochspannung", bn: [36.3, 24.1], km: [22.7, 15.8] },
  { id: "highMedium", name: "Umspannung Hoch- auf Mittelspannung", bn: [17.4, 18.9], km: null },
  { id: "medium", name: "Mittelspannung", bn: [23.2, 21.4], km: [119.1, 99.3] },
  { id: "mediumLow", name: "Umspannung Mittel- auf Niederspannung", bn: [12, 10.9], km: null },
  { id: "low", name: "Niederspannung", bn: [18.7, 20.4], km: [127.9, 117.3] },
  { id: "other", name: "Gesamtnetz und Sonstiges", bn: [1.8, 1], km: [0.7, 1.7] },
];
/** `distributionPlans`, text: the plans add up to about 110 billion € by 2033 and 207 billion € by 2045. */
export const DISTRIBUTION_INVESTMENT_BN = { 2033: 110, 2045: 207 };
/** `monitoring`: share of each voltage level that the plans cover, in percent. */
export const DISTRIBUTION_COVERAGE_PERCENT = { high: 100, mediumLow: 80 };
/** Gas transmission network length at the end of 2024 in km, `monitoring`. */
export const GAS_TRANSMISSION_KM = 43500;

/**
 * Hydrogen. `hydrogenFnb`: operatingKm of the core network in October 2026, further km by the end of 2027;
 * `hydrogenCoreGrid`: coreKm approved for 2032. `hydrogenMonitor`, as of 30.09.2026: electrolysis in MW; it
 * counts plants in commissioning, such as Lingen, as under construction. `hydrogenIndustry`: length of
 * the older pipelines of the chemical industry, which are not part of the core network.
 */
export const HYDROGEN = {
  operatingKm: 537, nextKm: 900, coreKm: 9040, coreYear: 2032,
  electrolysisMw: 184, electrolysisBuildingMw: 1174,
  industryKm: { rhineRuhr: 240, centralGermany: 150, heide: 30 },
};
/** Places on the hydrogen lines: longitude and latitude, `geonames`, rounded to about 1 km. */
export const HYDROGEN_PLACES = {
  "Achim": [9.03, 53.01],
  "Altbach": [9.38, 48.72],
  "Amelsbüren": [7.61, 51.88],
  "Apollensdorf": [12.55, 51.88],
  "Arzberg": [12.19, 50.06],
  "Averbruch": [6.75, 51.55],
  "Bad Bentheim": [7.16, 52.3],
  "Bad Krozingen": [7.7, 47.92],
  "Bad Lauchstädt": [11.87, 51.39],
  "Bernburg": [11.74, 51.79],
  "Bissingen": [10.62, 48.72],
  "Blumberg": [13.62, 52.6],
  "Bobbau": [12.27, 51.69],
  "Bremen": [8.76, 53.13],
  "Brunsbüttel": [9.14, 53.9],
  "Buchholz": [12.93, 52.16],
  "Bunde": [7.27, 53.18],
  "Burgkirchen": [12.73, 48.17],
  "Böhlen": [12.39, 51.2],
  "Cavertitz": [13.13, 51.38],
  "Cörmigk": [11.84, 51.73],
  "Dillingen": [6.73, 49.36],
  "Dingolfing": [12.49, 48.64],
  "Dormagen": [6.83, 51.1],
  "Dorsten": [6.97, 51.66],
  "Dürrengleina": [11.54, 50.86],
  "Ellund": [9.31, 54.8],
  "Elsfleth": [8.46, 53.24],
  "Elten": [6.16, 51.87],
  "Emden": [7.21, 53.37],
  "Emsbüren": [7.3, 52.39],
  "Epe": [7.04, 52.18],
  "Erlangen-Tennenlohe": [11.03, 49.55],
  "Eynatten (Grenze)": [6.11, 50.69],
  "Fessenheim (Frankreich)": [7.54, 47.92],
  "Finsing": [11.82, 48.22],
  "Fockbek": [9.6, 54.31],
  "Folmhusen": [7.48, 53.17],
  "Forchheim (Pförring)": [11.68, 48.83],
  "Freiburg": [7.85, 48.0],
  "Ganderkesee": [8.55, 53.04],
  "Georgsmarienhütte": [8.04, 52.2],
  "Gernsheim": [8.49, 49.75],
  "Glöthe": [11.67, 51.91],
  "Greifenhagen (Polen)": [14.49, 53.25],
  "Grenzach": [7.68, 47.55],
  "Großkugel": [12.15, 51.42],
  "Haiming": [12.9, 48.22],
  "Hallendorf": [10.38, 52.15],
  "Hamborn": [6.78, 51.49],
  "Heek": [7.1, 52.12],
  "Heidelberg": [8.69, 49.41],
  "Heidenau (Nordheide)": [9.65, 53.31],
  "Heilbronn": [9.22, 49.14],
  "Heist": [9.66, 53.65],
  "Hennickendorf": [13.85, 52.51],
  "Hittistetten": [10.1, 48.33],
  "Huntorf": [8.39, 53.19],
  "Höningen": [6.69, 51.09],
  "Hüthum": [6.2, 51.85],
  "Irsching": [11.58, 48.76],
  "Ismaning": [11.68, 48.23],
  "Jemgum": [7.39, 53.27],
  "Kalle": [6.92, 52.58],
  "Kalscheuren": [6.9, 50.87],
  "Karlsruhe": [8.4, 49.01],
  "Ketzin": [12.84, 52.48],
  "Klein Offenseth": [9.69, 53.81],
  "Kolshorn": [9.95, 52.42],
  "Kulkwitz": [12.23, 51.28],
  "Kösching": [11.5, 48.81],
  "Kötz": [10.29, 48.41],
  "Lampertheim": [8.47, 49.6],
  "Legden": [7.1, 52.03],
  "Lehringen": [9.4, 52.88],
  "Leidingen (Grenze)": [6.6, 49.29],
  "Lengthal": [12.81, 48.18],
  "Leuna": [12.02, 51.32],
  "Leversen": [9.9, 53.41],
  "Lindau": [9.68, 47.55],
  "Lingen": [7.33, 52.52],
  "Lubmin": [13.62, 54.14],
  "Ludwigshafen": [8.45, 49.48],
  "Löchgau": [9.11, 49.0],
  "Lüptitz": [12.77, 51.39],
  "Mailing": [11.49, 48.77],
  "March": [7.78, 48.06],
  "Marl": [7.09, 51.66],
  "Merkenich": [6.96, 51.03],
  "Milzau": [11.9, 51.38],
  "Moosburg": [11.94, 48.47],
  "Möllen": [6.69, 51.58],
  "Mühlberg": [13.22, 51.43],
  "Münchsmünster": [11.68, 48.77],
  "Nempitz": [12.15, 51.29],
  "Neustadt an der Donau": [11.77, 48.81],
  "Niederhohndorf": [12.47, 50.75],
  "Nürnberg": [11.08, 49.45],
  "Nüttermoor": [7.44, 53.26],
  "Oberaußem": [6.68, 50.97],
  "Ochtrup": [7.19, 52.21],
  "Oude Statenzijl (Grenze)": [7.21, 53.2],
  "Peine": [10.24, 52.32],
  "Plattling": [12.88, 48.78],
  "Plaußig": [12.45, 51.39],
  "Praest": [6.34, 51.82],
  "Quarnstedt": [9.79, 53.95],
  "Radeland": [13.55, 52.06],
  "Ranzenbüttel": [8.5, 53.19],
  "Rastede": [8.2, 53.25],
  "Reckrod": [9.79, 50.77],
  "Reiningen": [8.32, 52.45],
  "Riesa": [13.29, 51.31],
  "Rimpar": [9.96, 49.86],
  "Rinkerode": [7.69, 51.84],
  "Rostock": [12.1, 54.14],
  "Rothenstadt": [12.14, 49.63],
  "Rückersdorf": [12.22, 50.82],
  "Salzgitter": [10.33, 52.15],
  "Sande": [8.01, 53.5],
  "Sandkrug": [8.26, 53.06],
  "Schkeuditz": [12.22, 51.4],
  "Schmidhausen": [11.83, 48.42],
  "Schnaitsee": [12.37, 48.07],
  "Schwedt": [14.28, 53.06],
  "Schönermark": [14.08, 53.11],
  "Seyweiler": [7.27, 49.16],
  "St. Hubert": [6.46, 51.38],
  "Stade": [9.47, 53.59],
  "Stadtroda": [11.73, 50.86],
  "Uentrop": [7.95, 51.69],
  "Vlieghuis (Grenze)": [6.86, 52.64],
  "Vogelsdorf": [13.74, 52.5],
  "Waidhaus": [12.5, 49.64],
  "Waldshut-Tiengen": [8.22, 47.62],
  "Wallach": [6.57, 51.6],
  "Wedringen": [11.47, 52.27],
  "Wefensleben": [11.16, 52.18],
  "Weiden (Köln)": [6.84, 50.94],
  "Weisweiler": [6.32, 50.83],
  "Wertingen": [10.68, 48.56],
  "Wesseling": [6.97, 50.83],
  "Westerstede": [7.93, 53.26],
  "Wettringen": [7.32, 52.21],
  "Wilhelmshaven": [8.1, 53.55],
  "Wolfsbehringen": [10.49, 51.01],
  "Wrangelsburg": [13.59, 54.02],
  "Xanten": [6.45, 51.66],
  "Zöllnitz": [11.64, 50.87],
};
/**
 * Hydrogen lines, one entry per route, drawn as straight lines between the places in `via`.
 * status: "operating"; "building" (under construction in `hydrogenStatus` or by a later report in `source`);
 * "planned": design planning, or an approval or regional planning procedure under way or in preparation, in
 * `hydrogenStatus`; "idea": a project idea or feasibility study there, only for lines with an end in Bavaria
 * or Baden-Württemberg, and the line to Plattling, which only `plattlingHeatPlan` names. `stage` gives the
 * wording of the source. Left out: ideas in the rest of Germany, branches under 10 km (except
 * Schmidhausen–Moosburg, the feeder for Plattling) and lines within Berlin and Hamburg.
 * km: sum of the sections in the lists of `hydrogenCoreGrid`; null where the plan has since cut the
 * sections differently or names no length. The operating routes add up to `HYDROGEN.operatingKm`.
 * ids: numbers of the sections in `hydrogenStatus`; date: finished or planned to be finished.
 */
export const HYDROGEN_LINES = [
  {
    name: "Lubmin–Bobbau", status: "operating", via: ["Lubmin", "Schönermark", "Radeland", "Bobbau"],
    km: 397, build: "umgestellte Erdgasleitung", operators: "GASCADE, Lubmin-Brandov Gastransport", date: "Dezember 2025",
    ids: "H2-013, H2-014, H2-016, H2-1105", source: "hydrogenGascade",
    note: "Größter Abschnitt des Kernnetzes, im Dezember 2025 mit Wasserstoff gefüllt.",
  },
  {
    name: "Lingen–Legden", status: "operating", via: ["Lingen", "Bad Bentheim", "Legden"],
    km: 88.7, build: "umgestellte Erdgasleitung", operators: "Nowega, OGE", date: "August 2026",
    ids: "H2-051 bis H2-054, H2-087, H2-1033", source: "hydrogenGetH2",
    note: "Hier fließt Wasserstoff von den Elektrolyseuren in Lingen Richtung Marl.",
  },
  {
    name: "Legden–Marl", status: "operating", via: ["Legden", "Marl"],
    km: null, build: "Leitung der Chemieindustrie", operators: "SYNEQT (Evonik)", date: "August 2026",
    ids: null, source: "hydrogenGetH2",
    note: "Letztes Stück des rund 120 km langen Wegs von Lingen zum Chemiepark Marl. Zählt nicht zu den Kilometern der Fernleitungsnetzbetreiber; Verlauf und Länge des Abschnitts sind in der Quelle nicht genannt.",
  },
  {
    name: "Emsbüren–Bad Bentheim", status: "operating", via: ["Emsbüren", "Bad Bentheim"],
    km: 14.5, build: "umgestellte Erdgasleitung", operators: "OGE", date: "keine eigene Meldung, geplant war Dezember 2025",
    ids: "H2-066", source: "hydrogenFnb",
    note: "Als in Betrieb eingezeichnet, weil die 537 km, die FNB Gas im Oktober 2026 nennt, nur mit diesem Abschnitt aufgehen.",
  },
  {
    name: "Heek–Epe", status: "operating", via: ["Heek", "Epe"],
    km: 11, build: "Neubau", operators: "OGE, Nowega", date: "Ende 2025",
    ids: "H2-1048", source: "hydrogenGetH2",
    note: "Führt zum Kavernenspeicher in Epe, der Mitte 2027 in Betrieb gehen soll.",
  },
  {
    name: "Bad Lauchstädt–Leuna", status: "operating", via: ["Bad Lauchstädt", "Milzau", "Leuna"],
    km: 25.3, build: "umgestellte Erdgasleitung", operators: "ONTRAS", date: "2025",
    ids: "H2-107, H2-109, H2-111, H2-1101", source: "hydrogenStatus",
    note: "Verbindet den Elektrolyseur in Bad Lauchstädt mit der Raffinerie in Leuna; die Lieferung an sie ist ab 2027 geplant.",
  },
  {
    name: "Nüttermoor–Hamburg", status: "building", via: ["Nüttermoor", "Folmhusen", "Achim", "Heidenau (Nordheide)", "Leversen"],
    km: 200.4, build: "umgestellte Erdgasleitung", operators: "Gasunie Deutschland", date: "Dezember 2027",
    ids: "H2-031, H2-032, H2-038, H2-043, H2-044", source: "hydrogenStatus",
    note: "Teil des Projekts Hyperlink. Mehr als 170 km sind laut FNB Gas schon umgestellt. Im Hamburger Hafen baut Hamburger Energienetze ein eigenes Netz, das bei Leversen angeschlossen werden soll.",
  },
  {
    name: "Ganderkesee–Bremen", status: "building", via: ["Ganderkesee", "Bremen"],
    km: 23.3, build: "umgestellte Erdgasleitung", operators: "Gasunie Deutschland", date: "Dezember 2027",
    ids: "H2-033", source: "hydrogenStatus", note: null,
  },
  {
    name: "Emden–Leer", status: "building", via: ["Emden", "Nüttermoor"],
    km: 24, build: "Neubau", operators: "EWE Netz", date: "Herbst 2027",
    ids: "H2-1015", source: "hydrogenEmdenLine",
    note: "Schließt den Elektrolyseur in Emden an. Baubeginn im Juli 2026.",
  },
  {
    name: "Vlieghuis–Ochtrup", status: "building", via: ["Vlieghuis (Grenze)", "Kalle", "Ochtrup"],
    km: 59, build: "umgestellte Erdgasleitung", operators: "Thyssengas H2", date: "Dezember 2027",
    ids: "H2-129, H2-130", source: "hydrogenStatus",
    note: "Anschluss an das Netz der Niederlande.",
  },
  {
    name: "Legden–Duisburg", status: "building", via: ["Legden", "Dorsten", "Hamborn"],
    km: 86.6, build: "Umstellung und Neubau", operators: "OGE, Nowega, Thyssengas H2", date: "Dezember 2027",
    ids: "H2-088, H2-1050", source: "hydrogenStatus", note: null,
  },
  {
    name: "Wefensleben–Glöthe", status: "building", via: ["Wefensleben", "Wedringen", "Glöthe"],
    km: 68.1, build: "umgestellte Erdgasleitung", operators: "ONTRAS", date: "Dezember 2029",
    ids: "H2-101, H2-103", source: "hydrogenStatus", note: null,
  },
  {
    name: "Plaußig–Lüptitz", status: "building", via: ["Plaußig", "Lüptitz"],
    km: 24.2, build: "umgestellte Erdgasleitung", operators: "ONTRAS", date: "Juni 2028",
    ids: "H2-097", source: "hydrogenStatus", note: null,
  },
  {
    name: "Haiming–Burgkirchen", status: "building", via: ["Haiming", "Burgkirchen"],
    km: 12.6, build: "umgestellte Erdgasleitung", operators: "bayernets", date: "Dezember 2026",
    ids: "H2-003, H2-004", source: "hydrogenStatus",
    note: "Versorgt das bayerische Chemiedreieck.",
  },
  {
    name: "MosaHYc: Leidingen–Dillingen", status: "building", via: ["Leidingen (Grenze)", "Dillingen"],
    km: null, build: null, operators: null, date: "2027",
    ids: "H2-3096", source: "hydrogenMonitor",
    note: "Deutscher Teil einer Leitung aus Frankreich nach Dillingen. Erster Spatenstich im August 2026. Der Netzentwicklungsplan nennt noch Oktober 2029.",
  },
  {
    name: "Oude Statenzijl–Folmhusen", status: "planned", via: ["Oude Statenzijl (Grenze)", "Folmhusen"],
    km: 23.6, build: "umgestellte Erdgasleitung", operators: "Gasunie Deutschland", date: "Dezember 2027",
    ids: "H2-030", source: "hydrogenStatus",
    note: "Anschluss an das Netz der Niederlande.",
  },
  {
    name: "Wilhelmshaven–Jemgum", status: "planned", via: ["Wilhelmshaven", "Sande", "Jemgum"],
    km: 106.2, build: "Umstellung und Neubau", operators: "OGE, GASCADE, GTG Nord", date: "Dezember 2027",
    ids: "H2-1035, H2-1036, H2-027", source: "hydrogenStatus", note: null,
  },
  {
    name: "Bunde–Wettringen", status: "planned", via: ["Bunde", "Wettringen"],
    km: 121.2, build: "Neubau", operators: "OGE", date: "Dezember 2027",
    ids: "H2-1037", source: "hydrogenStatus",
    note: "Verbindet die Nordseeküste mit dem Ruhrgebiet.",
  },
  {
    name: "Huntorf–Sandkrug", status: "planned", via: ["Huntorf", "Elsfleth", "Ranzenbüttel", "Sandkrug"],
    km: 36.4, build: "Umstellung und Neubau", operators: "GTG Nord", date: "Dezember 2027",
    ids: "H2-025, H2-1016", source: "hydrogenStatus",
    note: "Schließt den Speicherstandort Huntorf an. Das kurze Stück Elsfleth–Ranzenbüttel ist im Bau.",
  },
  {
    name: "Huntorf–Westerstede", status: "planned", via: ["Huntorf", "Rastede", "Westerstede"],
    km: 39, build: "Umstellung und Neubau", operators: "GTG Nord", date: "Dezember 2029",
    ids: "H2-029, H2-1019", source: "hydrogenStatus", note: null,
  },
  {
    name: "Heidenau–Ellund", status: "planned", via: ["Heidenau (Nordheide)", "Heist", "Klein Offenseth", "Quarnstedt", "Fockbek", "Ellund"],
    km: 190, build: "Umstellung und Neubau", operators: "Gasunie Deutschland", date: "Dezember 2029",
    ids: "H2-039 bis H2-042, H2-048, H2-049, H2-1021", source: "hydrogenStatus",
    note: "Führt zur dänischen Grenze.",
  },
  {
    name: "Klein Offenseth–Brunsbüttel", status: "planned", via: ["Klein Offenseth", "Brunsbüttel"],
    km: null, build: null, operators: null, date: "Juni 2029",
    ids: "H2-3071", source: "hydrogenStatus", note: null,
  },
  {
    name: "Harsefeld–Stade", status: "planned", via: ["Heidenau (Nordheide)", "Stade"],
    km: null, build: "umgestellte Erdgasleitung", operators: "Gasunie Deutschland", date: "Dezember 2028",
    ids: "H2-141, H2-142", source: "hydrogenStatus", note: null,
  },
  {
    name: "Achim–Salzgitter", status: "planned", via: ["Achim", "Lehringen", "Kolshorn", "Peine", "Hallendorf"],
    km: null, build: "Umstellung und Neubau", operators: "Gasunie Deutschland, Nowega", date: "Oktober 2029",
    ids: "H2-1027, H2-061, H2-046, H2-1023", source: "hydrogenStatus",
    note: "Anschluss des Stahlwerks in Salzgitter.",
  },
  {
    name: "Salzgitter–Wefensleben", status: "planned", via: ["Salzgitter", "Wefensleben"],
    km: 67, build: "Neubau", operators: "ONTRAS", date: "Dezember 2029",
    ids: "H2-1063", source: "hydrogenStatus", note: null,
  },
  {
    name: "Glöthe–Bad Lauchstädt", status: "planned", via: ["Glöthe", "Bernburg", "Cörmigk", "Bad Lauchstädt"],
    km: 62.1, build: "Umstellung und Neubau", operators: "ONTRAS", date: "Dezember 2029",
    ids: "H2-104 bis H2-106, H2-1064, H2-1065", source: "hydrogenStatus", note: null,
  },
  {
    name: "Ketzin–Großkugel", status: "planned", via: ["Ketzin", "Buchholz", "Apollensdorf", "Bobbau", "Großkugel"],
    km: 163.6, build: "umgestellte Erdgasleitung", operators: "ONTRAS", date: "Juni 2028",
    ids: "H2-092 bis H2-095", source: "hydrogenStatus", note: null,
  },
  {
    name: "Milzau–Plaußig", status: "planned", via: ["Milzau", "Großkugel", "Schkeuditz", "Plaußig"],
    km: 42.8, build: "Umstellung und Neubau", operators: "ONTRAS", date: "Dezember 2027",
    ids: "H2-096, H2-097, H2-108, H2-1066", source: "hydrogenStatus", note: null,
  },
  {
    name: "Lüptitz–Riesa", status: "planned", via: ["Lüptitz", "Cavertitz", "Mühlberg", "Riesa"],
    km: null, build: null, operators: "ONTRAS, SachsenNetze", date: "März 2029",
    ids: "H2-098, H2-112, H2-3067, H2-3115", source: "hydrogenStatus", note: null,
  },
  {
    name: "Reiningen–Georgsmarienhütte", status: "planned", via: ["Reiningen", "Georgsmarienhütte"],
    km: 40, build: "umgestellte Erdgasleitung", operators: "Nowega", date: "Dezember 2032",
    ids: "H2-059", source: "hydrogenStatus", note: null,
  },
  {
    name: "Leuna–Kulkwitz", status: "planned", via: ["Leuna", "Nempitz", "Kulkwitz"],
    km: 19.7, build: "Umstellung und Neubau", operators: "ONTRAS", date: "Juni 2028",
    ids: "H2-111, H2-1067", source: "hydrogenStatus", note: null,
  },
  {
    name: "Leuna–Böhlen", status: "planned", via: ["Leuna", "Böhlen"],
    km: 35.6, build: "umgestellte Erdgasleitung", operators: "ONTRAS", date: "Juni 2028",
    ids: "H2-110", source: "hydrogenStatus", note: null,
  },
  {
    name: "Hennickendorf–Blumberg", status: "planned", via: ["Hennickendorf", "Vogelsdorf", "Blumberg"],
    km: 31.1, build: "umgestellte Erdgasleitung", operators: "ONTRAS", date: "Dezember 2029",
    ids: "H2-099, H2-100", source: "hydrogenStatus",
    note: "Östlich von Berlin.",
  },
  {
    name: "Rostock–Wrangelsburg", status: "planned", via: ["Rostock", "Wrangelsburg"],
    km: 105, build: "Neubau", operators: "GASCADE", date: "Dezember 2028",
    ids: "H2-1008", source: "hydrogenStatus", note: null,
  },
  {
    name: "Schönermark–Greifenhagen", status: "planned", via: ["Schönermark", "Schwedt", "Greifenhagen (Polen)"],
    km: 49, build: "Neubau", operators: "GASCADE", date: "März 2029",
    ids: "H2-1074, H2-1075", source: "hydrogenStatus",
    note: "Anschluss der Raffinerie Schwedt und Polens.",
  },
  {
    name: "Bobbau–Rückersdorf", status: "planned", via: ["Bobbau", "Rückersdorf"],
    km: 120, build: "Neubau", operators: "GASCADE", date: "Dezember 2029",
    ids: "H2-1107", source: "hydrogenStatus", note: null,
  },
  {
    name: "Rückersdorf–Reckrod", status: "planned", via: ["Rückersdorf", "Stadtroda", "Dürrengleina", "Wolfsbehringen", "Reckrod"],
    km: 215.2, build: "umgestellte Erdgasleitung", operators: "GASCADE", date: "Dezember 2028",
    ids: "H2-017 bis H2-020, H2-022", source: "hydrogenStatus", note: null,
  },
  {
    name: "Reckrod–Ludwigshafen", status: "planned", via: ["Reckrod", "Lampertheim", "Ludwigshafen"],
    km: 212, build: "Umstellung und Neubau", operators: "GASCADE", date: "Dezember 2029",
    ids: "H2-021, H2-1013", source: "hydrogenStatus", note: null,
  },
  {
    name: "Zöllnitz–Bad Lauchstädt", status: "planned", via: ["Zöllnitz", "Bad Lauchstädt"],
    km: 73.9, build: "umgestellte Erdgasleitung", operators: "Ferngas", date: "Dezember 2027",
    ids: "H2-012", source: "hydrogenStatus", note: null,
  },
  {
    name: "Emsbüren–Dorsten", status: "planned", via: ["Emsbüren", "Dorsten"],
    km: 87, build: "Neubau", operators: "Thyssengas H2, OGE", date: "Juni 2030",
    ids: "H2-1099", source: "hydrogenStatus", note: null,
  },
  {
    name: "Dorsten–Marl", status: "planned", via: ["Dorsten", "Marl"],
    km: 9, build: "Neubau", operators: "OGE, Nowega", date: "Dezember 2027",
    ids: "H2-1049", source: "hydrogenStatus", note: null,
  },
  {
    name: "Amelsbüren–Uentrop", status: "planned", via: ["Amelsbüren", "Rinkerode", "Uentrop"],
    km: 40.2, build: "Umstellung und Neubau", operators: "Thyssengas H2", date: "Dezember 2030",
    ids: "H2-124, H2-1095", source: "hydrogenStatus", note: null,
  },
  {
    name: "Elten–St. Hubert", status: "planned", via: ["Elten", "St. Hubert"],
    km: 68.1, build: "umgestellte Erdgasleitung", operators: "Thyssengas H2, OGE", date: "Dezember 2030",
    ids: "H2-120", source: "hydrogenStatus", note: null,
  },
  {
    name: "Hüthum–Praest", status: "planned", via: ["Hüthum", "Praest"],
    km: 13.3, build: "umgestellte Erdgasleitung", operators: "Thyssengas H2", date: "Dezember 2030",
    ids: "H2-140", source: "hydrogenStatus", note: null,
  },
  {
    name: "Höningen–Oberaußem", status: "planned", via: ["Höningen", "Oberaußem"],
    km: null, build: "umgestellte Erdgasleitung", operators: "Thyssengas H2", date: "Juni 2030",
    ids: "H2-132", source: "hydrogenStatus", note: null,
  },
  {
    name: "Xanten–Averbruch", status: "planned", via: ["Xanten", "Wallach", "Möllen", "Averbruch"],
    km: 31.7, build: "Umstellung und Neubau", operators: "Thyssengas H2", date: "Dezember 2028",
    ids: "H2-126, H2-131, H2-1088", source: "hydrogenStatus", note: null,
  },
  {
    name: "Oberaußem–Wesseling", status: "planned", via: ["Oberaußem", "Weiden (Köln)", "Kalscheuren", "Wesseling"],
    km: 33.4, build: "Umstellung und Neubau", operators: "Thyssengas H2", date: "Juni 2030",
    ids: "H2-127, H2-128, H2-1089 bis H2-1091", source: "hydrogenStatus", note: null,
  },
  {
    name: "Dormagen–Merkenich", status: "planned", via: ["Dormagen", "Merkenich"],
    km: 18.3, build: "Neubau", operators: "Thyssengas H2", date: "August 2030",
    ids: "H2-1093", source: "hydrogenStatus", note: null,
  },
  {
    name: "Eynatten–Weisweiler", status: "planned", via: ["Eynatten (Grenze)", "Weisweiler"],
    km: 26.5, build: "Neubau", operators: "OGE", date: "Dezember 2029",
    ids: "H2-1041", source: "hydrogenStatus",
    note: "Anschluss an Belgien.",
  },
  {
    name: "Seyweiler–Dillingen", status: "planned", via: ["Seyweiler", "Dillingen"],
    km: null, build: null, operators: null, date: "Dezember 2032",
    ids: "H2-3102", source: "hydrogenStatus", note: null,
  },
  {
    name: "Fessenheim–March", status: "planned", via: ["Fessenheim (Frankreich)", "Bad Krozingen", "Freiburg", "March"],
    km: 37.5, build: "Umstellung und Neubau", operators: null, date: "Dezember 2030",
    ids: "H2-117, H2-119, H2-1084", source: "hydrogenStatus",
    note: "Anschluss an Frankreich.",
  },
  {
    name: "Waldshut-Tiengen–Grenzach", status: "planned", via: ["Waldshut-Tiengen", "Grenzach"],
    km: null, build: null, operators: null, date: "Dezember 2030",
    ids: "H2-3099", source: "hydrogenStatus", note: null,
  },
  {
    name: "Moosburg–Dingolfing–Plattling", status: "idea", via: ["Moosburg", "Dingolfing", "Plattling"],
    km: null, build: "umgestellte Erdgasleitung", operators: "Energienetze Bayern", date: "bis 2035",
    ids: null, source: "plattlingHeatPlan", stage: "Planung des Verteilnetzbetreibers",
    note: "Gehört nicht zum genehmigten Kernnetz und steht nicht im Netzentwicklungsplan, sondern im Wärmeplan der Stadt Plattling (S. 49). Voraussetzung ist, dass das Kernnetz vorher Moosburg erreicht.",
  },
  {
    name: "Schmidhausen–Moosburg", status: "idea", via: ["Schmidhausen", "Moosburg"],
    km: 9.3, build: "umgestellte Erdgasleitung", operators: "bayernets", date: "Dezember 2030",
    ids: "H2-006", source: "hydrogenStatus", stage: "Projektidee",
    note: "Zubringer für die geplante Leitung nach Dingolfing und Plattling.",
  },
  {
    name: "Finsing–Münchsmünster", status: "idea", via: ["Finsing", "Schmidhausen", "Münchsmünster"],
    km: 65.3, build: "umgestellte Erdgasleitung", operators: "bayernets", date: "Dezember 2030",
    ids: "H2-005", source: "hydrogenStatus", stage: "Projektidee", note: null,
  },
  {
    name: "Finsing–Lengthal", status: "idea", via: ["Finsing", "Schnaitsee", "Lengthal"],
    km: 89.2, build: "umgestellte Erdgasleitung", operators: "bayernets", date: "Dezember 2032",
    ids: "H2-007, H2-008", source: "hydrogenStatus", stage: "Projektidee", note: null,
  },
  {
    name: "Finsing–Ismaning", status: "idea", via: ["Finsing", "Ismaning"],
    km: null, build: null, operators: "bayernets", date: "Dezember 2032",
    ids: "H2-3088", source: "hydrogenStatus", stage: "Projektidee", note: null,
  },
  {
    name: "Ismaning–Münchsmünster", status: "idea", via: ["Ismaning", "Münchsmünster"],
    km: null, build: null, operators: "bayernets", date: "Dezember 2033",
    ids: "H2-3089", source: "hydrogenStatus", stage: "Projektidee", note: null,
  },
  {
    name: "Forchheim–Neustadt an der Donau", status: "idea", via: ["Forchheim (Pförring)", "Münchsmünster", "Neustadt an der Donau"],
    km: 12.8, build: "umgestellte Erdgasleitung", operators: "bayernets", date: "Dezember 2028",
    ids: "H2-001, H2-002", source: "hydrogenStatus", stage: "Grundlagenermittlung oder Machbarkeitsprüfung", note: null,
  },
  {
    name: "Forchheim–Kösching", status: "idea", via: ["Forchheim (Pförring)", "Irsching", "Kösching"],
    km: 22.1, build: "Umstellung und Neubau", operators: "bayernets, OGE", date: "Dezember 2028",
    ids: "H2-009, H2-1004", source: "hydrogenStatus", stage: "Grundlagenermittlung oder Machbarkeitsprüfung", note: null,
  },
  {
    name: "Kösching–Kötz", status: "idea", via: ["Kösching", "Mailing", "Kötz"],
    km: 110.3, build: "umgestellte Erdgasleitung", operators: "bayernets", date: "Dezember 2030",
    ids: "H2-010, H2-011", source: "hydrogenStatus", stage: "Projektidee", note: null,
  },
  {
    name: "Kötz–Hittistetten", status: "idea", via: ["Kötz", "Hittistetten"],
    km: 17.3, build: "Neubau", operators: null, date: "Dezember 2034",
    ids: "H2-1003", source: "hydrogenStatus", stage: "Projektidee", note: null,
  },
  {
    name: "Hittistetten–Lindau", status: "idea", via: ["Hittistetten", "Lindau"],
    km: 120, build: "umgestellte Erdgasleitung", operators: null, date: "Dezember 2035",
    ids: "H2-118", source: "hydrogenStatus", stage: "Projektidee", note: null,
  },
  {
    name: "Wertingen–Bissingen", status: "idea", via: ["Wertingen", "Bissingen"],
    km: 30.2, build: "Neubau", operators: null, date: "Dezember 2035",
    ids: "H2-1002", source: "hydrogenStatus", stage: "Projektidee", note: null,
  },
  {
    name: "Bissingen–Altbach", status: "idea", via: ["Bissingen", "Altbach"],
    km: 100, build: "Neubau", operators: null, date: "Dezember 2033",
    ids: "H2-1083", source: "hydrogenStatus", stage: "Projektidee", note: null,
  },
  {
    name: "Lampertheim–Altbach", status: "idea", via: ["Lampertheim", "Heidelberg", "Heilbronn", "Löchgau", "Altbach"],
    km: 158, build: "Umstellung und Neubau", operators: "terranets bw", date: "Dezember 2030",
    ids: "H2-114 bis H2-116, H2-1082", source: "hydrogenStatus", stage: "Projektidee", note: null,
  },
  {
    name: "Ludwigshafen–Karlsruhe", status: "idea", via: ["Ludwigshafen", "Karlsruhe"],
    km: 59, build: "Neubau", operators: "GASCADE", date: "Dezember 2030",
    ids: "H2-1014", source: "hydrogenStatus", stage: "Grundlagenermittlung oder Machbarkeitsprüfung", note: null,
  },
  {
    name: "Gernsheim–Rothenstadt", status: "idea", via: ["Gernsheim", "Rimpar", "Rothenstadt"],
    km: 293.1, build: "umgestellte Erdgasleitung", operators: null, date: "Dezember 2034",
    ids: "H2-084, H2-085", source: "hydrogenStatus", stage: "Projektidee", note: null,
  },
  {
    name: "Rothenstadt–Waidhaus", status: "idea", via: ["Rothenstadt", "Waidhaus"],
    km: 28.5, build: "umgestellte Erdgasleitung", operators: "OGE, NaTran Deutschland", date: "Dezember 2032",
    ids: "H2-086", source: "hydrogenStatus", stage: "Projektidee",
    note: "Bis zur Grenze nach Tschechien.",
  },
  {
    name: "Rothenstadt–Forchheim", status: "idea", via: ["Rothenstadt", "Forchheim (Pförring)"],
    km: 102, build: "Neubau", operators: "NaTran Deutschland", date: "Dezember 2032",
    ids: "H2-1047", source: "hydrogenStatus", stage: "Grundlagenermittlung oder Machbarkeitsprüfung", note: null,
  },
  {
    name: "Waidhaus–Rückersdorf", status: "idea", via: ["Waidhaus", "Arzberg", "Niederhohndorf", "Rückersdorf"],
    km: 203.5, build: "Neubau", operators: null, date: "Dezember 2035",
    ids: "H2-1005 bis H2-1007", source: "hydrogenStatus", stage: "Grundlagenermittlung oder Machbarkeitsprüfung", note: null,
  },
  {
    name: "Erlangen–Nürnberg", status: "idea", via: ["Erlangen-Tennenlohe", "Nürnberg"],
    km: null, build: null, operators: "N-ERGIE Netz", date: "Dezember 2034",
    ids: "H2-3025", source: "hydrogenStatus", stage: "Grundlagenermittlung oder Machbarkeitsprüfung", note: null,
  },
];
/**
 * A selection: electrolysers from 20 MW on, found in reports, that produce hydrogen (some still in commissioning) or are under construction.
 * at: longitude and latitude of the site, rounded; mw: the part that `producing` speaks of.
 */
export const ELECTROLYSERS = [
  { name: "Lingen (RWE)", at: [7.31, 52.48], mw: 200, producing: true, date: "liefert seit August 2026, noch in der Inbetriebnahme", note: "Zwei Anlagen mit je 100 MW. Eine dritte mit 100 MW soll 2027 folgen.", source: "electrolysisLingen" },
  { name: "Ludwigshafen (BASF)", at: [8.43, 49.5], mw: 54, producing: true, date: "in Betrieb seit März 2025", note: "Laut Wasserstoffmonitor die größte Anlage im regulären Betrieb.", source: "electrolysis2025" },
  { name: "Bad Lauchstädt (Uniper, VNG)", at: [11.87, 51.39], mw: 30, producing: true, date: "erster Wasserstoff im November 2026, noch im Testbetrieb", note: "Soll ab 2027 die Raffinerie in Leuna beliefern.", source: "electrolysisLauchstaedt" },
  { name: "Oberhausen (Air Liquide)", at: [6.84, 51.53], mw: 20, producing: true, date: "in Betrieb, seit April 2025 für erneuerbaren Wasserstoff zertifiziert", note: null, source: "electrolysis2025" },
  { name: "Emden (EWE)", at: [7.2, 53.36], mw: 320, producing: false, date: "geplant Ende 2027", note: null, source: "electrolysis2025" },
  { name: "Lingen (bp)", at: [7.3, 52.56], mw: 100, producing: false, date: "geplant im zweiten Halbjahr 2027", note: "Vor allem für die eigene Raffinerie.", source: "electrolysisLingen" },
  { name: "Hamburg-Moorburg", at: [9.95, 53.49], mw: 100, producing: false, date: "geplant im zweiten Halbjahr 2027", note: null, source: "electrolysisHamburg" },
  { name: "Salzgitter (Salzgitter AG)", at: [10.41, 52.16], mw: 100, producing: false, date: "die Stahlproduktion mit Wasserstoff soll 2027 anlaufen", note: "Für das Stahlwerk am selben Ort.", source: "electrolysisSalzgitter" },
  { name: "Wesseling (Shell)", at: [6.98, 50.83], mw: 100, producing: false, date: "geplant 2027", note: "Am selben Ort arbeitet seit 2021 eine Anlage mit 10 MW.", source: "electrolysisWesseling" },
];

/** Figure 43 of `monitoring`: investments of the transmission system operators in million €. */
export const TRANSMISSION_INVESTMENT = [
  [2014, 1525], [2015, 2060], [2016, 2072], [2017, 2707], [2018, 2954], [2019, 2727],
  [2020, 3862], [2021, 4673], [2022, 5513], [2023, 8675], [2024, 16510], [2025, 22179],
];

// ---------- Heute: Regionen ----------

/**
 * solar, wind (onshore), offshore: gross MW in operation, `renewables`, end of November 2026.
 * fossil: lignite, hard coal and natural gas, net GW, `plants`, without plants closed for good.
 * hydro, biomass, pumpedStorage: net MW, sheet "Auswertung Regional" of `plants`, like fossil.
 * distribution (TWh) and transmission (GWh): withdrawals of final customers 2024, `monitoring`.
 */
export const STATES = [
  { name: "Baden-Württemberg", solar: 16761.5, wind: 2341.0, offshore: 0, fossil: 7.24, hydro: 846.5, biomass: 953.5, pumpedStorage: 1877.3, distribution: 52.09, transmission: 1072 },
  { name: "Bayern", solar: 35554.4, wind: 2941.4, offshore: 0, fossil: 6.59, hydro: 2757.7, biomass: 1919, pumpedStorage: 551.3, distribution: 63.02, transmission: 88 },
  { name: "Berlin", solar: 605.1, wind: 16.6, offshore: 0, fossil: 1.85, hydro: 0, biomass: 50, pumpedStorage: 0, distribution: 12.31, transmission: 1 },
  { name: "Brandenburg", solar: 10475.3, wind: 9675.6, offshore: 0, fossil: 4.68, hydro: 4.7, biomass: 501.2, pumpedStorage: 0, distribution: 11.59, transmission: 1365 },
  { name: "Bremen", solar: 229.7, wind: 187.9, offshore: 0, fossil: 0.6, hydro: 9.7, biomass: 11.6, pumpedStorage: 0, distribution: 4.47, transmission: 1 },
  { name: "Hamburg", solar: 322.1, wind: 121.7, offshore: 0, fossil: 0.44, hydro: 0.1, biomass: 49.6, pumpedStorage: 0, distribution: 9.91, transmission: 0 },
  { name: "Hessen", solar: 6232.5, wind: 3137.2, offshore: 0, fossil: 3.27, hydro: 88.1, biomass: 278.2, pumpedStorage: 625, distribution: 40.45, transmission: 1820 },
  { name: "Mecklenburg-Vorpommern", solar: 5585.0, wind: 4500.9, offshore: 305.5, fossil: 0.89, hydro: 2.5, biomass: 434.6, pumpedStorage: 0, distribution: 6.06, transmission: 11 },
  { name: "Niedersachsen", solar: 12164.6, wind: 14583.3, offshore: 224.1, fossil: 5.81, hydro: 72.7, biomass: 1869.6, pumpedStorage: 200, distribution: 35.58, transmission: 3697 },
  { name: "Nordrhein-Westfalen", solar: 16450.4, wind: 10325.2, offshore: 0, fossil: 20.4, hydro: 184.5, biomass: 1096, pumpedStorage: 300, distribution: 86.94, transmission: 12296 },
  { name: "Rheinland-Pfalz", solar: 6831.8, wind: 4491.7, offshore: 0, fossil: 2.28, hydro: 236.6, biomass: 180.7, pumpedStorage: 0, distribution: 17.97, transmission: 2571 },
  { name: "Saarland", solar: 1374.4, wind: 601.9, offshore: 0, fossil: 2.09, hydro: 17.6, biomass: 13.4, pumpedStorage: 0, distribution: 5.07, transmission: 654 },
  { name: "Sachsen", solar: 6052.3, wind: 1567.6, offshore: 0, fossil: 5.53, hydro: 91.9, biomass: 315.5, pumpedStorage: 1045.2, distribution: 19.81, transmission: 1403 },
  { name: "Sachsen-Anhalt", solar: 6476.0, wind: 5757.7, offshore: 0, fossil: 2.15, hydro: 33.2, biomass: 469.9, pumpedStorage: 79.8, distribution: 13.48, transmission: 0 },
  { name: "Schleswig-Holstein", solar: 5553.2, wind: 10221.6, offshore: 0, fossil: 0.91, hydro: 4.9, biomass: 599.4, pumpedStorage: 119.1, distribution: 11.22, transmission: 462 },
  { name: "Thüringen", solar: 3623.4, wind: 2022.5, offshore: 0, fossil: 0.6, hydro: 97.9, biomass: 271.2, pumpedStorage: 1449.4, distribution: 10.05, transmission: 3296 },
];
/** Offshore wind farms outside the coastal waters of the states, gross MW, `renewables`. */
export const OFFSHORE_ZONE_MW = 11234.2;
export const CAPACITY_TOTALS_MW = { solar: 134292.0, wind: 72493.8, offshore: 11763.7 };
export const FOSSIL_TOTAL_GW = 65.34;
/** Totals of "Auswertung Regional" in `plants` (MW), and the part of them abroad that feeds the German grid. */
export const PLANT_TOTALS_MW = { hydro: 5298.5, biomass: 9013.6, pumpedStorage: 9880.1 };
export const PLANTS_ABROAD_MW = { hydro: 652 + 197.7, biomass: 0, pumpedStorage: 1294 + 2339 };

// ---------- Ausblick ----------

export const SCENARIOS = [
  { id: "A", name: "Szenario A", summary: "Weniger Elektrifizierung, mehr importierter Wasserstoff und CO₂-Abscheidung in der Industrie." },
  { id: "B", name: "Szenario B", summary: "Direkte Elektrifizierung, Ausbau der Erneuerbaren genau entlang der gesetzlichen Pfade." },
  { id: "C", name: "Szenario C", summary: "Sehr starke Elektrifizierung und viel Wasserstoff aus heimischer Elektrolyse." },
];
/**
 * Figure 3 of `gridPlan`: how the grid operators place the scenarios against each other, from level 1
 * ("niedrig", the inner ring) to 4 ("hoch"). A drawing without values; the levels are read from its
 * rings. Left out: "Netzdienlichkeit" and "Interkonnektivität" (B lies between two rings). The plan sets
 * neither import quotas nor a hydrogen demand (section 2.4.6), so there are no TWh for them.
 */
export const SCENARIO_LEVELS = 4;
export const SCENARIO_TRAITS = [
  { id: "power", name: "Stromverbrauch", levels: { A: 1, B: 3, C: 4 } },
  { id: "renewables", name: "Erneuerbare Energien", levels: { A: 1, B: 3, C: 4 } },
  { id: "hydrogenDemand", name: "Wasserstoffbedarf", levels: { A: 3, B: 2, C: 1 } },
  { id: "hydrogenImports", name: "Wasserstoffimporte", levels: { A: 3, B: 2, C: 1 } },
  { id: "flexibility", name: "Flexibilität und Speicher", levels: { A: 2, B: 3, C: 4 } },
  { id: "largeConsumers", name: "Neue Großverbraucher", levels: { A: 1, B: 2, C: 3 } },
];
export const SCENARIO_COLUMNS = ["2024", "A 2037", "B 2037", "C 2037", "A 2045", "B 2045", "C 2045"];
/** Figure 6 of `gridPlan`: TWh, partly results of the market simulation. One value per column. */
export const DEMAND_TWH = {
  households: [133.0, 137.0, 142.4, 146.4, 154.4, 165.2, 166.7],
  services: [123.5, 188.8, 210.5, 232.3, 188.3, 211.5, 234.6],
  industry: [188.1, 259.0, 309.0, 309.1, 267.0, 325.0, 354.5],
  transport: [17.0, 115.9, 144.8, 154.7, 146.0, 181.7, 183.0],
  districtHeat: [0, 27.2, 33.8, 32.5, 35.6, 31.1, 30.8],
  electrolysis: [0, 52.4, 114.4, 123.8, 115.7, 201.2, 241.0],
  conversion: [9.4, 0, 0, 0, 0, 0, 0],
  loadShift: [0, -0.1, -0.1, -0.1, -2.3, -2.9, -3.2],
  net: [471.0, 780.1, 954.7, 998.7, 904.7, 1112.8, 1207.4],
  gross: [522.5, 865.9, 1041.3, 1086.6, 989.5, 1198.4, 1294.3],
};
/** `demand2030`: corridor for 2030 in TWh. */
// ---------- Ausblick: was 100 kWh leisten ----------

/** Energy that each chart starts from. */
export const EFFICIENCY_BASE_KWH = 100;
/**
 * A typical compact car. Consumption: rounded assumptions; the electric car includes charging
 * losses, as in the ADAC test (`adacEv`: 13.4 to 29.7 kWh/100 km). kWh per litre: heating value
 * from `heatingValues` (petrol 42,281, diesel 42,648 kJ/kg) times a typical density (0.745 and
 * 0.832 kg/l).
 */
export const CARS = [
  { name: "Elektroauto", carrier: "Strom", kwhPer100Km: 18 },
  { name: "Benziner", carrier: "Benzin", litresPer100Km: 6.5, kwhPerLitre: (42281 * 0.745) / 3600 },
  { name: "Diesel", carrier: "Diesel", litresPer100Km: 5.5, kwhPerLitre: (42648 * 0.832) / 3600 },
];
/**
 * Useful heat from 100 kWh of final energy. Heat pumps: annual performance factor (JAZ); the field
 * test `heatPumpField` measured 3.4 for air and 4.3 for ground source heat pumps in existing houses.
 * Boilers: rounded assumptions for the annual efficiency of a condensing boiler.
 */
export const HEATERS = [
  { name: "Wärmepumpe im Neubau", carrier: "Strom", factor: 4, note: "Jahresarbeitszahl 4" },
  { name: "Wärmepumpe im Altbau", carrier: "Strom", factor: 3, note: "Jahresarbeitszahl 3" },
  { name: "Stromdirektheizung", carrier: "Strom", factor: 1, note: "Heizstab, Nachtspeicher" },
  { name: "Gasheizung", carrier: "Erdgas", factor: 0.9, note: "Brennwertkessel, etwa 90%" },
  { name: "Ölheizung", carrier: "Heizöl", factor: 0.85, note: "Brennwertkessel, etwa 85%" },
];
/** Power for 800 lumen, as bright as an old 60 W bulb (`lightbulbs`). */
export const LAMPS_800_LM = [
  { name: "LED", watts: 7 },
  { name: "Energiesparlampe", watts: 13 },
  { name: "Halogenlampe", watts: 43 },
  { name: "Glühlampe", watts: 60 },
];

/** `efficiencyAct`: final energy target for 2030 in TWh, and the aim for 2045 as a cut against 2008. */
export const FINAL_ENERGY_TARGET_2030_TWH = 1867;
export const FINAL_ENERGY_AIM_2045_PERCENT = 45;
export const DEMAND_2030_TWH = [600, 700];

/** Table 1 of `framework`. Wind A 2037 is the lower of two approved values (126.6 and 140.5). */
export const BUILDING_BLOCKS = [
  { id: "solar", name: "Photovoltaik", unit: "GW", values: [99.8, 270.0, 345.4, 379.9, 315.0, 400.0, 440.0] },
  { id: "windOnshore", name: "Wind an Land", unit: "GW", values: [63.5, 126.6, 158.2, 158.2, 143.5, 160.0, 176.0] },
  { id: "windOffshore", name: "Wind auf See", unit: "GW", values: [9.2, 50.0, 56.0, 56.0, 60.0, 70.0, 70.0] },
  { id: "smallBatteries", name: "Kleinbatteriespeicher", unit: "GW", values: [9.9, 46.7, 59.5, 65.3, 59.7, 73.7, 80.9] },
  { id: "largeBatteries", name: "Großbatteriespeicher", unit: "GW", values: [1.7, 41.1, 67.6, 94.1, 41.1, 67.6, 94.1] },
  { id: "thermal", name: "Regelbare Kraftwerke (2045: Wasserstoff und Sonstige)", unit: "GW", values: [75.8, 48.2, 64.2, 64.2, 62.5, 83.5, 83.5] },
  { id: "electrolysis", name: "Elektrolyse für Wasserstoff", unit: "GW", values: [0.2, 20.0, 42.0, 42.0, 31.6, 58.5, 70.0] },
  { id: "heatPumps", name: "Wärmepumpen in Gebäuden", unit: "Mio.", values: [2.0, 7.7, 8.7, 9.5, 11.3, 13.3, 14.0] },
  { id: "electricVehicles", name: "Elektrofahrzeuge", unit: "Mio.", values: [2.4, 27.8, 33.6, 37.8, 36.8, 44.5, 44.9] },
];
/**
 * `aurora`, step 2 of the final scenario: batteries in 2045 in GW in Aurora's reference scenario and in its
 * cheaper one, and what the difference saves from 2025 to 2045 in billion €, together with step 3 (more
 * gas and hydrogen plants).
 */
export const AURORA_BATTERIES = { reference: 141, proposed: 70, savingBn: 84 };

/** Legal targets in GW (`renewablesAct`, `offshoreAct`) and net additions in the last twelve months in MW. */
export const EXPANSION = [
  {
    id: "solar", name: "Photovoltaik", currentMw: 134292.0,
    targets: [[2030, 215], [2035, 309], [2040, 400]],
    additionsMw: [1506.3, 1301.8, 939.6, 1652.1, 1348.7, 1392.5, 1447.7, 1961.9, 1741.0, 1396.0, 1752.8, 1412.5],
  },
  {
    id: "windOnshore", name: "Wind an Land", currentMw: 72493.8,
    targets: [[2030, 115], [2035, 157], [2040, 160]],
    additionsMw: [767.0, 187.4, 243.5, 445.0, 282.1, 337.5, 414.7, 370.1, 434.1, 447.1, 479.6, 754.7],
  },
  {
    id: "windOffshore", name: "Wind auf See", currentMw: 11763.7,
    targets: [[2030, 30], [2035, 40], [2045, 70]],
    additionsMw: [503.4, 170.8, 114.3, 182.4, 203.2, 211.3, 195.0, 131.6, 356.6, 285.0, 60.0, 120.0],
  },
];
/** From the end of November 2026, the date of `renewables`, to the end of 2030. */
export const MONTHS_TO_2030 = 49;

/**
 * Expansion per state. added: net additions January to November 2026 in MW, table 3 of `renewables`
 * (solar without the 186 MW that the national table adds for late registrations); approved: wind
 * turbines approved in the same months and not yet running, in MW, table 10. plan2037: GW in scenario
 * B 2037, figure 14 of `gridPlan`: how the grid operators spread the path of the renewables act over
 * the states. It is a model result, not a target of the states.
 */
export const STATE_EXPANSION = {
  "Baden-Württemberg": { solar: { added: 2018.2, plan2037: 39.5 }, wind: { added: 262.0, plan2037: 10.3, approved: 659.0 } },
  "Bayern": { solar: { added: 3825.3, plan2037: 78.5 }, wind: { added: 180.1, plan2037: 12.8, approved: 1080.2 } },
  "Berlin": { solar: { added: 105.1, plan2037: 2.6 }, wind: { added: 0, plan2037: 0, approved: 0 } },
  "Brandenburg": { solar: { added: 1599.5, plan2037: 20.3 }, wind: { added: 132.9, plan2037: 20.3, approved: 2646.6 } },
  "Bremen": { solar: { added: 37.5, plan2037: 1.0 }, wind: { added: -11.4, plan2037: 0.2, approved: 0 } },
  "Hamburg": { solar: { added: 63.8, plan2037: 1.7 }, wind: { added: 0, plan2037: 0.1, approved: 0 } },
  "Hessen": { solar: { added: 752.3, plan2037: 16.7 }, wind: { added: 341.2, plan2037: 8.7, approved: 772.9 } },
  "Mecklenburg-Vorpommern": { solar: { added: 519.2, plan2037: 17.6 }, wind: { added: 564.7, plan2037: 10.7, approved: 1159.3 } },
  "Niedersachsen": { solar: { added: 1592.7, plan2037: 41.2 }, wind: { added: 642.8, plan2037: 26.2, approved: 4432.2 } },
  "Nordrhein-Westfalen": { solar: { added: 2043.5, plan2037: 43.0 }, wind: { added: 1237.4, plan2037: 18.5, approved: 3481.2 } },
  "Rheinland-Pfalz": { solar: { added: 847.6, plan2037: 17.5 }, wind: { added: 165.1, plan2037: 9.7, approved: 1072.9 } },
  "Saarland": { solar: { added: 188.5, plan2037: 3.3 }, wind: { added: 37.3, plan2037: 1.2, approved: 96.5 } },
  "Sachsen": { solar: { added: 582.0, plan2037: 17.9 }, wind: { added: 141.5, plan2037: 4.7, approved: 624.4 } },
  "Sachsen-Anhalt": { solar: { added: 653.2, plan2037: 17.0 }, wind: { added: -4.7, plan2037: 11.5, approved: 749.4 } },
  "Schleswig-Holstein": { solar: { added: 932.8, plan2037: 17.5 }, wind: { added: 589.5, plan2037: 15.5, approved: 1098.1 } },
  "Thüringen": { solar: { added: 399.2, plan2037: 10.2 }, wind: { added: 117.4, plan2037: 7.5, approved: 264.2 } },
};
/** Totals that the sources print below the state values. */
export const STATE_EXPANSION_TOTALS = {
  solar: { added: 16160.5, plan2037: 345.4 },
  wind: { added: 4395.8, plan2037: 158.0, approved: 18136.9 },
};
export const MONTHS_OF_ADDITIONS = 11;

/** Onshore wind turbines in operation, `renewables`, table 4, end of November 2026. Includes very small ones. */
export const STATE_TURBINES = {
  "Baden-Württemberg": 962, "Bayern": 1396, "Berlin": 8, "Brandenburg": 4134, "Bremen": 86, "Hamburg": 67, "Hessen": 1269,
  "Mecklenburg-Vorpommern": 1953, "Niedersachsen": 6417, "Nordrhein-Westfalen": 4120, "Rheinland-Pfalz": 1825, "Saarland": 229,
  "Sachsen": 943, "Sachsen-Anhalt": 2657, "Schleswig-Holstein": 3679, "Thüringen": 903,
};
export const TURBINES_TOTAL = 30648;
/** Turbines approved from January to November 2026 and not yet running, `renewables`, table 10: how large new ones are. */
export const NEW_TURBINES = { count: 2767, mw: 18136.9 };

/**
 * `windPipeline`, pages of the states: onshore turbines in the permit procedure and approved but not yet
 * running, as [turbines, MW]. The source prints Niedersachsen and Nordrhein-Westfalen approved only in whole
 * 0.1 GW. It leaves out procedures without progress for more than five years, and has no state source
 * for Sachsen-Anhalt.
 */
export const WIND_PIPELINE = {
  "Baden-Württemberg": { inProcedure: [1299, 8577], approved: [305, 1946] },
  "Bayern": { inProcedure: [635, 4022], approved: [437, 2889] },
  "Berlin": { inProcedure: [0, 0], approved: [0, 0] },
  "Brandenburg": { inProcedure: [711, 4602], approved: [990, 6082] },
  "Bremen": { inProcedure: [0, 0], approved: [2, 14] },
  "Hamburg": { inProcedure: [0, 0], approved: [3, 12] },
  "Hessen": { inProcedure: [324, 2133], approved: [551, 3277] },
  "Mecklenburg-Vorpommern": { inProcedure: [517, 2282], approved: [715, 4255] },
  "Niedersachsen": { inProcedure: [1368, 8957], approved: [1726, 11000] },
  "Nordrhein-Westfalen": { inProcedure: [759, 4701], approved: [2264, 14000] },
  "Rheinland-Pfalz": { inProcedure: [617, 3987], approved: [540, 3333] },
  "Saarland": { inProcedure: [37, 255], approved: [49, 297] },
  "Sachsen": { inProcedure: [293, 1823], approved: [210, 1332] },
  "Sachsen-Anhalt": { inProcedure: [369, 2418], approved: [391, 2548] },
  "Schleswig-Holstein": { inProcedure: [475, 3046], approved: [555, 3166] },
  "Thüringen": { inProcedure: [472, 3031], approved: [301, 1846] },
};
/** National totals of `windPipeline` in GW and turbines, a little above the sum of its states; built: gross additions in 2026 until 22 December. */
export const WIND_PIPELINE_TOTALS = { inProcedureGw: 50.6, approvedGw: 56.1, gw: 106.6, turbines: 17111, builtGw: 5.8 };
/** `renewables`, table 9: approved and not yet running, the official figure to compare with. */
export const WIND_APPROVED_OFFICIAL = { turbines: 2364 + 3310 + 2767, mw: 13897.4 + 20853.5 + 18136.9 };

/**
 * `permitReport`, table 16: average months until a wind permit, from filing and from complete documents.
 * shortest and longest are states, from filing.
 */
export const PERMIT_MONTHS = {
  2024: { fromFiling: 21.4, fromComplete: 9.8 },
  2025: { fromFiling: 16.6, fromComplete: 7.7 },
  shortest: { name: "Bremen", fromFiling: 8.0 },
  longest: { name: "Mecklenburg-Vorpommern", fromFiling: 41.9 },
};
/** From the end of November 2026 to the end of 2037. */
export const MONTHS_TO_2037 = 133;

/**
 * Large batteries per state in GW: `now` from the regional sheet of `plants` (net, without plants shut
 * down for good), `plan2037` from scenario B in figure 14 of `gridPlan`. The plan counts projects
 * reported to the grid operators; it is neither a target nor a calculated need.
 */
export const STATE_BATTERIES = {
  "Baden-Württemberg": { now: 0.225207, plan2037: 3.9 },
  "Bayern": { now: 1.001077, plan2037: 5.9 },
  "Berlin": { now: 0.00525, plan2037: 0.3 },
  "Brandenburg": { now: 0.343252, plan2037: 7.2 },
  "Bremen": { now: 0.02019, plan2037: 0 },
  "Hamburg": { now: 0.01149, plan2037: 0.1 },
  "Hessen": { now: 0.13461, plan2037: 2.1 },
  "Mecklenburg-Vorpommern": { now: 0.11822, plan2037: 4.8 },
  "Niedersachsen": { now: 0.542016, plan2037: 11.0 },
  "Nordrhein-Westfalen": { now: 0.710126, plan2037: 14.4 },
  "Rheinland-Pfalz": { now: 0.13115, plan2037: 2.2 },
  "Saarland": { now: 0.06781, plan2037: 0.1 },
  "Sachsen": { now: 0.415916, plan2037: 4.9 },
  "Sachsen-Anhalt": { now: 0.538908, plan2037: 6.0 },
  "Schleswig-Holstein": { now: 0.330094, plan2037: 3.6 },
  "Thüringen": { now: 0.1689, plan2037: 1.0 },
};
/** Totals of the same sources; `endOf2025` counts the commissioning dates in `plants`. */
export const BATTERY_TOTALS = { now: 4.764216, plan2037: 67.6, endOf2025: 2.7892 };
/** From the date of `plants`, 05.11.2026, to the end of 2037. */
export const BATTERY_YEARS_TO_2037 = 11.15;
/**
 * `storageRegister`: usable capacity in GWh of the batteries in operation from 1 MWh on. Left out are 47
 * entries under 100 kW with 0.27 GWh, mostly home batteries with a wrong unit. Not to be mixed with the
 * GW of `BATTERY_TOTALS`, which have an earlier date and another threshold.
 */
export const BATTERY_CAPACITY = { now: 10.11, endOf2025: 4.14 };
/**
 * Batteries of LEAG in Lusatia: sizes from `storageRegister`; state and dates from `leagBoxberg` and
 * `leagConstruction`, for Oberlausitz and Boxberg 400 from `storageRegister`. The register also has two
 * projects without a reported contract (Jänschwalde 2000, Lippendorf 1000); they are left out.
 */
export const LEAG_BATTERIES = [
  { name: "BigBattery Oberlausitz", place: "Boxberg, Sachsen", gw: 0.1, gwh: 0.137, started: true, state: "kurz vor der Inbetriebnahme", date: "Ende 2026" },
  { name: "GridBattery Heinersbrück 100", place: "Heinersbrück, Brandenburg", gw: 0.1, gwh: 0.4, started: true, state: "im Bau", date: "2027" },
  { name: "GigaBattery Boxberg 400", place: "Boxberg, Sachsen", gw: 0.4, gwh: 1.6, started: true, state: "im Bau", date: "Ende 2027" },
  { name: "GigaBattery Jänschwalde 1000", place: "Jänschwalde, Brandenburg", gw: 1, gwh: 4, started: true, state: "im Bau", date: "2028" },
  { name: "GigaBattery Boxberg 1000", place: "Boxberg, Sachsen", gw: 1, gwh: 4, started: false, state: "geplant, Baubeginn August 2027", date: "Oktober 2028" },
];
/**
 * `batterySimulation`: the day-ahead market of 2025 with 20 GW more batteries that store two hours.
 * spread: mean gap in €/MWh between the dearest and the cheapest quarter of an hour of a day.
 */
export const BATTERY_SIMULATION = { gw: 20, hours: 2, spread: [130.39, 52.66], negativeHours: [575, 271] };

// ---------- Ausblick: Wärmepläne ----------

/**
 * Final energy for heat by carrier, today and in the target scenario of each plan. The carriers
 * follow Anlage 2 of the Wärmeplanungsgesetz, so another city is one more entry. `total` is what the
 * source prints for each year in TWh.
 * - all: figure 3 (shares in percent) and figure 2 (total), read from the vector drawing.
 * - berlin: table 34. - hamburg: figure 22, GWh. - munich: figure 1-2, GWh, read from the vector drawing.
 */
export const HEAT_PLANS = [
  {
    id: "all",
    basis: "umwelt",
    name: "Alle ausgewerteten Pläne",
    source: "heatPlansAll",
    unit: "percent",
    years: ["heute", "2030", "2035", "2040", "2045"],
    total: [171.0, 146.3, 132.6, 124.7, 121.2],
    carriers: {
      gas: [61.54, 41.37, 23.84, 7.29, 0.06],
      oil: [14.87, 8.73, 4.4, 1.02, 0.06],
      coal: [0.24, 0, 0, 0, 0],
      ambientHeat: [0.84, 9.75, 17.34, 24.45, 27.4],
      heatPumpPower: [0.42, 4.64, 8.37, 11.74, 13.07],
      directPower: [1.51, 1.32, 1.56, 1.93, 2.05],
      heatNetworks: [13.25, 21.68, 28.72, 33.9, 35.65],
      biomass: [3.85, 5.72, 7.17, 8.25, 8.97],
      solarThermal: [0.18, 0.66, 0.84, 1.14, 1.2],
      hydrogen: [0, 0.96, 2.47, 4.64, 5.78],
      other: [3.31, 5.12, 5.3, 5.66, 5.84],
    },
    scope: "377 Pläne für 938 Kommunen, ohne Berlin und Hamburg. Baden-Württemberg ist überrepräsentiert, Prozesswärme teils enthalten. Anteile aus dem Diagramm der Studie abgelesen.",
  },
  {
    id: "berlin",
    basis: "umwelt",
    name: "Berlin",
    source: "heatPlanBerlin",
    unit: "TWh",
    years: ["2025", "2030", "2035", "2040", "2045"],
    total: [33.8, 30.7, 29.7, 28.1, 26.8],
    carriers: {
      gas: [17.1, 12.1, 7.6, 3.2, 0],
      oil: [4.7, 3.4, 2.0, 0.8, 0],
      coal: [0.2, 0, 0, 0, 0],
      ambientHeat: [0.2, 2.6, 4.7, 6.2, 7.3],
      power: [1.3, 1.4, 2.6, 3.4, 4.2],
      heatNetworks: [10.0, 10.5, 11.1, 11.7, 11.9],
      newHeatNetworks: [0.1, 0.4, 1.2, 2.1, 2.6],
      biomass: [0.1, 0.2, 0.3, 0.5, 0.6],
      solarThermal: [0.1, 0.1, 0.2, 0.2, 0.2],
    },
    scope: "Zieljahr 2045, mit Prozesswärme.",
  },
  {
    id: "hamburg",
    basis: "umwelt",
    name: "Hamburg",
    source: "heatPlanHamburg",
    unit: "GWh",
    years: ["2025", "2030", "2035", "2040"],
    total: [16818, 16337, 15867, 15400],
    carriers: {
      fossil: [10253, 6616, 3427, 0],
      decentral: [179, 2455, 4433, 6556],
      heatNetworks: [6386, 7251, 7992, 8663],
      undecided: [0, 15, 15, 181],
    },
    scope: "Zieljahr 2040, nur Gebäudewärme. Der Plan nennt statt Wärmepumpen „dezentrale Lösungen“, das sind vor allem Wärmepumpen. „Andere“ sind Gebiete, über die noch nicht entschieden ist.",
  },
  {
    id: "munich",
    basis: "umwelt",
    name: "München",
    source: "heatPlanMunich",
    unit: "GWh",
    years: ["2025", "2030", "2035", "2040", "2045"],
    total: [10920, 10620, 9990, 9330, 8730],
    carriers: {
      gas: [5190, 4110, 2670, 1500, 0],
      oil: [930, 180, 30, 30, 0],
      ambientHeat: [270, 900, 1350, 1620, 1980],
      power: [180, 450, 660, 750, 870],
      heatNetworks: [4290, 4770, 5010, 5130, 5430],
      biomass: [60, 150, 210, 270, 390],
      climateNeutralGas: [0, 60, 60, 30, 60],
    },
    scope: "Zieljahr 2045, Fassung von 2024. Werte auf 30 GWh genau aus dem Diagramm des Plans abgelesen; 2025 ist dort ein Modellwert.",
  },
];

/** `heatPlanStatus`: municipalities and people in millions; large means more than 100,000 people. */
export const HEAT_PLAN_STATUS = { finished: 3986, municipalities: 10754, peopleFinished: 53.5, people: 83.6, large: 80, largeFinished: 79 };
/** Towns ("Städte") in Bavaria with the large cities among them, and those with a public heat plan; looked up one by one in December 2026. */
export const BAVARIA_HEAT_PLANS = { towns: 317, large: 8, public: 166 };
/** `heatPlansAll`, page 48: municipalities that assume more renovation than the historical 1% a year. */
export const RENOVATION_ABOVE_HISTORY = { municipalities: 628, all: 938 };
/** `heatPlanHamburg`, table 3 and page 53: per year, today and in the chosen scenario until 2040. */
export const HAMBURG_PACE = { heatPumpsNow: 1500, decentralNeeded: 13400, connectionsNow: 550, connectionsNeeded: 1200 };

/**
 * `fossilImports`, figure and text: net imports (imports minus exports) of crude oil, natural gas and
 * hard coal in billion €, nominal. 2025 is provisional; 2026 is the range of KfW's two scenarios.
 */
export const FOSSIL_IMPORTS_BN = { 2022: 143, 2025: 72, average2008To2025: 78, scenarios2026: [83, 96] };
/** `generationCost`, tables 2 and 3: lifetimes assumed for new plants in years. */
export const PLANT_LIFETIME_YEARS = { solar: 30, windOnshore: 25, battery: 15 };
/** `gridLifetimes`, III.1.1: overhead lines and cables of 110 to 380 kV, in years. */
export const LINE_LIFETIME_YEARS = [40, 50];

/** Supply security. Each value names its source key; shares in percent. */
export const SECURITY = {
  /** `oilStocks`: stocks of crude oil and products in days of average net imports. */
  oilStockDays: 90,
  /** `gasStorageBdew`: technical capacity of the 47 German gas storages in TWh. */
  gasStorageTwh: 247.5,
  gasStorages: 47,
  /** `gas2025`: gas consumption 2025 in TWh, and the shares of the import countries 2025. */
  gasConsumption2025Twh: 864,
  gasImportShares: { norway: 44, netherlands: 24, belgium: 21, lng: 10.3 },
  /** `gasStorageInes`: share of consumption the storages cover on cold winter days, at most. */
  gasColdDayStorageShare: 60,
  /** `gasScenarios`: fill level on 1 November 2026 against the target, and the largest monthly gap
   * in January to March 2027 in an extremely cold winter like 2010, in TWh. */
  gasFillNovember2026: 61,
  gasFillTarget: 70,
  gasColdWinterGapTwh: 6.6,
  /** `gasAlarm2022`: share of its capacity Nord Stream 1 delivered, and the storage level, June 2022. */
  nordStreamShare2022: 40,
  gasFillJune2022: 59,
  /** `outageBerlin`: households and commercial customers without power from 3 to 7 January 2026. */
  berlinHouseholds: 45400,
  berlinBusinesses: 2200,
  berlinDays: 4,
  /** `cyberPoland`: wind and solar farms hit on 29 December 2025, at least. */
  polandFarms: 30,
  /** `satelliteWind`: Enercon turbines without remote access after the KA-SAT outage, and their GW. */
  enerconTurbines: 5800,
  enerconGw: 11,
  /** `invertersChina`: share of PV inverters in Europe from Chinese makers, [low, high]. */
  chineseInverterShare: [70, 80],
  /** `frequencyRetrofit`: PV systems to retrofit 2012 to 2014, and their GW. */
  retrofitSystems: 315000,
  retrofitGw: 9,
  /** `iberia`: hours until the transmission grid was back in Spain and in Portugal. */
  iberiaHoursSpain: 16,
  iberiaHoursPortugal: 12,
  /** `solarFires`: fires caused by PV systems up to 2014, those that reached the building, and the
   * PV systems in operation then, in millions. */
  solarFires: 210,
  solarFiresBuilding: 80,
  solarSystemsMillion: 1.5,
  /** `batteryFailures`: failures worldwide in 2025, the fleet in GWh, and the drop of failures per
   * GWh since 2018 in percent. */
  batteryFailures2025: 24,
  batteryFleetGwh: 634,
  batteryFailureDrop: 98,
};

/** `generationCost`: new plants in 2024, real, cent per kWh, [low, high]. */
export const GENERATION_COST = [
  { name: "Photovoltaik, Freifläche", group: "renewable", range: [4.1, 6.9] },
  { name: "Wind an Land", group: "renewable", range: [4.3, 9.2] },
  { name: "Wind auf See", group: "renewable", range: [5.5, 10.3] },
  { name: "Photovoltaik, Hausdach", group: "renewable", range: [6.3, 14.4] },
  { name: "Photovoltaik mit Batterie", group: "renewable", range: [6.0, 22.5] },
  { name: "Gas- und Dampfkraftwerk", group: "dispatchable", range: [10.9, 18.1] },
  { name: "Feste Biomasse", group: "dispatchable", range: [11.5, 23.5] },
  { name: "Kernkraft, Neubau", group: "dispatchable", range: [13.6, 49.0] },
  { name: "Braunkohle, Neubau", group: "dispatchable", range: [15.1, 25.7] },
  { name: "Gasturbine", group: "dispatchable", range: [15.4, 32.6] },
  { name: "Steinkohle, Neubau", group: "dispatchable", range: [17.3, 29.3] },
  { name: "Biogas", group: "dispatchable", range: [20.2, 32.5] },
  { name: "Gasturbine, ab 2035 Wasserstoff", group: "dispatchable", range: [20.4, 35.6] },
];

/**
 * Scenario C 2045 as the grid operators calculate it, from `gridPlanResults`. TWh from figure 21: `flexible` is
 * electrolysis and heat pumps and boilers of district heating. `turbineFuel` (figure 41) is the hydrogen burnt for
 * `hydrogenPower`. `residualPeak` (figure 32) in GW: the largest demand minus wind and solar.
 */
export const GRID_PLAN_C_2045 = { hydrogenPower: 32.1, turbineFuel: 79.2, imports: 214.8, exports: 123.8, flexible: 241 + 30.8, residualPeak: 164.3, electrolysisEfficiency: 0.7 };

/** `dwdLull`: periods of 48 hours a year, on average, in which wind and solar in Germany stay below 10% of their capacity. */
export const DWD_LULLS_PER_YEAR = 2;
