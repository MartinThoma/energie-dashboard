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
