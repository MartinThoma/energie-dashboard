# Design: Energie-Kompass

## Architektur

Folgt den PWA-Standards 1.0.0 ohne Abweichungen. Keine Bibliotheken, keine Build-Schritte.

- `src/data.js`: alle Zahlen, abgeschrieben aus den Quellen in `SOURCES` (Herausgeber, Titel, Datum,
  URL). Kommentare sagen, aus welcher Tabelle oder Abbildung ein Wert stammt. Eine Datenreihe hat
  einen Stand; Reihen verschiedener Stände werden nicht in einem Diagramm gemischt.
- `src/model.js`: rechnet ohne DOM (Umrechnung PJ → TWh, Gruppen, Anteile, Zubau-Tempo,
  Mindestwerte über alle Szenarien) und liefert in `getFacts()` jede Zahl, die der Text nennt.
- `src/charts.js`: kleine Diagrammbausteine aus HTML und SVG (gestapelte Balken, Säulen, Spannen,
  Ziele, Blasenkarte), jeweils mit Tooltip, Tastaturbedienung und Tabellenansicht.
- `src/main.js`: zeichnet die Abbildungen und verbindet Auswahlfelder, Teilen und Navigation.
  Die Seite hat keine ungespeicherte Arbeit; `isBusy()` ist immer false.
- `src/map-data.js` wird von `scripts/build-map.mjs` erzeugt (BKG VG5000, UTM 32N, 1 Einheit = 1 km),
  `src/grid-power.js` und `src/grid-gas.js` von `scripts/build-grid.mjs` (auf Deutschland
  zugeschnitten, Douglas-Peucker mit 0,8 km). `src/geo.js` projiziert Längen- und Breitengrade
  in dieselben Kilometer; die geplanten Gleichstromleitungen stehen so nur als Endpunkte in
  `data.js`. Die Netzdaten haben eigene Lizenzen (ODbL, CC BY 4.0), deshalb eigene Dateien.
- Der Text steht statisch in `index.html`, damit er ohne JavaScript lesbar bleibt (Diagramme,
  Tabellen und Quellenlinks brauchen JavaScript; ein `<noscript>`-Hinweis sagt das) und
  Suchmaschinen ihn finden. Zahlen darin stehen in `<data data-fact>`, und ein Test vergleicht sie mit
  `getFacts()`.

## Bekannte Grenze

Installations- und Versionsdialog kommen aus den generischen Dateien `src/install.js` und
`src/update.js` der Standards und sind englisch (deshalb `lang="en"` am Dialog und am Knopf). Eine
Übersetzung gehört in die Standards (eine Option für Texte), nicht in diese App.

## Gestaltung

- Tokens in `src/styles.css`: `--bg`, `--surface`, `--text`, `--muted`, `--line`, `--grid`,
  `--accent` (Petrol), jeweils hell und dunkel. Systemschrift, Zahlen in Tabellen mit Tabellenziffern.
- Seitenaufbau: große Überschrift, die die Aussage ist; darunter kurzer Text und die Abbildung auf
  einer weißen (dunkel: grauen) Fläche. „Heute“ und „Ausblick“ trennen eine dicke Linie.
- Überschriften sind Links auf sich selbst (`a.anchor`, statisch im HTML, auch ohne JavaScript). Das
  „#“ erscheint bei Hover und Fokus, auf Touch-Geräten immer, aber blass. Ein Klick kopiert den Link
  zusätzlich, weil eine installierte App keine Adressleiste hat. `tests/page.test.js` prüft, dass
  jede h2/h3 einen Link hat und alle Kennungen eindeutig sind.
- Umschalter (Jahr, Energieträger, Szenario) sind Radiobuttons im Stil eines Segment-Schalters; sie
  brechen auf schmalen Bildschirmen um. Szenarien werden einzeln gezeigt, auf einer gemeinsamen Skala.
  Vergleiche mit verschiedenen Einheiten (km, kWh Wärme, Stunden Licht) teilen sich eine Karte mit
  Umschalter statt nebeneinander zu stehen; der Titel bleibt, ein Satz darunter wechselt.
- Kleine Strich-Icons (`src/icons.js`, 24 × 24, Textfarbe bzw. Akzent) schmücken Umschalter und
  Balkenzeilen. Sie stehen immer neben einem Text und sind für Screenreader verborgen.
