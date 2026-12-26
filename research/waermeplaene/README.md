# Kommunale Wärmepläne

Ausgewertet sind die Pläne aller 79 Städte mit mehr als 100.000 Einwohnern, die einen haben, und 154 Pläne
kleinerer Städte in Bayern; vier weitere sind nur verlinkt. Dortmund arbeitet noch daran. Abgerufen am
21. und 22.12.2026, meist aus dem Datenraum
Wärmeplanung des Bundes, sonst von den Seiten der Städte und ihrer Versorger.

| Datei | Inhalt | im Repository |
| --- | --- | --- |
| `STAEDTE.md` | das Wichtigste je Stadt zum Lesen, mit PDF-Seite und Link | ja, erzeugt |
| `staedte.json` | dieselben Angaben als Daten, hier wird geändert | ja |
| `ohne-plan.json` | Städte ohne auswertbaren Plan, mit Stand und Link | ja |
| `SHA256SUMS` | Prüfsummen aller 233 PDFs | ja |
| `*.pdf` | die Pläne der zehn größten Städte mit Plan | nein, nur lokal |
| `texte/*.txt.xz` | Volltext von 230 Plänen, lesen mit `xz -dc` | nein, nur lokal |

Nach einer Änderung an den JSON-Dateien: `node scripts/build-heat-plan-notes.mjs`. Das schreibt auch
`src/heat-plan-links.js` für die Städtesuche, `src/heat-plan-series.js` für den Heizungsmix und `src/heat-demand.js` für den
Vergleich des Wärmebedarfs. Ein neu geladenes PDF prüft
`sha256sum --ignore-missing -c SHA256SUMS`. Im Volltext trennt ein Seitenvorschub die PDF-Seiten.
Leipzig und Regensburg haben keine Textebene, bei Wemding ist sie unlesbar; ihre Werte sind von den
Seitenbildern abgelesen.

## Was in `staedte.json` steht

- `zeitreihe`: Energie für Wärme in GWh und die Anteile in Prozent von Gas/Öl/Kohle (`fossil`),
  Wärmenetzen und Wärmepumpen samt Stromheizungen. Bei 74 Großstädten; Kiel, Mönchengladbach,
  Oberhausen, Pforzheim und Rostock nennen keine vollständige für die ganze Stadt.
- `art`: nur wenn der Link kein gewöhnliches PDF des Plans ist (Entwurf, gemeinsamer Plan, Internetseite).
- `zieljahr`: Jahr, in dem das Zielszenario ohne Gas, Öl und Kohle auskommt.
- `hinweis` in `zeitreihe`: was die Zahlen einschränkt, etwa „ohne Industrie“. Die App zeigt ihn an.
- `geschaetzt` in `zeitreihe`: woher die Werte stammen, wenn die App sie als Schätzung kennzeichnen soll,
  etwa „aus Abbildung 50 des Plans abgelesen“. Gesetzt bei Plattling; ältere abgelesene Reihen haben die
  Kennzeichnung noch nicht.
- `einwohner`: Destatis, Städte nach Fläche und Bevölkerung, 31.12.2024.
- `sektoren`: Aufteilung der heutigen Energie auf Haushalte, Gewerbe (`ghd`), Industrie, öffentliche Gebäude und
  Andere, bei 150 Städten. `betriebe` heißt: Der Plan nennt Gewerbe und Industrie nur zusammen oder nur
  „Nichtwohngebäude“. Werte als `prozent` oder `gwh`, wie der Plan sie nennt; `bezug` ist die Endenergie oder der
  Wärmebedarf (`waerme`). `gesamtGWh` nur, wenn die Aufteilung zu einem anderen Gesamtwert gehört als
  `zeitreihe`. Gefunden mit einer Textsuche: Fehlt das Feld, kann die Aufteilung trotzdem in einem Diagramm stehen.
- `spitzenlast`: zusätzliche Last im Stromnetz durch Wärme, wo der Plan sie nennt.
- `fakten`: Tempo, Stromnetz, Wärmenetze, Gebäude, Kosten, Besonderheiten, je mit PDF-Seite.

Viele Zeitreihen gibt es nur als Diagramm. Abgelesene Anteile sind auf etwa 2 Prozentpunkte genau.

**Die Bilanz (`bilanz`) entscheidet, was vergleichbar ist.** Anteile zweier Städte nur vergleichen,
wenn sie gleich ist:

- `umwelt`: Endenergie, die Umweltwärme der Wärmepumpen zählt mit.
- `strom`: Endenergie, von den Wärmepumpen zählt nur der Strom. Ihr Anteil sieht dadurch klein aus,
  der Anteil der Wärmenetze groß.
