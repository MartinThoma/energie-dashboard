# Design: Energie-Kompass

## Architektur

Folgt den PWA-Standards 1.0.0 ohne Abweichungen. Keine Bibliotheken, keine Build-Schritte.

- `src/data.js`: alle Zahlen, abgeschrieben aus den Quellen in `SOURCES` (Herausgeber, Titel, Datum,
  URL). Kommentare sagen, aus welcher Tabelle oder Abbildung ein Wert stammt. Eine Datenreihe hat
  einen Stand; Reihen verschiedener Stände werden nicht in einem Diagramm gemischt.
- `src/model.js`: rechnet ohne DOM (Umrechnung PJ → TWh, Gruppen, Anteile, Zubau-Tempo,
  Mindestwerte über alle Szenarien) und liefert in `getFacts()` jede Zahl, die der Text nennt.
- `src/charts.js`: kleine Diagrammbausteine aus HTML und SVG (gestapelte Balken, gestapelte Flächen,
  Säulen, Spannen, Ziele, Stufen, Blasenkarte), jeweils mit Tooltip, Tastaturbedienung und Tabellenansicht.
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
  `--accent` (Petrol) mit den Stufen `--accent-mid` und `--accent-soft`, `--band` (dunkles Petrol),
  jeweils hell und dunkel.
- Schrift: Schibsted Grotesk (OFL, für eine Zeitung gezeichnet), eine variable Datei in `vendor/`, für alles.
  Keine Tabellenziffern (`tabular-nums`): In dieser Schrift machen sie auch Komma und Punkt so breit wie
  eine Ziffer, „1.304,9“ zerfällt dann. „₂“ und „→“ fehlen in der Datei und kommen aus der Systemschrift.
- Seitenaufbau: große Überschrift, die die Aussage ist; darunter die Abbildung auf einer weißen
  (dunkel: grauen) Fläche. Ab 64rem Breite steht die Überschrift links neben ihrem Text (5 zu 7 Spalten).
  Kleine Abbildungen stehen neben dem Text, zu dem sie gehören (`.split`), das gibt der Seite Rhythmus.
- „Heute“ und „Ausblick“ sind Bänder in dunklem Petrol über die ganze Fensterbreite.
- Letzte Zeile einer Abbildung: links „Als Tabelle“, rechts die Quelle.
- Überschriften sind Links auf sich selbst (`a.anchor`, statisch im HTML, auch ohne JavaScript). Das
  „#“ erscheint bei Hover und Fokus, auf Touch-Geräten immer, aber blass. Ein Klick kopiert den Link
  zusätzlich, weil eine installierte App keine Adressleiste hat. `tests/page.test.js` prüft, dass
  jede h2/h3 einen Link hat und alle Kennungen eindeutig sind.
- Umschalter (Jahr, Energieträger, Szenario) sind Radiobuttons im Stil eines Segment-Schalters; sie
  brechen auf schmalen Bildschirmen um. Szenarien werden einzeln gezeigt, auf einer gemeinsamen Skala.
  Vergleiche mit verschiedenen Einheiten (km, kWh Wärme, Tage Licht) teilen sich eine Karte mit
  Umschalter statt nebeneinander zu stehen; der Titel bleibt, ein Satz darunter wechselt.
- Jeder Umschalter nennt je Knopf in `data-view` die Kennung seiner Ansicht. `startPicker` in `src/main.js` setzt
  damit den Link der Überschrift und die Adresse (`replaceState`, damit „Zurück“ nicht durch Ansichten
  führt). Ziel des Links ist ein leeres `<span class="view-target">` am Anfang der Abbildung, damit sie ganz zu
  sehen ist. Für Städte entsteht es erst beim Öffnen des Links (`placeViewTarget`).
- Kleine Strich-Icons (`src/icons.js`, 24 × 24, Textfarbe bzw. Akzent) schmücken Umschalter und
  Balkenzeilen. Sie stehen immer neben einem Text und sind für Screenreader verborgen.
- Navigationsleiste klebt oben, markiert den gelesenen Abschnitt und scrollt auf dem Handy mit.
- Berührflächen mindestens 44 px; keine seitliche Scrollleiste ab 320 px Breite (der Browsertest
  prüft 320, 360 und 768 px).

