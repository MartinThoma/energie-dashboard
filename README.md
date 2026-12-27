# Energie-Kompass

Wie verbraucht Deutschland heute Energie, wie sehen die Stromnetze aus, und was braucht der Weg zu
sauberer und bezahlbarer Energie? Diese Seite zeigt es mit amtlichen Daten, jede Zahl mit Quelle.
Sie funktioniert nach dem ersten Besuch auch offline und lässt sich als App installieren.

![Energie-Kompass: Endenergie 2024 nach Energieträgern](docs/screenshot.png)

## Inhalt

**Heute**
- **Verbrauch**: Endenergie nach Sektor und Energieträger (1990, 2024, 2025) und nach Zweck
  (Wärme, Bewegung, Kälte …), AG Energiebilanzen. Dazu die Treibhausgase seit 1990 mit wichtigen
  Ereignissen (vom EEG bis zum Ende der Leuchtstoffröhren) und das Ziel für 2030, Umweltbundesamt.
- **Strommix**: Bruttostromerzeugung 2005 bis 2025, BDEW; Stand 2026 im Text. Dazu der
  Strompreis für Haushalte 2026 und woraus er besteht, BDEW.
- **Netze**: Stromkreislänge je Spannungsebene, Höchstlast, Ausfallzeit, Engpasskosten und
  Investitionen der Übertragungsnetzbetreiber, Monitoringbericht von Bundesnetzagentur und
  Bundeskartellamt.
- **Die großen Leitungen**: Karte des Höchstspannungsnetzes (220 und 380 kV) mit den
  Gleichstromleitungen im Bau und ihren Projektdaten, umschaltbar auf das Ferngasnetz mit den
  Gasspeichern und Links zum aktuellen Füllstand und auf Wasserstoffleitungen und Elektrolyseure.
- **Regionen**: Karten mit der Leistung von Wind, Photovoltaik, Wasserkraft, Biomasse,
  Pumpspeichern sowie Kohle und Gas je Bundesland neben der Stromentnahme je Bundesland.

**Ausblick**
- **Bedarf**: Endenergie gesamt und Ziele; was 100 kWh im Auto, in der Heizung und als Licht
  leisten; Stromverbrauch 2037 und 2045 im gewählten Szenario des
  Netzentwicklungsplans und was die drei Szenarien unterscheidet.
- **Bausteine**: Photovoltaik, Wind, Batterien, regelbare Kraftwerke, Elektrolyse, Wärmepumpen und
  Elektroautos heute, 2037 und 2045, je Szenario.
- **Dunkelflaute**: woher der Strom in jeder Stunde käme, mit den Anlagen aus Szenario C für 2045 und dem Wetter
  von 2025, Woche für Woche oder als Ablauf des Jahres (eigene, vereinfachte Rechnung).
- **Wärmepläne**: womit die Kommunen bis 2045 heizen wollen (377 ausgewertete Pläne, dazu gut 180
  einzelne Städte), ob das Tempo reicht und was das für das Stromnetz heißt. Ein Suchfeld im Diagramm
  führt zum Wärmeplan jeder Großstadt und jeder Stadt in Bayern. Dazu der heutige Wärmebedarf der fünf
  größten und zweier selbst gewählter Städte, insgesamt und je Einwohner, nach Haushalten, Gewerbe und Industrie.
- **Ausbau**: Leistung heute gegen die gesetzlichen Ziele, Zubau der letzten zwölf Monate gegen den
  nötigen Zubau bis 2030, dazu Wind, Photovoltaik und Großbatterien je Bundesland; wie viele Windräder stehen,
  geplant und nötig sind, warum Genehmigungen dauern und was sie beschleunigen soll; der am 10.12.2026 bestätigte Netzentwicklungsplan; wie viel je
  Netzebene gebaut wird.
- **Kosten**: Stromgestehungskosten neuer Anlagen und die großen Kostenposten bis 2045.
- **Der Weg**: was in allen Szenarien nötig ist, und welche Fragen noch offen sind.

Jede Überschrift ist ein Link auf ihren Abschnitt: Ein Klick setzt die Adresse und kopiert den
Link zum Teilen. In Diagrammen mit Umschalter führt er zur gezeigten Ansicht. Jedes Diagramm hat eine Tabellenansicht, lässt sich mit der Tastatur lesen (Tab, dann Pfeiltasten)
und nennt seine Quelle. Hell und dunkel, vom Handy bis zum großen Bildschirm.

## Daten aktualisieren

