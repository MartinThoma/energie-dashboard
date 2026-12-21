# Kommunale Wärmepläne der drei größten Städte

Die PDFs liegen nur lokal in diesem Ordner (`.gitignore`), hier stehen ihre Quellen. Stand der
Abrufe: 21.12.2026. Mit `sha256sum -c SHA256SUMS` lässt sich prüfen, ob eine neu geladene Datei
dieselbe Fassung ist.

## Berlin

- **Titel:** Berliner Wärmeplan 2026 – Auf dem Weg zu einer zukunftsfähigen Wärmeversorgung
- **Herausgeber:** Senatsverwaltung für Mobilität, Verkehr, Klimaschutz und Umwelt
- **Stand:** Datei vom 15.06.2026, Senatsbeschluss vom 16.06.2026
- **Datei:** `berlin-waermeplan-2026.pdf`, 149 Seiten
- **PDF:** https://www.berlin.de/sen/uvk/_assets/klimaschutz/waermewende/waermeplan/berliner-waermeplan-2026.pdf
- **Kurzfassung:** https://www.berlin.de/sen/uvk/_assets/klimaschutz/waermewende/waermeplan/berliner-waermeplan-2026-kernaussagen.pdf
- **Pressemitteilung:** https://www.berlin.de/rbmskzl/aktuelles/pressemitteilungen/2026/pressemitteilung.1682253.php
- **Fundstellen:** Tabelle 17 (Endenergie 2023 nach Energieträger), Tabelle 34 (Zielszenario 2025 bis
  2045), Tabelle 12 (CO₂), Tabelle 37 (CO₂-Faktoren)

## Hamburg

- **Titel:** Bericht zum Wärmeplan für Hamburg
- **Herausgeber:** Behörde für Umwelt, Klima, Energie und Agrarwirtschaft (BUKEA)
- **Stand:** Datei vom 03.06.2026, Senatsbeschluss vom 16.06.2026
- **Datei:** `hamburg-waermeplan-2026.pdf`, 107 Seiten
- **PDF:** https://www.hamburg.de/resource/blob/1177442/ab152a7d2cdaefc84d41abf2a8a8e6af/d-bericht-zum-waermeplan-final-data.pdf
- **Seite:** https://www.hamburg.de/politik-und-verwaltung/behoerden/bukea/themen/energie/kommunale-waermeplanung/waermeplan-fuer-hamburg-beschlossen-1177396
- **Fundstellen:** Abbildung 8 (Heizungen heute), Abbildungen 22 und 23 (Zielszenario 2025 bis 2040
  nach Energie und Gebäuden), Tabelle 3 (nötiger Ausbau pro Jahr), Seite 39 f. (Bewertung der Szenarien)

## München

- **Titel:** Wärmestrategie München
- **Herausgeber:** Forschungsstelle für Energiewirtschaft (FfE), Stadtwerke München, Landeshauptstadt München
- **Stand:** Datei vom 06.03.2024, Stadtratsbeschluss vom 15.05.2024
- **Datei:** `muenchen-waermeplan-2024.pdf`, 205 Seiten
- **PDF (Datenraum Wärmeplanung des Bundes):** https://datenraum-waermeplanung.de/public/v1/waermeplan/091620000000/8b92fd20-f54d-4e2b-86d5-2bff9537e50c
- **Fundstellen:** Abbildung 1-2 auf PDF-Seite 17 (Zielszenario 2021 bis 2045, Werte aus der
  Vektorgrafik auf 30 GWh genau abgelesen)
- **Vorsicht:** Der Text nennt einen Rückgang von 11.330 auf 8.740 GWh und dazu 24 %; aus den Zahlen
  ergeben sich 23 %. In der Grafik sind es 2021 rund 11.430 und 2025 rund 10.920 GWh.
- **Neuer, aber nicht hier:** der Ergebnisbericht nach § 23 Abs. 2 WPG (Stadtratsbeschluss April 2026),
  https://risi.muenchen.de/risi/sitzungsvorlage/detail/9624138. Die Seite lehnt automatische Abrufe
  ab. Die Übersicht der Stadt nennt dieselben Zielwerte: https://stadt.muenchen.de/infos/waermewende-muenchen.html

## Alle Pläne

- **Auswertung von 377 Plänen (938 Kommunen):** Öko-Institut und Fraunhofer ISE, KOMpare, 2. Ausgabe,
  24.08.2026, https://www.oeko.de/fileadmin/oekodoc/Komm-Waermeplanung-DE.pdf. Ohne Berlin und Hamburg.
  Eine Hochrechnung auf ganz Deutschland kündigen die Autoren für 2027 an.
- **Stand je Kommune, mit Link zu jedem Plan:** Datensatz der dena, 08.12.2026,
  https://api.kww-halle.de/fileadmin/user_upload/KWW-Datensatz_Status-quo-KWP_Dezember-2026.xlsx.
  Die Bedingungen verbieten Kopien des Datensatzes, deshalb liegt er nicht im Repository.
- **Ergebniswerte je Kommune:** Der Wärmewendeatlas der dena hat sie erst für 58 Kommunen; Teile und
  Summen passen nicht immer zusammen (z. B. Rostock). Vor einer Nutzung mit den Plänen abgleichen.

## Was aus jedem Plan zu entnehmen ist

Anlage 2 des Wärmeplanungsgesetzes schreibt die mit \* markierten Angaben vor
(https://www.gesetze-im-internet.de/wpg/anlage_2.html).

1. **Rahmen:** Gemeindeschlüssel, Einwohner, Basisjahr, Zieljahr, Beschlussdatum, witterungsbereinigt?,
   mit Prozesswärme?
2. **Endenergie für Wärme**\* je Energieträger und Sektor, heute und 2030, 2035, 2040, 2045; Treibhausgase\*
3. **Wärmenetze:** Energiemix\*, Anteil an der Endenergie\*, angeschlossene Gebäude\*, Länge in km
4. **Heizungen:** Zahl je Technik heute\* und im Zieljahr; Strom und Umweltwärme der Wärmepumpen
   getrennt, angenommene Jahresarbeitszahl
5. **Gasnetz:** Gebäude mit Anschluss\*, geplante Stilllegung
6. **Gebäude:** Sanierungsrate und Rückgang des Wärmebedarfs
7. **Tempo:** Zubau pro Jahr heute und im Zielszenario (Heizungen, Anschlüsse, Netz-km), Investitionen

Nicht in den Plänen: elektrische Spitzenlast an kalten Tagen und freie Leistung im Verteilnetz
(Netzausbaupläne der Verteilnetzbetreiber), Verlauf über das Jahr.

## Beim Vergleichen beachten

- **Zieljahr:** Hamburg 2040, Berlin und München 2045.
- **Umfang:** Berlin rechnet Prozesswärme mit (1,7 TWh im Jahr 2023), Hamburgs Zielszenario nur
  Gebäudewärme.
- **Technik:** Berlin und München weisen Strom und Umweltwärme aus, Hamburg nur „dezentral“.