## Formen der Diagramme

- Die Form folgt der Frage. Entwicklung über Jahre: gestapelte Flächen (Strommix, beide Ansichten), mit
  einer Linie im Jahr unter dem Zeiger und den Namen am rechten Rand, wo das Band dick genug ist. Eine
  einzelne Reihe über Jahre: Säulen. Vergleich: Balken in Zeilen aus Name, Balken, Wert; der Wert steht am
  Ende des Balkens. Spannen: eine gemeinsame Achse, deren Linien durch alle Zeilen laufen.
- Merkmale der Szenarien: je Merkmal eine Linie von „niedrig“ bis „hoch“ mit den Buchstaben A, B und C, der
  gewählte ist gefüllt. Keine Zahlen und kein Netzdiagramm, weil die Quelle nur vier Stufen kennt und Flächen
  eine Menge vortäuschen würden.
- Im Balken der Einleitung hat Strom die größte Zahl, weil die Überschrift von ihm handelt. Alle Teile sind
  gleich hoch, damit die Flächen die Anteile zeigen.
- Planwerte sind gestrichelt umrandet und hell gefüllt (Investitionen 2025, Ziel der Emissionen 2030), nie wie ein
  Istwert. Jahre ohne Wert behalten ihren Platz (2026 bis 2029 bei den Emissionen), sonst sähe der Weg zum Ziel zu
  kurz und zu steil aus.
- Ereignisse in der Emissionskurve sind Nummern über den Säulen, mit einer Linie zu ihrem Jahr und einer Liste darunter.
  Namen passen auf dem Handy nicht ins Bild. Die Nummern sind dunkel statt farbig, weil sie keine Datenreihe sind. Zwei
  Nummern brauchen drei Säulen Abstand, sonst rückt eine nach oben.
- Welche Ereignisse: Regeln, die man aus dem Alltag oder den Nachrichten kennt, und die beiden Krisen, die in der Kurve als
  Einbruch zu sehen sind. Ohne die Krisen würde man die Einbrüche der nächsten Regel zuschreiben. Jedes braucht eine Quelle für
  das Datum. Der Hinweis „wann, nicht wie viel“ steht sichtbar über der Liste, und der Text ordnet das LED-Jahr 2023 ein, weil
  es auf den stärksten Rückgang fällt. Es heißt „praktisch nur noch LEDs“, weil Ausnahmen und Restbestände erlaubt sind.
- Der Strompreis steht in drei Balken einer Farbe statt in einem geteilten Balken: Der Vergleich der Teile ist
  die Aussage, und es braucht keine neue Farbreihenfolge.
- Teile einer Menge sind Stufen einer Farbe: gebaut und fehlend, bis 2033 und danach, genehmigt und im Verfahren.
- Geplante Windräder je Bundesland: nur Daten von Ohmnify, denn der Bestand kommt aus einer anderen Quelle mit anderem
  Stichtag. Er steht in der Tabelle und im Tooltip des Diagramms zum Zubau. Die Länder ergeben 196 Anlagen weniger als
  die Summe der Quelle; das steht unter dem Diagramm und ein Test prüft genau diese Lücke.
- Die Blasenkarten haben eine Größenlegende. Beide Karten beginnen auf derselben Höhe (Subgrid).

- Dunkelflaute: eine Woche mit 7 × 24 Stunden als gestapelte Flächen, darüber die Verbrauchslinie. Keine
  Durchschnittstage, weil der Durchschnitt die Flaute versteckt. Die Skala ist in jeder Woche gleich, sonst
  täuscht das Abspielen. Die 52 Säulen über dem Regler stehen genau über den Positionen des Griffs. Beim Abspielen
  bleiben Adresse und Screenreader-Meldung stehen, bis der Leser anhält; es endet auch, wenn die Abbildung aus dem Bild ist.