- `waerme`: Wärmebedarf der Gebäude.

Dazu kommt: manche Pläne enthalten Prozesswärme der Industrie, andere nicht, Neuss und Siegen nur
Wohngebäude. „Fossil“ meint Heizungen; Gas in Fernwärmekraftwerken steckt im Anteil der Wärmenetze.

**Gegenprobe:** Für zwölf Städte hat auch der Wärmewendeatlas der dena Werte. Acht passen bis auf
kleinere Abweichungen (Ulm, Heilbronn und Ingolstadt beim Gesamtwert). Leipzig, Dresden, Chemnitz und
Lübeck weichen beim fossilen Anteil ab, weil der Atlas die Fernwärme nach Brennstoffen aufteilt oder
Endenergie statt Nutzwärme zählt.

## Was in den Großstädten auffällt

- **Ziel erreicht, auf dem Papier:** Fast alle Pläne enden bei null Gas und Öl: 44 Städte 2045, 32
  schon 2035 bis 2040. Freiburg plante 2021 noch mit 2050. In Wiesbaden stehen 2045 noch 17% Gas.
- **Wer spät dran ist:** Unter den Städten mit Ziel 2045 liegt der fossile Anteil 2040 im Mittel (Median)
  bei 24%. Mehr als 30% haben Krefeld (49%), Wiesbaden (40%), Leverkusen (36%), Herne (35%), Trier (34%),
  Neuss, Solingen und Wuppertal (je 31%). Sie müssen das meiste in den letzten fünf Jahren schaffen.
  Wegen der verschiedenen Bilanzen ist das ein Hinweis, keine Rangliste.
- **Das Tempo muss sich vervielfachen:** neue Anschlüsse ans Wärmenetz pro Jahr in Bonn von 20 auf
  1.000, in Bielefeld von 50 auf 350, in Duisburg von 150 auf 350; neue Fernwärmeleitungen in Aachen
  von 1,5 auf 4,5 km.
- **Stromnetz:** Zwölf Pläne nennen die zusätzliche Spitzenlast durch Wärme (Tabelle unten). Frankfurt
  rechnet mit der dreifachen Anschlusskapazität, Köln mit dem 2- bis 2,5-Fachen, Leipzig mit fast der
  vierfachen Spitzenlast und sieben neuen Umspannwerken; darin stecken auch Rechenzentren und Elektroautos.

| Stadt | zusätzliche Spitzenlast durch Wärme | je Einwohner |
| --- | ---: | ---: |
| Frankfurt am Main | 600 MW bis 2045 | 0,8 kW |
| Bremen | 239 bis 354 MW bis 2038 | 0,4 bis 0,6 kW |
| Essen | 270 bis 450 MW bis 2045 | 0,5 bis 0,8 kW |
| Dresden | 195 MW bis 2045 | 0,3 kW |
| Duisburg | 186 MW bis 2045 | 0,4 kW |
| Aachen | 230 MW bis 2045 | 0,9 kW |
| Krefeld | 300 bis 400 MW bis 2045 | 1,3 bis 1,7 kW |
| Mülheim an der Ruhr | 230 MW bis 2045 | 1,3 kW |
| Solingen | 183 MW bis 2045 | 1,1 kW |
| Herne | 78 bis 103 MW bis 2045 | 0,5 bis 0,7 kW |
| Moers | 18 MW bis 2040 | 0,2 kW |
| Gütersloh | 219 MW bis 2045 | 2,2 kW |

Die Werte je Einwohner sind selbst gerechnet. Sie unterscheiden sich um mehr als das Zehnfache, weil die
Pläne verschieden annehmen, wie viele Wärmepumpen gleichzeitig laufen, und Moers einen viel kleineren
Bedarf ansetzt. Für eine Hochrechnung auf Deutschland taugen sie deshalb nicht.

## Bayern

Von den 317 Städten haben 166 einen öffentlichen Plan, darunter alle acht Großstädte. Bei den kleineren
ist die Auswertung knapper als bei den Großstädten.

| Regierungsbezirk | Städte | mit öffentlichem Plan |
| --- | ---: | ---: |
| Oberfranken | 53 | 20 |
| Oberpfalz | 48 | 24 |
| Niederbayern | 30 | 23 |
| Unterfranken | 47 | 21 |
| Mittelfranken | 45 | 22 |
| Schwaben | 44 | 26 |
| Oberbayern | 50 | 30 |