Alle Zahlen stehen in [src/data.js](src/data.js), jede mit ihrer Quelle in `SOURCES`. Die Texte in
[index.html](index.html) nennen berechnete Zahlen in `<data data-fact="…">`. `make test` prüft, dass
die Summen zu den veröffentlichten Gesamtwerten passen und dass jede Zahl im Text zu den Daten
passt. Nach einer Änderung also: Werte in `data.js` ändern, `make test`, und den Text dort
anpassen, wo der Test es verlangt.

Die Leitungen der Netzkarte erzeugt `node scripts/build-grid.mjs <lines.csv> <links.csv>
<PipeSegments.geojson> <Storages.geojson>` aus dem [Stromnetz von PyPSA-Eur auf Basis von
OpenStreetMap](https://zenodo.org/records/18619025) und [SciGRID_gas IGGIELGNC-1](https://zenodo.org/records/5509988).
Der Baufortschritt der Gleichstromleitungen (`PLANNED_DC_LINES` in `data.js`) kommt von den
Vorhabenseiten auf [netzausbau.de](https://www.netzausbau.de/Vorhaben/de.html); beim Aktualisieren
auch das Datum in `SOURCES` (`bbplg1` bis `bbplg5`) anpassen.

Die Rechnung zur Dunkelflaute erzeugt `node scripts/build-lull.mjs <Ordner>`. Das Skript lädt Erzeugung und Verbrauch von
[SMARD](https://www.smard.de/) und Temperaturen vom [Deutschen Wetterdienst](https://opendata.dwd.de/) in den Ordner (braucht `unzip`) und
vergleicht das Ergebnis mit dem Netzentwicklungsplan. [DESIGN.md](DESIGN.md) erklärt die Annahmen.

Die Umrisse der Bundesländer erzeugt `node scripts/build-map.mjs` aus den Verwaltungsgebieten
VG5000 des Bundesamts für Kartographie und Geodäsie (© BKG (2026) dl-de/by-2-0, Datenquellen:
https://sgx.geodatenzentrum.de/web_public/gdz/datenquellen/datenquellen_vg_nuts.pdf). Das ist nur nötig, wenn
sich Grenzen ändern.

## Entwicklung

Kein Build-Schritt: Die Dateien in diesem Ordner sind die App. Node.js 22 oder neuer braucht man nur
für die Entwicklungswerkzeuge.

| Befehl              | macht                                                                   |
|---------------------|-------------------------------------------------------------------------|
| `make run`          | startet die App unter http://localhost:8000/ und im lokalen Netz        |
| `make test`         | Unit-Tests: Daten, Summen, Zahlen im Text                               |
| `make install`      | installiert Playwright (einmal), für den Browsertest und die Icons      |
| `make test-browser` | End-to-End-Test in Chrome ohne Fenster; erneuert die Screenshots        |
| `make check`        | prüft die App gegen die PWA-Standards                                   |
| `make manifest`     | schreibt `asset-manifest.js` neu, nach jeder Dateiänderung              |
| `make icons`        | rendert `icons/*.svg` in die PNG-Icons                                  |

## Veröffentlichen

Den Ordner (ohne `node_modules/`) auf einen beliebigen statischen Webserver mit HTTPS kopieren oder
GitHub Pages für den Hauptzweig einschalten. Eine Serverkonfiguration ist nicht nötig.

## Lizenz

Code: MIT. Die Daten gehören ihren Herausgebern, siehe Quellen auf der Seite. Ausnahmen:

- Kartengrundlage: dl-de/by-2-0, © BKG (2026), Daten vereinfacht.
- [vendor/schibsted-grotesk/](vendor/schibsted-grotesk/): die Schrift Schibsted Grotesk,
  [SIL Open Font License 1.1](vendor/schibsted-grotesk/LICENSE).
- [src/grid-power.js](src/grid-power.js): © OpenStreetMap-Mitwirkende; die Datei ist eine abgeleitete
  Datenbank unter der [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/).
- [src/grid-gas.js](src/grid-gas.js): © DLR, SciGRID_gas, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/),
  verändert (auf Deutschland zugeschnitten, vereinfacht).
- [src/lull-data.js](src/lull-data.js): berechnet aus Daten von Bundesnetzagentur | SMARD.de und Deutschem Wetterdienst, beide
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), verändert.
- `HYDROGEN_PLACES` in [src/data.js](src/data.js): Koordinaten von [GeoNames](https://www.geonames.org/),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), gerundet.