- Dunkelflauten sind grau hinter den Flächen, mit einem dunklen Strich am oberen Rand und dem Namen, wo er Platz hat; in der
  Übersicht als Striche unter den Säulen, auf die Stunde genau. Grau, weil es keine Energiequelle ist. Alle Stunden jedes
  48-Stunden-Fensters unter der Grenze zählen dazu, auch eine sonnige Mittagsstunde.

## Rechnung zur Dunkelflaute

`scripts/build-lull.mjs` rechnet und schreibt `src/lull-data.js`; `src/lull.js` liest die Datei und leitet
Wasserstoff, Import und Überschuss aus der Bilanz jeder Stunde ab. Gespeichert sind nur fünf Reihen in Schritten von 0,1 GW.

- Wind: Auslastung je Stunde 2025 (SMARD) × Leistung in Szenario C, so skaliert, dass ein mittleres Jahr (2021 bis
  2025) die Volllaststunden des Netzentwicklungsplans (NEP) ergibt. 2025 bleibt damit ein schwaches Windjahr.
- Photovoltaik: Verlauf von SMARD, Jahressumme vom NEP, weil SMARD den Eigenverbrauch nicht enthält.
- Verbrauch: Summen vom NEP. Heizen folgt der Temperatur (DWD, zwölf Stationen), geeicht auf das NEP-Wetterjahr 2012.
  80% der Elektroautos laden innerhalb von 24 Stunden dort, wo am wenigsten fehlt.
- Reihenfolge: Speicher, Wasserstoffkraftwerke (81,3 GW), Import (höchstens 49,6 GW). Der Speichereinsatz kennt das
  ganze Jahr im Voraus (dynamische Programmierung in Schritten von 1 GWh). Elektrolyse und Fernwärme laufen nur mit Überschuss.

Vergleich in TWh (das Skript gibt ihn aus; nach jeder Änderung prüfen):

| | hier | NEP C 2045 |
|---|---|---|
| Wind an Land | 436 | 473 |
| Wind auf See | 240 | 248 |
| Photovoltaik | 418 | 415 |
| Speicher, Entladung | 64 | 99 |
| Wasserstoff | 120 | 32 |
| Import, Export | 3, – | 215, 124 |
| Verbrauch ohne Elektrolyse und Fernwärme | 1000 | 1015 |
| Elektrolyse und Fernwärme | 231 | 272 |
| Überschuss | 12 | 8 |
| Höchste Last ohne Wind und Sonne (GW) | 141, ohne verschobene Autos 181 | 164 |

Hier arbeiten die Speicher weniger, weil es keinen Handel mit den Nachbarn gibt und die Autos zuerst ausgleichen.
Wasserstoff und Import stehen auf der Seite nicht als gleiche Summe neben dem NEP (123 und netto 91 + 32 TWh): Das passt nur
zufällig, weil hier weniger Wind, weniger Elektrolyse und kein Export gerechnet sind. Auf dem Handy steht das Diagramm direkt unter
dem Regler, damit man es beim Abspielen sieht; Legende und Kennzahlen folgen darunter.

## Farben in Diagrammen

- Dunkelflaute, von unten: Wasser/Biomasse/Abfall grün, Photovoltaik gelb, Wind blau, Speicher aqua, Wasserstoffkraftwerke
  orange, Import magenta. Sonne liegt unter dem Wind, weil Gelb und Orange nebeneinander nicht zu unterscheiden sind und
  Wind nie null ist. Die Kraftwerke sind orange wie die regelbaren Kraftwerke, nicht violett: Violett ist neben Blau zu ähnlich.

- Eine Farbe gehört zu einer Sache und bleibt in allen Diagrammen gleich: Öl rot, Strom aqua, Gas
  orange, Kohle violett, Erneuerbare und Biomasse grün, Fernwärme und Kernenergie magenta, Wind blau,
  Photovoltaik gelb, Sonstiges grau. Wasserkraft ist aqua; sie steht nie in einem Diagramm mit Strom
  als Energieträger. In der gestapelten Stromerzeugung liegen Wasser und Erdgas an der Achse, weil
  sie sich wenig ändern. „Nach CO₂“ zeigt von oben Kernenergie, Photovoltaik, Wind, Wasser und unter der
  Achse Öl, Biomasse, Erdgas, Kohle. Aqua (Wasser) und Grau (Öl) sind bei Grünschwäche kaum zu
  unterscheiden; hier trennt sie die Achse, und jede Hälfte hat ihre eigene Legende. Wasser berührt weder Kernenergie noch Biomasse: Aqua ist neben Magenta und neben
  Grün schlecht zu unterscheiden. Die Klassen heißen `c-<schlüssel>`.