- Navigationsleiste klebt oben, markiert den gelesenen Abschnitt und scrollt auf dem Handy mit.
- Berührflächen mindestens 44 px; keine seitliche Scrollleiste ab 320 px Breite (der Browsertest
  prüft 320, 360 und 768 px).

## Farben in Diagrammen

- Eine Farbe gehört zu einer Sache und bleibt in allen Diagrammen gleich: Öl rot, Strom aqua, Gas
  orange, Kohle violett, Erneuerbare und Biomasse grün, Fernwärme und Kernenergie magenta, Wind blau,
  Photovoltaik gelb, Sonstiges grau. Wasserkraft ist aqua; sie steht nie in einem Diagramm mit Strom
  als Energieträger. In der Stromerzeugung liegen Wasser und Erdgas an der Achse, weil sie sich
  wenig ändern. Wasser berührt weder Kernenergie noch Biomasse: Aqua ist neben Magenta und neben
  Grün schlecht zu unterscheiden. Die Klassen heißen `c-<schlüssel>`.
- Bei den Wärmeplänen stehen Gruppen statt Energieträger: fossile Heizungen orange, Wärmepumpen und
  Stromheizungen blau, Wärmenetze magenta, Andere grün. Blau statt Aqua für Strom, weil Aqua neben
  Magenta schlecht zu unterscheiden ist. Die Balken zeigen Anteile, damit Pläne mit sehr
  verschiedenen Energiemengen dieselbe Skala haben; die Energiemenge steht rechts am Balken.
- Das Diagramm der Wärmepläne hat vier Knöpfe und daneben das Suchfeld „Stadt suchen“
  (`src/city-search.js`), ein Textfeld mit Liste nach dem Combobox-Muster der ARIA Authoring Practices.
  Ein Klick zeigt alle Städte, Tippen grenzt sie ein. Kein `datalist`: „Koeln“ oder „Koln“ soll Köln
  finden, und die Liste sagt bei jeder Stadt ohne Diagramm, woran es liegt. Knöpfe und Suchfeld zeigen
  immer dieselbe Stadt.
- Links und Stand der Pläne stehen in `src/heat-plan-links.js`, erzeugt aus
  `research/waermeplaene/staedte.json` und `ohne-plan.json`; `noChart` nennt dort den Grund, warum es kein
  Diagramm gibt. Die Reihen stehen in `src/heat-plan-series.js` (erzeugt): nur Jahre, in denen der Plan
  alle drei Anteile nennt, und nur ohne Überschneidung. Städte stehen in GWh, weil kleine in TWh bei null
  lägen. Unter dem Diagramm steht die Bilanz des Plans.
- Jede Farbfolge, die nebeneinander steht, ist mit dem Farbsehschwäche-Prüfer der dataviz-Regeln
  geprüft, hell gegen `#ffffff` und dunkel gegen `#17201f`. Wer eine Reihenfolge ändert, prüft neu.
- Dunkel hat eigene Stufen derselben Farben, keine automatische Umkehrung.
- Werte und Beschriftungen stehen in Textfarben, nie in der Serienfarbe; in Flächen steht
  fast schwarze Schrift (weiß auf Violett und Grün im hellen Modus).
- Zwischen Segmenten 2 px Abstand, Balken höchstens 24 px dick, Ecken am Datenende 4 px rund.

## Bewegung

Die Balken der Bausteine-Tabelle gleiten beim Szenariowechsel (250 ms), Knöpfe geben beim Drücken
kurz nach, Meldungen blenden ein. Eine gewählte Gleichstromleitung zeigt ihre Fließrichtung mit
einem Pfeil und vier Sekunden lang mit wandernden Strichen; danach steht sie still, damit keine
Bewegung länger als fünf Sekunden ohne Pausenknopf läuft (WCAG 2.2.2). Bei
`prefers-reduced-motion` ist alle Bewegung aus; der Pfeil bleibt.
- Details zu einer Leitung oder einem Speicher stehen in einem Feld unter der Karte, nicht im
  Tooltip, weil sie Links enthalten. Das Feld folgt Klick und Tastaturfokus und ist `aria-live`.