Von den 158 kleineren Städten haben 140 eine Zeitreihe, in 17 davon fehlt der Anteil der Wärmenetze oder
der Wärmepumpen. Den Stand der 151 Städte ohne auswertbaren Plan zeigt `ohne-plan.json`; er folgt dem
Datensatz der dena vom 08.12.2026, ergänzt um eine eigene Suche.

- **Bei der dena „im Prozess“, der Plan ist aber schon öffentlich:** Eibelstadt, Gersthofen, Langenzenn,
  Leutershausen, Lindenberg, Roth, Schwandorf, Senden; Marktoberdorf steht dort mit unbekanntem Stand.
- **Laut dena fertig, aber kein Dokument gefunden:** 14 Städte, zum Beispiel Kulmbach, Germering und
  Rothenburg ob der Tauber. Bei Geisenfeld ist die PDF im Datenraum beschädigt.
- **Nur verlinkt:** Vilsbiburg, Roding und Wolframs-Eschenbach (die Seiten lehnen automatische Abrufe
  ab) und Zirndorf (interaktive Seite mit 145 MB).
- **Zwischenstände und Entwürfe:** Lohr am Main ist nur ein Zwischenergebnis, Berching nur eine
  Präsentation. Leutershausen, Lindenberg, Marktoberdorf und Roth sind Entwürfe.
- **Gemeinsamer Plan:** Bobingen, Königsbrunn und Schwabmünchen haben eine Bilanz für 17 Kommunen.
- **Wasserstoff als Hauptenergie im Zieljahr:** Burgau, Weißenhorn und Wasserburg am Inn (dort Industrie).
- **Nicht ganz ohne Gas und Öl im Zieljahr:** Hilpoltstein (28%), Selb (20%, laut Text Biomethan),
  Memmingen (7%, konventionelles Szenario), Landsberg am Lech (5%).

### Niederbayern im Einzelnen

- **Straubing:** Der Entwurf lag im November 2025 einem Ausschuss des Stadtrats vor.
- **Rottenburg an der Laaber:** Start im Oktober 2026, zusammen mit sieben Nachbarn.
- **Vilsbiburg** hat einen Abschlussbericht, die Seite lehnt aber automatische Abrufe ab. Die App verlinkt
  sie, Werte fehlen.
- **Entwürfe:** Kelheim und Plattling. Vor einer Nutzung prüfen, ob es eine beschlossene Fassung gibt.
- **Gemeinsame Pläne:** Grafenau (ILE Ilzer Land) und Hauzenberg (ILE Abteiland). Ihre Werte gelten für
  alle beteiligten Kommunen.
- **Industrie entscheidet:** Sie braucht in Dingolfing, Plattling und Kelheim mehr als 70% der Energie.
  Dingolfing und Plattling setzen dafür auf Wasserstoff (383 und 567 GWh im Jahr 2045), Kelheim lässt die
  Industrie im Zielszenario aus.
- **Widersprüche in den Plänen:** Deggendorf, Grafenau, Riedenburg und Waldkirchen nennen für dieselbe
  Größe verschiedene Werte; bei jeder Stadt steht, welche.
- **Diagramme:** Die Werte von Deggendorf und Riedenburg sind teils aus dem Diagramm abgelesen, die von
  Plattling ganz: Balkenhöhen der Vektorgrafik in Abbildung 50 (S. 75). Die Summen treffen die 715 und
  644 GWh im Text, die Werte für 2045 die Beschriftung in Abbildung 55 (S. 77) und Gas und Wasserstoff
  die Abbildung 58 (S. 79).
- **Plattling, Papierfabrik:** Sie schloss Ende 2023. In der Karte des Plans für 2022 (S. 32) hat ihr
  Gelände weniger als 1 GWh, die 715 GWh enthalten sie also offenbar nicht. Der Plan sagt dazu nichts.

# Quellen im Einzelnen

Titel und Fundstellen der drei Pläne, die das Diagramm der App zeigt.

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

Nicht vorgeschrieben: elektrische Spitzenlast an kalten Tagen (zwölf Großstädte nennen sie trotzdem),
freie Leistung im Verteilnetz (Netzausbaupläne der Verteilnetzbetreiber), Verlauf über das Jahr.

## Beim Vergleichen beachten

- **Zieljahr:** Hamburg 2040, Berlin und München 2045.
- **Umfang:** Berlin rechnet Prozesswärme mit (1,7 TWh im Jahr 2023), Hamburgs Zielszenario nur
  Gebäudewärme.
- **Technik:** Berlin und München weisen Strom und Umweltwärme aus, Hamburg nur „dezentral“.