- Die Balken bei „Was 100 kWh leisten“ haben die Farbe des Energieträgers. Die Leistungskarte nimmt die
  Farbe der gewählten Quelle (Pumpspeicher wie Wasser, Kohle und Gas wie Gas), die Entnahmekarte Petrol.
- GW und GWh der Großbatterien stehen in getrennten Diagrammen, weil Stichtag und Größenschwelle andere
  sind. Die GWh sind eine eigene Auswertung des Marktstammdatenregisters: Batterien in Betrieb ab 1 MWh, ohne
  Einträge unter 100 kW, die meist Heimspeicher mit falscher Einheit sind.
- Auf der Netzkarte ist Gleichstrom rot: Violett ist neben Blau zu ähnlich.
- Wasserstoff ist dort wie bei der Elektrolyse im Ausblick violett, und zwar nur eine Farbe: Den Stand zeigt die Linienart
  (durchgezogen in Betrieb, gestrichelt im Bau, gepunktet konkret geplant, dünn und blass gestrichelt Idee oder in Prüfung), bei Elektrolyseuren ein
  voller oder offener Punkt. Kein Flusspfeil, weil die Richtung nicht feststeht. Lange Leitungen
  liegen unten, damit kurze wählbar bleiben.
- Die Wasserstoffleitungen sind schematisch: gerade Linien zwischen den Orten der amtlichen
  Maßnahmenlisten. Die Maßnahmenkarte der Netzbetreiber hat keine offene Lizenz und ist deshalb nicht
  nachgezeichnet. Ein Test vergleicht jede gezeichnete Länge mit der amtlichen; so fällt ein
  gleichnamiger Ort an falscher Stelle auf. Projektideen und
  Machbarkeitsprüfungen sind nur für Bayern und Baden-Württemberg gezeichnet, wo sonst fast nichts zu sehen
  wäre; im übrigen Land fehlen sie absichtlich. Sie liegen unter allen anderen Leitungen. Moosburg–Dingolfing–Plattling
  steht nur im Wärmeplan der Stadt; die App nennt deshalb diesen als Quelle und nicht den Netzentwicklungsplan.
- Bei den Wärmeplänen stehen Gruppen statt Energieträger: fossile Heizungen orange, Wärmepumpen und
  Stromheizungen blau, Wärmenetze magenta, Andere grün. Blau statt Aqua für Strom, weil Aqua neben
  Magenta schlecht zu unterscheiden ist. Die Balken zeigen Anteile, damit Pläne mit sehr
  verschiedenen Energiemengen dieselbe Skala haben; die Energiemenge steht rechts am Balken.
- Das Diagramm der Wärmepläne zeigt je Plan ein kleines Diagramm mit einem Balken je Jahr, nebeneinander, weil
  der Verlauf die Aussage ist. „Alle Pläne“ steht immer an erster Stelle als Maßstab und hat kein ×. Was der Plan
  zählt, steht unter jeder Stadt, denn das entscheidet, ob zwei Städte vergleichbar sind. Der Link nennt wenige
  Städte beim Namen (`#waerme-mix-koeln+passau`), sonst den Unterschied zu den fünf größten
  (`#waerme-mix-alle+passau~berlin`), je nachdem, was kürzer ist.
- Beide Städtevergleiche haben dieselbe Bedienung (`startCityComparison` in `src/main.js`).
  Das Suchfeld „Stadt hinzufügen“ (`src/city-search.js`) ist ein Textfeld mit Liste nach dem Combobox-Muster der
  ARIA Authoring Practices.
  Ein Klick zeigt alle Städte, Tippen grenzt sie ein. Kein `datalist`: „Koeln“ oder „Koln“ soll Köln
  finden, und die Liste sagt bei jeder Stadt ohne Diagramm, woran es liegt.
- Links und Stand der Pläne stehen in `src/heat-plan-links.js`, erzeugt aus
  `research/waermeplaene/staedte.json` und `ohne-plan.json`; `noChart` nennt dort den Grund, warum es kein
  Diagramm gibt. Die Reihen stehen in `src/heat-plan-series.js` (erzeugt): nur Jahre, in denen der Plan
  alle drei Anteile nennt, und nur ohne Überschneidung. `estimate` (in `staedte.json` `geschaetzt`) sagt,
  woher geschätzte Werte stammen; der Text steht in der Liste „Quellen und was die Pläne zählen“.
  Städte stehen in GWh, weil kleine in TWh bei null lägen. Unter jeder Stadt steht die Bilanz des Plans.
- Beim Wärmebedarf der Städte sind Haushalte aqua, Gewerbe orange und Industrie blau wie bei den Sektoren,
  öffentliche Gebäude magenta, Andere grau. Nennt ein Plan Gewerbe und Industrie nur zusammen, ist das Stück
  grün; Violett ist neben Blau zu ähnlich. „Nicht aufgeteilt“ ist schraffiert, damit es nicht wie eine Gruppe
  aussieht. Umschalter „Insgesamt / Je Einwohner“, weil eine kleine Stadt neben Berlin sonst nicht zu sehen ist.
  Die Daten stehen in `src/heat-demand.js`, erzeugt aus `sektoren` in `staedte.json`.
- Beide Vergleiche beginnen mit den fünf größten Städten. Beim Wärmebedarf steht das × zum Entfernen am Ende
  jeder Zeile, neben ihr statt darin, weil die Zeile für Screenreader ein Bild ist. Das Feld „Stadt hinzufügen“ steht unter der letzten
  Stadt, wo die neue Stadt erscheint. Große Städte kommen an ihren alten Platz zurück. Der Link nennt nur den
  Unterschied zu den fünf: `+bremen` fügt hinzu, `~berlin` lässt weg. So bleiben ältere Links gültig.
- Jede Farbfolge, die nebeneinander steht, ist mit dem Farbsehschwäche-Prüfer der dataviz-Regeln
  geprüft, hell gegen `#ffffff` und dunkel gegen `#17201f`. Wer eine Farbe oder
  Reihenfolge ändert, prüft neu, und zwar jedes Paar, das in den Daten nebeneinander liegt: Teile mit dem
  Wert 0 werden nicht gezeichnet, dann berühren sich andere Farben (Gas und Erneuerbare ohne Kohle, bei den
  Wärmeplänen Fossil und Andere). Grau für Sonstiges ist absichtlich fast ohne Farbe.
- Dunkel hat eigene Stufen derselben Farben, keine automatische Umkehrung.
- Werte und Beschriftungen stehen in Textfarben, nie in der Serienfarbe; in Flächen steht
  fast schwarze oder weiße Schrift, je nach Kontrast (`--on-*`).
- Zwischen Segmenten 2 px Abstand, Balken höchstens 24 px dick, Ecken am Datenende 4 px rund.

## Bewegung

Die Balken der Bausteine-Tabelle gleiten beim Szenariowechsel (250 ms), Knöpfe geben beim Drücken
kurz nach, Meldungen blenden ein. Eine gewählte Gleichstromleitung zeigt ihre Fließrichtung mit
einem Pfeil und vier Sekunden lang mit wandernden Strichen; danach steht sie still, damit keine
Bewegung länger als fünf Sekunden ohne Pausenknopf läuft (WCAG 2.2.2). Bei
`prefers-reduced-motion` ist alle Bewegung aus; der Pfeil bleibt.
- Details zu einer Leitung oder einem Speicher stehen in einem Feld neben der Karte (ab 64rem Breite,
  sonst darunter), nicht im Tooltip, weil sie Links enthalten. Das Feld folgt Klick und Tastaturfokus
  und ist `aria-live`. Ohne Auswahl zeigt es Zahlen zum ganzen Netz; dorthin zurück führen der Knopf
  „Zurück zur Übersicht“ und ein Klick auf eine freie Stelle der Karte.
