# Wärmepläne: das Wichtigste je Stadt

Erzeugt aus `staedte.json` und `ohne-plan.json` mit `node scripts/build-heat-plan-notes.mjs`, nicht von Hand ändern.
237 Städte mit Plan: zuerst die Großstädte, dann die übrigen Städte in Bayern nach Regierungsbezirk, vom kleinsten zum größten; darin nach Einwohnern sortiert. Seiten sind PDF-Seiten, nicht die gedruckten Seitenzahlen.
Anteile verschiedener Städte sind nur bei gleicher Bilanz vergleichbar; warum, steht in der [README](README.md).

## Großstädte

### Berlin

BE, 3.685.265 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/110000000000/ee6ecf0a-bdb5-4603-8b0f-69ec50cb867d)

| Endenergie mit Umweltwärme (Tabelle 34) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 33.800 | 30.700 | 29.700 | 28.100 | 26.800 |
| Gas, Öl, Kohle | 65% | 50% | 32% | 14% | 0% |
| Wärmenetze | 30% | 36% | 41% | 49% | 54% |
| Wärmepumpen und Strom | 4% | 13% | 25% | 34% | 43% |

Wärmebedarf nach Sektoren (S. 138), 31.100 GWh: Haushalte 60%, Gewerbe und Industrie zusammen 30%, Andere 10%. Ohne Prozesswärme; das Diagramm zum Heizungsmix zählt sie mit und nennt die Endenergie. „Gewerbe und Industrie“ enthält auch öffentliche Gebäude, „Andere“ sind Gebäude mit Wohnungen und Gewerbe.

- **Gebäude:** Sanierungsrate im Zielszenario im Mittel 1,7% pro Jahr; das Szenario mit 2,0% wurde verworfen. (S. 89)
- **Wärmenetze:** Das Fernwärmenetz wächst heute um rund 20 km Leitung und 25.000 Wohneinheiten pro Jahr. (S. 24)
- **Kosten:** Stromnetz Berlin will in fünf Jahren 2,9 Mrd. €, Berliner Energie und Wärme 3,3 Mrd. € investieren. (S. 121)
- **Abwärme und Quellen:** Abwärme der Rechenzentren: 2025 über 400 GWh, bis 2030 rund 1.000 GWh pro Jahr mehr als 2023 erwartet. (S. 55)

### Hamburg

HH, 1.862.565 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/020000000000/336574f2-b033-49cf-b9fd-d4a6c23d3dfb)

| Endenergie mit Umweltwärme (Abbildung 22) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 16.818 | 16.337 | 15.867 | 15.400 |
| Gas, Öl, Kohle | 61% | 40% | 22% | 0% |
| Wärmenetze | 38% | 44% | 50% | 56% |
| Wärmepumpen und Strom | 1% | 15% | 28% | 43% |

- **Tempo:** Für das Ziel 2040 müssen im Schnitt rund 15.000 Gebäude pro Jahr umgestellt werden; für 2045 wären es 11.250. Heute werden 8.000 bis 10.000 Heizungen pro Jahr getauscht. (S. 34)
- **Tempo:** Von den heute getauschten Heizungen sind nur etwa 1.500 Wärmepumpen und 500 Wärmenetzanschlüsse pro Jahr. (S. 53)
- **Tempo:** Nötig sind im Zielszenario 13.400 dezentrale Lösungen pro Jahr. Ein Szenario mit rund 230 km Netzausbau und 6.000 Anschlüssen pro Jahr hält der Plan für nicht machbar. (S. 39)

### München

BY, 1.505.005 Einwohner · Plan von 2024 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/091620000000/8b92fd20-f54d-4e2b-86d5-2bff9537e50c)

| Endenergie mit Umweltwärme (S. 17) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 10.920 | 10.620 | 9.990 | 9.330 | 8.730 |
| Gas, Öl, Kohle | 56% | 40% | 27% | 16% | 0% |
| Wärmenetze | 39% | 45% | 50% | 55% | 62% |
| Wärmepumpen und Strom | 4% | 13% | 20% | 25% | 33% |

- **Kosten:** Investitionen: rund 3,6 Mrd. € in Heizsysteme (S. 17), 14,2 Mrd. € in energetische Sanierung, jeweils ohne Förderung. (S. 166)
- **Stromnetz:** Die Stadtwerke erwarten im Stromnetz Ausbaukosten von über 1 Mrd. € und mehr als 100 zusätzliche Vollzeitstellen bis 2050. (S. 168)

### Köln

NRW, 1.024.621 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/053150000000/ec34620f-45ae-47c4-9402-a16c58a90d15)

| Endenergie, bei Wärmepumpen nur der Strom (S. 89) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 9.200 | 7.820 | 6.560 | 5.340 | 4.450 |
| Gas, Öl, Kohle | 85% | 69% | 51% | 27% | 0% |
| Wärmenetze | 13% | 18% | 24% | 33% | 42% |
| Wärmepumpen und Strom | 2% | 13% | 24% | 37% | 52% |

Endenergie nach Sektoren (S. 47): Haushalte 5.800 GWh, Gewerbe 1.900 GWh, Industrie 520 GWh, Öffentliche Gebäude 800 GWh, Andere 110 GWh.

- **Stromnetz:** RheinEnergie erwartet, dass der Leistungsbedarf im Stromnetz auf das 2- bis 2,5-Fache steigt (Wärme, Verkehr, Speicher, Rechenzentren zusammen). (S. 104)
- **Kosten:** Rund 2 Mrd. € für Umbau und Ausbau der Energieinfrastruktur bis 2035, wenn die Bedingungen stimmen. (S. 104)
- **Tempo:** Im Schnitt müssen 5% der Gas- und Ölheizungen pro Jahr ersetzt werden. (S. 96)
- **Gebäude:** Klimaneutralität 2045 braucht laut Plan eine Sanierungsrate von 2,5% pro Jahr; Ausgangswert ist 1% (S. 79). (S. 97)
- **Abwärme und Quellen:** In Niehl baut RheinEnergie eine Großwärmepumpe mit 150 MW Wärmeleistung. (S. 30)

### Frankfurt am Main

HE, 756.021 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/064120000000/a9d72cbf-c594-48c1-b0df-1d465babedd4)

| Endenergie mit Umweltwärme (S. 147) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 6.540 | 6.420 | 6.260 | 6.040 | 5.690 |
| Gas, Öl, Kohle | 70% | 55% | 36% | 22% | 0% |
| Wärmenetze | 30% | 31% | 34% | 37% | 40% |
| Wärmepumpen und Strom | 0% | 9% | 20% | 27% | 36% |

Endenergie nach Sektoren (S. 70), 10.846 GWh: Haushalte 4.367 GWh, Gewerbe 2.156 GWh, Industrie 3.408 GWh, Öffentliche Gebäude 915 GWh. Mit Prozesswärme der Industrie; das Diagramm zum Heizungsmix lässt sie weg.

- **Stromnetz:** Lastspitze 2025: 860 MW, davon 280 MW Rechenzentren. Bis 2045 könnten Rechenzentren 1.000 bis 1.500 MW, Elektroautos 650 MW und Wärmepumpen 600 MW brauchen; die Anschlusskapazität müsste sich verdreifachen. (S. 62)
- **Stromnetz:** Geplant sind ein 380-kV-Umspannwerk in Eschborn (bis 2031), neue Umspannwerke in Griesheim und Frankfurt-Ostend und eine neue 380-kV-Leitung. (S. 62)
- **Abwärme und Quellen:** 951 GWh Abwärme pro Jahr aus bestehenden Rechenzentren, dazu rund 4.185 GWh aus dem Industriepark Höchst (S. 122, theoretisch). (S. 113)
- **Zu beachten:** Maßgeblich ist Szenario 2 von dreien. Auch 2045 kommen noch 13% aus Biomethan. (S. 147)

### Düsseldorf

NRW, 618.685 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/051110000000/53540e14-7816-46fe-adfb-0df5dec3a38f)

| Endenergie mit Umweltwärme (S. 107) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 8.670 | 8.230 | 7.930 | 7.650 | 7.400 |
| Gas, Öl, Kohle | 81% | 67% | 47% | 24% | 0% |
| Wärmenetze | 12% | 17% | 23% | 30% | 36% |
| Wärmepumpen und Strom | 3% | 12% | 21% | 34% | 48% |

Endenergie nach Sektoren (S. 29): Haushalte 55%, Gewerbe 8%, Industrie 28%, Öffentliche Gebäude 9%.

- **Gebäude:** Sanierungsrate nur 1% pro Jahr (bundesweit 0,7%); das sind bis 2045 rund 26.000 von 134.000 Gebäuden und 520 GWh weniger Wärmebedarf. (S. 88)
- **Zu beachten:** Die Stadt will schon 2035 klimaneutral sein, der Wärmeplan rechnet aber bis 2045. (S. 3)

### Stuttgart

BW, 612.663 Einwohner · Plan von 2023 · Zieljahr 2035 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/081110000000/95a67e00-c340-4004-b36c-91e000a82d5e)

| Endenergie mit Umweltwärme (S. 97) | heute | 2030 | 2035 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 6.340 | 5.300 | 4.200 |
| Gas, Öl, Kohle | 70% | 31% | 0% |
| Wärmenetze | 27% | 43% | 51% |
| Wärmepumpen und Strom | 2% | 21% | 41% |

Endenergie nach Sektoren (S. 14), 6.479 GWh: Haushalte 50%, Gewerbe und Industrie zusammen 50%. Wert für 2019. „Gewerbe und Industrie“ enthält auch öffentliche Gebäude.

- **Tempo:** Pro Jahr nötig: 5.500 Heizungswechsel, 3.400 Wärmepumpen, 1.500 Anschlüsse ans Wärmenetz und 2.600 Sanierungen (gezählt in Flurstücken). (S. 15)
- **Wärmenetze:** Im Schnitt 27 km neue Trasse pro Jahr bis 2035, im Spitzenjahr 2031 sogar 50 km. (S. 100)
- **Gebäude:** Sanierungsrate 3,7% pro Jahr auf KfW-55-Niveau, das spart 33% Energie. Das ist ein Vielfaches des heutigen Tempos. (S. 14)

### Leipzig

SN, 611.850 Einwohner · Plan von 2026 · Zieljahr 2038 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/147130000000/64951d45-55f0-46dd-9c0c-f906eaa31c1c)

| Wärmebedarf (Nutzwärme) (S. 95) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 4.800 | 4.670 | 4.520 | 4.370 | 4.170 |
| Gas, Öl, Kohle | 70% | 44% | 25% | 0% | 0% |
| Wärmenetze | 29% | 34% | 42% | 47% | 49% |
| Wärmepumpen und Strom | 1% | 14% | 23% | 30% | 35% |

- **Stromnetz:** Spitzenlast im Stromnetz: von rund 365 MW (2023) auf rund 1.110 MW (2033) und 1.400 MW (2045), abgelesen aus dem Diagramm; darin auch Elektroautos und Großverbraucher. (S. 100)
- **Stromnetz:** Mindestens sieben neue Umspannwerke und hunderte Ortsnetzstationen nötig. Die Reserven im Netz sind laut Plan schon heute weitgehend ausgeschöpft. (S. 101)
- **Kosten:** Leipziger Stadtwerke: rund 3 Mrd. € für Wärme und Netze, über 1 Mrd. € für Ökostrom bis 2038. Eigentümer: 8 bis 25 Mrd. € für Sanierung. (S. 97)
- **Gebäude:** Sanierungsrate 1,5% pro Jahr; 87% der Menschen wohnen zur Miete (S. 99). (S. 100)
- **Abwärme und Quellen:** Ab 2028 soll eine Leitung mehrere hundert GWh Abwärme pro Jahr aus dem Chemiepark Leuna bringen. (S. 98)
- **Zu beachten:** Die Stadt will 2038 klimaneutral sein; restliche Kessel laufen dann mit Biomethan oder synthetischem Gas, dessen Verfügbarkeit offen ist (S. 97). (S. 95)

### Bremen

HB, 586.271 Einwohner · Plan von 2026 · Zieljahr 2038 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/040110000000/173f803d-39c5-47d2-bbdb-e1a660060a05)

| Endenergie, bei Wärmepumpen nur der Strom (S. 188-189) | heute | 2030 | 2035 | 2038 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 7.005 | 5.646 | 4.886 | 4.301 |
| Gas, Öl, Kohle | 80% | 60% | 41% | 0% |
| Wärmenetze | 15% | 27% | 38% | 47% |
| Wärmepumpen und Strom | 1% | 5% | 9% | 14% |

Endenergie nach Sektoren (S. 17), 6.957 GWh: Haushalte 3.529 GWh, Gewerbe 1.237 GWh, Industrie 1.467 GWh, Öffentliche Gebäude 724 GWh. Ohne das Stahlwerk, das mit 8.220 GWh mehr Wärme braucht als die ganze übrige Stadt.

- **Stromnetz:** Jahreshöchstlast steigt durch Wärme von 732 MW (2023) auf 971 MW (+33%, Szenario 1) oder 1.086 MW (+48%, Szenario 2) im Jahr 2038, ohne Speicher und Gleichzeitigkeit gerechnet. (S. 186)
- **Kosten:** Investitionskosten zusammen 18,9 Mrd. €. (S. 11)
- **Wärmenetze:** Gebäude am Wärmenetz: 7.817 auf 23.456 (7% auf 20%) in Szenario 2. Der Netzausbau müsste von 10 auf 16 km pro Jahr steigen (S. 198). (S. 189)
- **Zu beachten:** Zwei gleichrangige Szenarien; die Zeitreihe oben ist Szenario 2. In Szenario 1 haben 2038 noch 33% der Gebäude einen Gasanschluss. (S. 188)
- **Zu beachten:** 2038 sind 1.120 GWh (26%) „synthetische Gase/Elektrifizierung“, vor allem für die Industrie. (S. 189)

### Essen

NRW, 574.682 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/051130000000/38e333e7-1533-4d27-9530-bee42ae9cff3)

| Endenergie, bei Wärmepumpen nur der Strom (S. 75) | heute | 2045 |
| --- | ---: | ---: |
| Gesamt in GWh | 5.622 | 3.380 |
| Gas, Öl, Kohle | 78% | 0% |
| Wärmenetze | 17% | 56% |
| Wärmepumpen und Strom | 4% | 27% |

Endenergie nach Sektoren (S. 26): Haushalte 70%, Gewerbe und Industrie zusammen 30%. „Gewerbe und Industrie“ enthält auch öffentliche Gebäude.

- **Stromnetz:** +270 bis +450 MW Spitzenlast durch Wärme, örtlich das Zwei- bis Dreifache von heute. Der Netzbetreiber sieht trotzdem viele Lastreserven. (S. 79)
- **Wärmenetze:** 332 km neue Fernwärmetrassen (+70%). (S. 80)

### Dresden

SN, 564.904 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/146120000000/d865ddc2-e60b-44a6-8560-3cb734e2dd0d)

| Endenergie mit Umweltwärme (S. 132) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 4.693 | 4.250 | 4.154 | 4.104 | 4.090 |
| Gas, Öl, Kohle | 51% | 38% | 18% | 4% | 0% |
| Wärmenetze | 46% | 45% | 54% | 65% | 67% |
| Wärmepumpen und Strom | 2% | 13% | 20% | 23% | 26% |

Endenergie nach Sektoren (S. 40): Haushalte 3.071 GWh, Gewerbe 1.461 GWh, Industrie 32 GWh, Öffentliche Gebäude 128 GWh. Ohne Prozesswärme der Industrie.

- **Stromnetz:** +195 MW Spitzenlast durch Wärme in der Niederspannung bis 2045, mit Gleichzeitigkeitsfaktor 0,7. Höchstlast heute: 435 MW (S. 55). (S. 32)
- **Kosten:** Rund 5 Mrd. € insgesamt: 2,26 Mrd. € für neue Heizungen, 1,77 Mrd. € für Fernwärme, 0,69 Mrd. € für Effizienz. Für das Stromnetz 0,33 Mrd. € (S. 141). (S. 13)
- **Wärmenetze:** Netzanschlüsse steigen auf etwa 22.000; Fernwärme deckt dann 63% der Nutzwärme. (S. 119)
- **Gebäude:** Sanierungsrate nur 0,2%, dafür werden 5,3% der Heizungen pro Jahr gewechselt. (S. 114)

### Nürnberg

BY, 529.508 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/095640000000/c0cb5553-1d26-4ef2-9c08-6237ea1b665e)

| Endenergie mit Umweltwärme (S. 128) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 5.958 | 5.186 | 4.631 | 4.121 | 3.589 |
| Gas, Öl, Kohle | 72% | 60% | 44% | 24% | 0% |
| Wärmenetze | 20% | 26% | 34% | 43% | 50% |
| Wärmepumpen und Strom | 5% | 9% | 16% | 25% | 38% |

Endenergie nach Sektoren (S. 41): Haushalte 2.716 GWh, Gewerbe und Industrie zusammen 3.073 GWh, Öffentliche Gebäude 172 GWh.

- **Gebäude:** Drei Effizienzszenarien mit 0,99%, 1,87% und 2,41% Sanierungsrate pro Jahr. (S. 56)
- **Kosten:** Altholzkraftwerk für die Fernwärme: rund 110 Mio. €. (S. 160)

### Hannover

NI, 522.131 Einwohner · Plan von 2024 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/032410001001/a51270cd-22df-4161-b617-8e251d3c23e0)

| Wärmebedarf (Nutzwärme) (S. 21) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 5.346 | – | – | – | 3.200 |
| Gas, Öl, Kohle | 72% | 43% | 20% | 9% | 0% |
| Wärmenetze | 28% | 46% | 62% | 64% | 65% |
| Wärmepumpen und Strom | 0% | 11% | 19% | 27% | 34% |

Wärmebedarf nach Sektoren (S. 13): Haushalte 57%, Gewerbe und Industrie zusammen 43%. „Gewerbe und Industrie“ enthält auch öffentliche Gebäude.

- **Kosten:** enercity investiert über 750 Mio. € in den Umbau der Fernwärme. (S. 76)
- **Wärmenetze:** Der Anteil der Wärmenetze steigt von 28% auf 65%; der größte Teil des Zuwachses fällt in die Zeit bis 2035. (S. 21)

### Duisburg

NRW, 502.270 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/051120000000/709f4712-a789-4707-a3e9-860b0f62d4b5)

| Endenergie, bei Wärmepumpen nur der Strom (S. 128) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 4.030 | 3.310 | 2.860 | 2.460 | 2.000 |
| Gas, Öl, Kohle | 74% | 56% | 42% | 25% | 0% |
| Wärmenetze | 21% | 34% | 43% | 56% | 71% |
| Wärmepumpen und Strom | 1% | 3% | 5% | 8% | 15% |

Wärmebedarf nach Sektoren (S. 27), 3.512 GWh: Haushalte 68%, Gewerbe 9%, Industrie 9%, Öffentliche Gebäude 14%. Ohne die Schwerindustrie, deren Prozesswärme der Plan mit rund 57 TWh ansetzt.

- **Stromnetz:** Zusätzliche Lastspitzen bis 2045: Wärmepumpen bis +186 MW, Ladesäulen bis +113 MW, Einspeisung aus Photovoltaik bis 518 MW. (S. 133)
- **Tempo:** Hausanschlüsse ans Fernwärmenetz: von rund 150 auf rund 350 pro Jahr. (S. 145)
- **Kosten:** Rund 350 Mio. € für die Umstellung der Fernwärmeerzeugung, darin 75 Mio. € für eine Flusswärmepumpe. (S. 142)

### Bochum

NRW, 358.676 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/059110000000/d4dbbca6-21bb-4d86-8fa0-039b1f8c9ded)

| Endenergie, Umweltwärme unklar (S. 104) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 2.820 | 2.650 | 2.520 | 2.340 | 2.220 |
| Gas, Öl, Kohle | 81% | 58% | 35% | 19% | 0% |
| Wärmenetze | 18% | 25% | 28% | 33% | 37% |
| Wärmepumpen und Strom | 1% | 17% | 38% | 48% | 63% |

Endenergie nach Sektoren (S. 18), 3.180 GWh: Haushalte 57%, Gewerbe 15%, Industrie 11%, Öffentliche Gebäude 15%. „Gewerbe“ enthält auch Verkehr und Sonstige.

- **Gebäude:** Sanierungsrate steigt von 0,8% (2026) auf 1,5% (2035). (S. 80)
- **Stromnetz:** Das Stromnetz stößt laut Plan zunehmend an seine Kapazitätsgrenzen. (S. 149)
- **Zu beachten:** Industrie (360 GWh) ist nicht enthalten. Der Plan nennt statt Wärmepumpen „dezentrale Versorgung“. (S. 104)

### Wuppertal

NRW, 358.193 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/051240000000/526acd7b-901b-4d4a-b776-281b6bb3779f)

| Endenergie, bei Wärmepumpen nur der Strom (S. 105) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 3.570 | 2.850 | 2.370 | 1.930 | 1.476 |
| Gas, Öl, Kohle | 82% | 66% | 51% | 31% | 0% |
| Wärmenetze | 14% | 24% | 32% | 42% | 57% |
| Wärmepumpen und Strom | 1% | 6% | 11% | 19% | 33% |

Endenergie nach Sektoren (S. 28): Haushalte 47,2%, Gewerbe 15,6%, Industrie 25,7%, Öffentliche Gebäude 11,5%.

- **Gebäude:** 73% der Gebäude heizen 2045 mit Luft- oder Erdwärmepumpen; sie brauchen 483 GWh Strom. (S. 105)
- **Wärmenetze:** Wärmenetze: 484 auf 840 GWh. (S. 105)

### Bielefeld

NRW, 331.605 Einwohner · Plan von 2025 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/057110000000/beefa792-78db-4f48-9963-b95f7376493d)

| Endenergie, bei Wärmepumpen nur der Strom (S. 55) | heute | 2030 | 2040 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 3.290 | 2.350 | 1.500 |
| Gas, Öl, Kohle | 80% | 54% | 0% |
| Wärmenetze | 16% | 35% | 75% |
| Wärmepumpen und Strom | 1% | 7% | 17% |

Wärmebedarf nach Sektoren (S. 23), 2.823 GWh: Haushalte 64,3%, Gewerbe 12,2%, Industrie 15,1%, Öffentliche Gebäude 8,4%.

- **Tempo:** Rund 3.000 neue Wärmepumpen pro Jahr nötig. (S. 53)
- **Tempo:** Hausanschlüsse ans Wärmenetz: von rund 50 auf rund 350 pro Jahr. (S. 77)
- **Stromnetz:** Erneuerung des Niederspannungsnetzes soll sich versechsfachen, von 5 auf 30 km pro Jahr. (S. 84)

### Bonn

NRW, 323.336 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/053140000000/cf2f1381-fecc-47b9-8db2-94a7edb0d001)

| Wärmebedarf (Nutzwärme) (S. 195) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 3.423 | 3.130 | 2.877 | 2.695 | 2.468 |
| Gas, Öl, Kohle | 83% | 64% | 43% | 25% | 0% |
| Wärmenetze | 12% | 19% | 25% | 31% | 40% |
| Wärmepumpen und Strom | 3% | 15% | 30% | 42% | 60% |

- **Stromnetz:** Strom für Wärme: 38 auf 399 GWh pro Jahr. Der Ausbau des Stromnetzes „wird notwendig sein“. (S. 196)
- **Tempo:** Nötig sind mindestens 1.000 neue Gebäude am Wärmenetz pro Jahr (Ziel 2045); bisher waren es etwa 20. (S. 264)
- **Gebäude:** Sanierungsrate 1,5% pro Jahr für 2045; für das Ziel 2035 wären es 2,8%. (S. 5)

### Mannheim

BW, 318.035 Einwohner · Plan von 2024 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/082220000000/0dc0aa38-3a3c-4f23-b51a-6ee720e2854a)

| Endenergie, bei Wärmepumpen nur der Strom (S. 87) | heute | 2030 | 2040 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 3.560 | 2.600 | 1.708 |
| Gas, Öl, Kohle | 50% | 22% | 0% |
| Wärmenetze | 47% | 68% | 81% |
| Wärmepumpen und Strom | 2% | 4% | 6% |

- **Wärmenetze:** Wärmenetze liefern schon heute 47%, 2040 sollen es 81% sein. (S. 87)

### Karlsruhe

BW, 309.050 Einwohner · Plan von 2023 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/082120000000/c1cbead8-14a9-4044-b68e-a47e94060138)

| Wärmebedarf (Nutzwärme) (S. 109) | heute | 2030 | 2040 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 3.180 | 2.620 | 2.080 |
| Gas, Öl, Kohle | 72% | 44% | 0% |
| Wärmenetze | 26% | 40% | 58% |
| Wärmepumpen und Strom | 0% | 16% | 42% |

Wärmebedarf nach Sektoren (S. 30), 3.150 GWh: Haushalte 62,5%, Gewerbe und Industrie zusammen 34,5%, Öffentliche Gebäude 3%. Wert für 2019.

- **Zu beachten:** Der Plan nennt sein Szenario für 2040 selbst „ambitioniert und theoretisch“: 4,8% Sanierungsrate und jedes Jahr 4,8% der Heizungen auf Wärmepumpen. (S. 108)
- **Stromnetz:** Wärmepumpen allein bräuchten rund 800 GWh Strom zusätzlich. (S. 84)

### Münster

NRW, 308.258 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/055150000000/39786cb0-7f46-48ca-9dfe-66d415d3b3d6)

| Endenergie, bei Wärmepumpen nur der Strom (S. 211) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 2.740 | 2.190 | 1.820 | 1.590 | 1.330 |
| Gas, Öl, Kohle | 76% | 57% | 45% | 25% | 0% |
| Wärmenetze | 20% | 25% | 30% | 36% | 46% |
| Wärmepumpen und Strom | 1% | 9% | 18% | 28% | 41% |

Wärmebedarf nach Sektoren (S. 56), 2.617 GWh: Haushalte 65,3%, Gewerbe 13,9%, Öffentliche Gebäude 16,7%.

- **Tempo:** Pro Jahr über 2.000 Gebäude auf dezentrale Heizungen und 120 bis 170 auf Fernwärme umstellen; heute sind es rund 1.000 neue Zentralheizungen pro Jahr. Zusammen 48.000 Gebäude bis 2045. (S. 143)
- **Stromnetz:** Dezentrale Wärmepumpen brauchen 2045 rund 555 GWh Strom. (S. 224)
- **Kosten:** Sanierung kostet 1,73 Mrd. €, das sind 46% der Investitionen, trägt aber nur rund 24% zum Ziel bei. (S. 215)

### Augsburg

BY, 301.105 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/097610000000/d6dcb110-b3a7-42ed-970b-4dbbf7fd5dae)

| Endenergie mit Umweltwärme (S. 104) | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.505 | 1.306 | 1.150 | 992 |
| Gas, Öl, Kohle | 51% | 19% | 0% | 0% |
| Wärmenetze | 15% | 24% | 33% | 42% |
| Wärmepumpen und Strom | 19% | 45% | 58% | 52% |

- **Tempo:** 2.200 Heizungen pro Jahr austauschen (6,7%). (S. 81)
- **Gebäude:** Sanierungsrate steigt von 1,8% auf bis zu 2,6% ab 2036. (S. 55)

### Wiesbaden

HE, 288.850 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/064140000000/a5e8f752-7686-481f-a7b9-fd1bbe287fef)

| Endenergie mit Umweltwärme (S. 97) | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 2.789 | 2.676 | 2.533 | 2.385 |
| Gas, Öl, Kohle | 76% | 60% | 40% | 17% |
| Wärmenetze | 16% | 20% | 24% | 27% |
| Wärmepumpen und Strom | 7% | 19% | 35% | 56% |

- **Zu beachten:** 2045 sind in der Tabelle noch 17% Gas; ob es klimaneutral ist, steht dort nicht. (S. 97)
- **Gebäude:** Die Sanierungsrate liegt heute unter 0,7% pro Jahr. (S. 88)

### Gelsenkirchen

NRW, 267.930 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/055130000000/3e13a4e6-f18a-4b09-b71f-e4dcd192c3a6)

| Wärmebedarf (Nutzwärme) (S. 77) | heute | 2045 |
| --- | ---: | ---: |
| Gesamt in GWh | 1.649 | 1.445 |
| Gas, Öl, Kohle | – | 0% |
| Wärmenetze | – | 39% |
| Wärmepumpen und Strom | – | 60% |

Endenergie nach Sektoren (S. 20-21), 18.199 GWh: Haushalte 7%, Gewerbe und Industrie zusammen 92%, Öffentliche Gebäude 1%. Mit zwei Raffinerien. Ohne Industrie sind es 1.784 GWh, davon 73% in Wohngebäuden.

- **Zu beachten:** Die Tabelle für 2045 enthält noch 11.880 GWh Heizöl für die Industrie. Die Anteile oben gelten ohne Industrie. (S. 77)
- **Wärmenetze:** Beide Fernwärmenetze sollen um je rund 2 km pro Jahr wachsen. (S. 81)

### Mönchengladbach

NRW, 267.213 Einwohner · Plan von 2024 · kein Zieljahr für Wärme · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/051160000000/7cbe60b6-cdbc-4ace-9a0d-5ff1c3110ae0)

Keine Zeitreihe für die ganze Stadt im Plan.

- **Zu beachten:** Das Dokument ist ein „Energiekonzept“ (2024) für die ganze Energie, kein Wärmeplan nach Wärmeplanungsgesetz. Keine Zeitreihe nur für Wärme. (S. 175)
- **Stromnetz:** Stromverbrauch der Stadt: 889 GWh (2020) auf 2.150 GWh (2045). (S. 178)
- **Gebäude:** Sanierungsrate 2,8% pro Jahr angenommen. (S. 175)

### Aachen

NRW, 262.670 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/053340002002/571396f1-6ae2-49dd-9296-b902f7148753)

| Wärmebedarf (Nutzwärme) (S. 142) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 2.400 | 2.175 | 2.060 | 1.970 | 1.880 |
| Gas, Öl, Kohle | 77% | 54% | 36% | 15% | 0% |
| Wärmenetze | 14% | 23% | 31% | 36% | 41% |
| Wärmepumpen und Strom | 5% | 19% | 27% | 36% | 46% |

Wärmebedarf nach Sektoren (S. 50): Haushalte 56%, Gewerbe 38%, Industrie 6%. „Gewerbe“ enthält auch produzierende Betriebe.

- **Stromnetz:** +320 GWh Strom und +230 MW Netzlast durch dezentrale Wärmepumpen bis 2045. (S. 136)
- **Tempo:** Neue Fernwärmeleitungen: von 1,5 auf 4,5 km pro Jahr, laut Plan „sehr ambitioniert“. Dazu 2.000 Gebäude pro Jahr umstellen (S. 138). (S. 122)
- **Kosten:** Rund 4,04 Mrd. € Investitionen, davon gehen 450 Mio. € für nicht mehr nötige Kessel ab. (S. 146)
- **Zu beachten:** Die Fassung im Datenraum ist ein Entwurf vom 4.11.2025. (S. 1)

### Braunschweig

NI, 252.962 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/031010000000/0a6c384a-3e1a-4662-abc1-b5ef0cf0f33c)

| Wärmebedarf (Nutzwärme) (S. 44) | heute | 2030 | 2040 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 2.665 | 2.400 | 2.105 |
| Gas, Öl, Kohle | 69% | 39% | 0% |
| Wärmenetze | 29% | 38% | 50% |
| Wärmepumpen und Strom | 1% | 18% | 41% |

- **Wärmenetze:** Wärmenetze steigen von 29% auf 50% bis 2040. (S. 44)

### Kiel

SH, 252.668 Einwohner · Plan von 2024 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/010020000000/5f9fe7a3-e4fd-4b09-bf6a-efb45577d4d2)

Keine Zeitreihe für die ganze Stadt im Plan.

- **Heute:** Heute: 42% Fernwärme, 1% Nahwärme, 34% Gas, 19% Heizöl, 4% feste Biomasse von rund 2.400 GWh Wärmebedarf. (S. 3)
- **Gebäude:** Bis 2040 sinkt der Wärmebedarf um 18%. Eine Sanierungsrate von 2% bei Wohngebäuden hält die Stadt für nicht realistisch und rechnet mit 1,2%. (S. 3)
- **Zu beachten:** Im Datenraum liegt nur die Ratsvorlage mit Anhängen, keine Zeitreihe bis 2040. (S. 1)

### Chemnitz

SN, 245.618 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/145110000000/8dd7974f-7cde-4660-9446-67c89f3dbe9b)

| Wärmebedarf (Nutzwärme) (S. 83) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 2.335 | 2.270 | 2.220 | 2.140 |
| Gas, Öl, Kohle | 58% | 46% | 38% | 0% |
| Wärmenetze | 33% | 41% | 47% | 61% |
| Wärmepumpen und Strom | 8% | 11% | 13% | 18% |

- **Wärmenetze:** Wärmenetze steigen von 33% auf 61% bis 2040. (S. 83)

### Magdeburg

ST, 244.329 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/150030000000/fb1453ce-6410-40ac-a9c0-77323ec5b303)

| Wärmebedarf (Nutzwärme) (S. 57) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | – | – | – | – | – |
| Gas, Öl, Kohle | 74% | 52% | 38% | 19% | 1% |
| Wärmenetze | 23% | 36% | 45% | 53% | 60% |
| Wärmepumpen und Strom | 1% | 10% | 17% | 27% | 38% |

- **Wärmenetze:** Wärmenetze steigen von 23% auf 60% bis 2045. (S. 57)

### Freiburg im Breisgau

BW, 237.460 Einwohner · Plan von 2021 · Zieljahr 2050 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/083110000000/c47d317f-67ae-42c6-9bf8-d2dced3a7ce4)

| Endenergie mit Umweltwärme (S. 63) | heute | 2030 |
| --- | ---: | ---: |
| Gesamt in GWh | 1.890 | 1.600 |
| Gas, Öl, Kohle | 72% | 48% |
| Wärmenetze | 22% | 32% |
| Wärmepumpen und Strom | 1% | 9% |

- **Zu beachten:** „Masterplan Wärme“ von 2021: Der Ausstieg aus Gas und Öl ist erst für 2050 vorgesehen (Wärmenetze 51%, Wärmepumpen 27%). (S. 63)

### Krefeld

NRW, 231.406 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/051140000000/550fbf72-65b7-4ac2-9af5-f34939000c47)

| Endenergie, bei Wärmepumpen nur der Strom (S. 90) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 3.110 | 2.300 | 1.960 | 1.520 | 1.000 |
| Gas, Öl, Kohle | 90% | 77% | 69% | 49% | 0% |
| Wärmenetze | 9% | 14% | 17% | 24% | 40% |
| Wärmepumpen und Strom | 1% | 8% | 12% | 20% | 55% |

Endenergie nach Sektoren (S. 31): Haushalte 52%, Gewerbe und Industrie zusammen 35%, Öffentliche Gebäude 6%, Andere 8%. „Andere“ sind Gebäude mit Wohnungen und Gewerbe.

- **Stromnetz:** 44.000 Wärmepumpen brauchen 300 bis 400 MW elektrische Leistung. Der Netzbetreiber sieht das Netz dafür gerüstet. (S. 87)
- **Zu beachten:** 2040 sind noch 49% fossil; der Rest soll in fünf Jahren wegfallen. (S. 90)

### Halle (Saale)

ST, 226.767 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/150020000000/4e3dcda3-3746-4c43-82c1-34af050d1fd7)

| Wärmebedarf (Nutzwärme) (S. 46) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.695 | 1.640 | 1.565 | 1.485 | 1.405 |
| Gas, Öl, Kohle | 61% | 47% | 29% | 9% | 0% |
| Wärmenetze | 38% | 43% | 47% | 55% | 55% |
| Wärmepumpen und Strom | 1% | 7% | 18% | 28% | 36% |

- **Wärmenetze:** Wärmenetze steigen von 38% auf 55%. (S. 46)
- **Gebäude:** Sanierungsrate steigt von 1,2% auf 2% im Jahr 2045. (S. 33)

### Mainz

RLP, 224.684 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/073150000000/c47b20ef-0f98-4e4c-b9ec-a599bc1ef826)

| Endenergie mit Umweltwärme (S. 136) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 2.670 | 2.540 | 2.440 | 2.350 |
| Gas, Öl, Kohle | 83% | 53% | 14% | 0% |
| Wärmenetze | 15% | 17% | 31% | 50% |
| Wärmepumpen und Strom | 2% | 31% | 55% | 50% |

Endenergie nach Sektoren (S. 26), 2.562 GWh: Haushalte 1.575,7 GWh, Gewerbe und Industrie zusammen 705,5 GWh, Öffentliche Gebäude 278 GWh, Andere 1 GWh.

- **Gebäude:** Sanierungsrate 2% pro Jahr. (S. 134)

### Erfurt

TH, 218.793 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/160510000000/e021e1eb-c1a9-4237-80ed-45049aabfeff)

| Endenergie mit Umweltwärme (S. 179) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.833 | 1.748 | 1.664 | 1.611 | 1.557 |
| Gas, Öl, Kohle | 65% | 53% | 36% | 18% | 0% |
| Wärmenetze | 29% | 34% | 38% | 42% | 47% |
| Wärmepumpen und Strom | 1% | 2% | 2% | 3% | 4% |

Endenergie nach Sektoren (S. 69), 1.770 GWh: Haushalte 972,7 GWh, Gewerbe 508,7 GWh, Industrie 289,1 GWh. Wert für 2023.

- **Zu beachten:** 2045 sind 568 GWh (36%) „unbekannt“: Für die Prüfgebiete steht die Technik noch nicht fest. Deshalb ist der Anteil der Wärmepumpen oben zu klein. (S. 179)
- **Stromnetz:** In einigen Ortsteilen gibt es schon heute Engpässe im Stromnetz. (S. 121)

### Lübeck

SH, 216.889 Einwohner · Plan von 2024 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/010030000000/780ad32d-26d8-4ad5-8724-a1e040029988)

| Endenergie mit Umweltwärme (S. 83,84) | heute | 2030 | 2040 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 2.527 | 1.998 | 1.647 |
| Gas, Öl, Kohle | 78% | 38% | 0% |
| Wärmenetze | 11% | 40% | 67% |
| Wärmepumpen und Strom | 8% | 14% | 18% |

Wärmebedarf nach Sektoren (S. 28), 2.500 GWh: Haushalte 57,3%, Gewerbe 15,9%, Industrie 14,6%, Öffentliche Gebäude 12,2%.

- **Gebäude:** Sanierung soll die Wärmeabnahme bis 2040 um rund 35% senken. (S. 70)
- **Stromnetz:** Den Ausbau des Stromnetzes klammert der Plan ausdrücklich aus. (S. 45)

### Oberhausen

NRW, 213.646 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/051190000000/81d0f7da-79b9-4cc3-917a-c9cb3ccdcaca)

Keine Zeitreihe für die ganze Stadt im Plan.

- **Wärmenetze:** Anteil der Wärmenetze an der Nutzwärme: 26% (2030), 28% (2035), 30% (2040), 33% (2045). Nur auf Raumwärme bezogen 55% im Jahr 2045. (S. 87)
- **Wärmenetze:** 1.800 Gebäude sollen neu ans Netz. Gebäude am Gasnetz: 23.218 (2030) auf 6 (2045, S. 87). (S. 88)
- **Abwärme und Quellen:** Tiefe Geothermie soll 2045 26% der Fernwärme liefern. (S. 89)
- **Zu beachten:** Wasserstoff und seine Derivate: 616 GWh im Jahr 2045, fast alles für einen Industriepark. (S. 87)

### Rostock

MV, 205.307 Einwohner · Plan von 2022 · Zieljahr 2035 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/130030000000/199533f0-f2ba-4c6b-a1de-296bf8f4666c)

Keine Zeitreihe für die ganze Stadt im Plan.

- **Stromnetz:** Der Strombedarf der Stadt steigt allein durch die Wärmewende um bis zu 40%. (S. 18)
- **Wärmenetze:** Beim heutigen Ausbautempo sind +100 GWh Fernwärme bis 2035 erreichbar; das Ziel von +200 GWh nennt der Plan „sehr ambitioniert“. (S. 81)
- **Kosten:** 368 bis 616 Mio. € für Erzeuger, Speicher und Netze bis 2035; 860 Mio. € für Sanierung bei 1,2% pro Jahr (S. 111). (S. 110)
- **Heute:** Heute: 44% Fernwärme, 44% Erdgas der Stadtwerke, 12% anderes. Der Plan von 2022 behandelt vor allem die Fernwärme. (S. 80)

### Kassel

HE, 197.230 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/066110000000/89155077-37f5-4f5e-843e-f3e7d3ba573a)

| Endenergie, bei Wärmepumpen nur der Strom (S. 18,163-165) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 2.464 | 2.029 | 1.718 | 1.332 | 1.248 |
| Gas, Öl, Kohle | 78% | 60% | 39% | 0% | 0% |
| Wärmenetze | 21% | 31% | 40% | 57% | 57% |
| Wärmepumpen und Strom | – | 6% | 14% | 29% | 29% |

- **Wärmenetze:** Gebäude am Wärmenetz: 4.147 (2030) auf 5.289 (2040); am Gasnetz 21.125 auf 3.163. (S. 88)
- **Abwärme und Quellen:** 2040 kommen 56% der Fernwärme aus Siedlungsabfall. (S. 88)

### Hagen

NRW, 190.384 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/059140000000/0ad8e4bc-0eb5-472b-ab34-3ff22f053654)

| Endenergie mit Umweltwärme (S. 80) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 2.845 | 2.780 | 2.715 | 2.650 | 2.585 |
| Gas, Öl, Kohle | 95% | 73% | 50% | 25% | 0% |
| Wärmenetze | 2% | 3% | 3% | 10% | 21% |
| Wärmepumpen und Strom | 1% | 23% | 45% | 62% | 76% |

Endenergie nach Sektoren (S. 19): Haushalte 961,3 GWh, Gewerbe 446,9 GWh, Industrie 1.408,3 GWh, Öffentliche Gebäude 56,3 GWh.

- **Tempo:** Der Netzausbau beginnt erst spät: Fernwärme bleibt bis 2035 bei 3% und steigt dann in zehn Jahren auf 21% (900 auf bis zu 8.000 Anschlüsse, S. 70). (S. 80)
- **Zu beachten:** Für den Rückbau der 22.000 Gasanschlüsse gibt es laut Plan keine Anhaltspunkte, obwohl 2045 kein Gas mehr fließen soll. (S. 83)

### Potsdam

BB, 184.754 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/120540000000/7523fc67-33c9-4aea-8938-bfe9756307d5)

| Endenergie mit Umweltwärme (S. 72) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.349 | 1.215 | 1.201 | 1.213 | 1.207 |
| Gas, Öl, Kohle | 54% | 35% | 22% | 10% | 0% |
| Wärmenetze | 45% | 47% | 50% | 52% | 54% |
| Wärmepumpen und Strom | 1% | 12% | 20% | 28% | 36% |

Endenergie nach Sektoren (S. 16): Haushalte 919 GWh, Gewerbe 335 GWh, Industrie 46 GWh, Öffentliche Gebäude 50 GWh.

- **Wärmenetze:** Fernwärmenetz: 220 km heute, mindestens 120 km mehr bis 2045. (S. 88)
- **Stromnetz:** Bis zu 80 GWh Strom für Wärmepumpen im Jahr 2035. (S. 71)

### Saarbrücken

SL, 182.971 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/100410100100/87782e3b-23be-41f0-a339-7e147c6cf6bc)

| Endenergie, bei Wärmepumpen nur der Strom (S. 35,85) | heute | 2045 |
| --- | ---: | ---: |
| Gesamt in GWh | 2.037 | 852 |
| Gas, Öl, Kohle | 64% | 0% |
| Wärmenetze | 26% | 60% |
| Wärmepumpen und Strom | 3% | 34% |

Wärmebedarf nach Sektoren (S. 28), 1.800 GWh: Haushalte 76,7%, Gewerbe 7,3%, Industrie 3,9%, Öffentliche Gebäude 12,2%.

- **Gebäude:** Sanierungsrate nur 1,1% pro Jahr; der Wärmebedarf sinkt um 22% (S. 74). (S. 72)
- **Stromnetz:** 80% der Gebäude heizen 2045 mit Wärmepumpen (291 GWh Strom, S. 85); der Plan warnt vor einer Belastung des Verteilnetzes. (S. 84)

### Hamm

NRW, 179.968 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/059150000000/c927d213-71b8-409c-906f-c10a07ccf569)

| Endenergie mit Umweltwärme (S. 31) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.541 | 1.458 | 1.374 | 1.298 | 1.235 |
| Gas, Öl, Kohle | 91% | 72% | 50% | 24% | 0% |
| Wärmenetze | 7% | 12% | 17% | 23% | 29% |
| Wärmepumpen und Strom | 1% | 13% | 25% | 40% | 53% |

Endenergie nach Sektoren (S. 6): Haushalte 1.130 GWh, Gewerbe 186 GWh, Industrie 156 GWh, Öffentliche Gebäude 69 GWh.

- **Gebäude:** Sanierungsrate 1,25% pro Jahr, „realistisch, aber ambitioniert“. (S. 18)

### Ludwigshafen am Rhein

RLP, 177.222 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/073140000000/e35e89ff-4e07-47eb-8b53-6d76b787bf51)

| Endenergie, bei Wärmepumpen nur der Strom (S. 118) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.315 | 1.050 | 910 | 810 | 710 |
| Gas, Öl, Kohle | 71% | 52% | 35% | 20% | 0% |
| Wärmenetze | 24% | 33% | 42% | 50% | 59% |
| Wärmepumpen und Strom | 0% | 10% | 18% | 23% | 32% |

Wärmebedarf nach Sektoren (S. 29-30), 1.205 GWh: Haushalte 70,8%, Gewerbe 20,3%, Öffentliche Gebäude 8,9%. Ohne den Chemiekonzern BASF.

- **Stromnetz:** Strom für Wärmepumpen: 61 GWh (2030) auf 155 GWh (2045). (S. 116)
- **Wärmenetze:** 40 km neue Wärmenetze, rund 3 km pro Jahr bis 2038. (S. 100)
- **Kosten:** Rund 2,1 Mrd. € Investitionen, davon 47% für Sanierung (S. 122). (S. 121)

### Oldenburg (Oldb)

NI, 176.614 Einwohner · Plan von 2025 · Zieljahr 2035 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/034030000000/372a4058-5964-4d47-927c-140ad68fa672)

| Endenergie, bei Wärmepumpen nur der Strom (S. 119) | heute | 2030 | 2035 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 1.950 | 1.060 | 710 |
| Gas, Öl, Kohle | 93% | 47% | 0% |
| Wärmenetze | 4% | 25% | 48% |
| Wärmepumpen und Strom | 1% | 23% | 45% |

Wärmebedarf nach Sektoren (S. 37), 1.628 GWh: Haushalte 69%, Gewerbe 14,3%, Industrie 8,8%, Öffentliche Gebäude 8%.

- **Tempo:** 4.300 Wärmepumpen pro Jahr ab 2026, bei heute insgesamt rund 1.300. Ziel ist 2035. Dazu 300 Hausanschlüsse ans Wärmenetz pro Jahr. (S. 122)

### Mülheim an der Ruhr

NRW, 173.050 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/051170000000/0117c871-fc6b-421f-954c-a0b2daa06c39)

| Endenergie mit Umweltwärme (S. 185) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.739 | 1.605 | 1.524 | 1.455 | 1.395 |
| Gas, Öl, Kohle | 89% | 63% | 43% | 19% | 0% |
| Wärmenetze | 7% | 18% | 24% | 29% | 34% |
| Wärmepumpen und Strom | 3% | 17% | 31% | 41% | 54% |

Wärmebedarf nach Sektoren (S. 38), 1.567 GWh: Haushalte 58,6%, Gewerbe und Industrie zusammen 34,8%, Öffentliche Gebäude 6,6%.

- **Stromnetz:** +240 GWh Strom und +230 MW Netzlast durch dezentrale Wärmepumpen, dazu rund 40 MW für zentrale Anlagen. (S. 120)
- **Tempo:** Über 1.500 Gebäude pro Jahr auf dezentrale Heizungen, 150 auf Fernwärme umstellen; über 4 km Trasse pro Jahr (S. 115). (S. 122)
- **Kosten:** Rund 2,5 Mrd. € bis 2045, die Hälfte für den Umstieg auf Wärmepumpen. (S. 128)

### Leverkusen

NRW, 168.581 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/053160000000/fa4c9ea0-380c-4f24-b672-b385d32ca7f8)

| Endenergie, bei Wärmepumpen nur der Strom (S. 149) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.310 | 1.070 | 820 | 570 | 382 |
| Gas, Öl, Kohle | 88% | 88% | 64% | 36% | 0% |
| Wärmenetze | 11% | 4% | 17% | 28% | 43% |
| Wärmepumpen und Strom | 0% | 7% | 18% | 34% | 56% |

Wärmebedarf nach Sektoren (S. 57), 1.286 GWh: Haushalte 955 GWh, Gewerbe 101 GWh, Industrie 62 GWh, Öffentliche Gebäude 59 GWh, Andere 109 GWh. Ohne Prozesswärme der Industrie.

- **Zu beachten:** Bis 2030 bleibt der fossile Anteil bei 88%; danach muss er in 15 Jahren auf null fallen. (S. 149)
- **Gebäude:** Sanierungsrate 2% pro Jahr. (S. 143)

### Darmstadt

HE, 167.029 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/064110000000/a079b2c6-6d22-4c27-98b8-34b3a39c3549)

| Endenergie mit Umweltwärme (S. 134) | heute | 2035 | 2045 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 1.386 | 1.182 | 1.009 |
| Gas, Öl, Kohle | 77% | 42% | 0% |
| Wärmenetze | 15% | 24% | 32% |
| Wärmepumpen und Strom | 4% | 30% | 65% |

Wärmebedarf nach Sektoren (S. 53), 1.383 GWh: Haushalte 975,3 GWh, Gewerbe und Industrie zusammen 326,4 GWh, Andere 81,2 GWh. „Gewerbe und Industrie“ enthält auch öffentliche Gebäude, „Andere“ sind Gebäude mit gemischter Nutzung.

- **Gebäude:** Verglichen werden 1% (Trend) und 2% Sanierungsrate pro Jahr. (S. 84)

### Osnabrück

NI, 166.057 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/034040000000/5f89904a-c6fc-4829-888a-c0af6cd6b7dd)

| Endenergie mit Umweltwärme (S. 96) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 2.330 | 2.300 | 2.285 | 2.265 | 2.250 |
| Gas, Öl, Kohle | 95% | 82% | 57% | 12% | 0% |
| Wärmenetze | 2% | 2% | 4% | 11% | 14% |
| Wärmepumpen und Strom | 1% | 7% | 24% | 51% | 61% |

Endenergie nach Sektoren (S. 60): Haushalte 1.438,5 GWh, Gewerbe und Industrie zusammen 891,4 GWh. „Gewerbe und Industrie“ enthält auch öffentliche Gebäude.

- **Gebäude:** Sanierungsrate 1,25% pro Jahr. (S. 26)
- **Zu beachten:** Der fossile Anteil fällt vor allem zwischen 2035 (57%) und 2040 (12%). (S. 96)

### Solingen

NRW, 165.626 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/051220000000/f3962678-219d-4d8b-b575-4a5f079b7b05)

| Endenergie, bei Wärmepumpen nur der Strom (S. 132) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.559 | 1.135 | 930 | 750 | 596 |
| Gas, Öl, Kohle | 90% | 72% | 55% | 31% | 0% |
| Wärmenetze | 6% | 11% | 16% | 22% | 30% |
| Wärmepumpen und Strom | 1% | 11% | 19% | 33% | 53% |

Wärmebedarf nach Sektoren (S. 38), 1.430 GWh: Haushalte 71%, Gewerbe 22%, Öffentliche Gebäude 7%.

- **Stromnetz:** +280 GWh Strom und +183 MW Netzlast durch dezentrale Wärmepumpen, dazu 28 MW für zentrale Anlagen. (S. 125)
- **Kosten:** Rund 2,7 Mrd. € Investitionen; die Hälfte ist Sanierung, die rund 30% zum Ziel beiträgt. (S. 140)

### Paderborn

NRW, 156.378 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/057740032032/f6eeae99-ce6a-4131-85e0-9ab8e0d2525b)

| Endenergie mit Umweltwärme (S. 91) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.625 | 1.450 | 1.385 | 1.310 | 1.275 |
| Gas, Öl, Kohle | 96% | 71% | 38% | 5% | 0% |
| Wärmenetze | 1% | 10% | 12% | 21% | 22% |
| Wärmepumpen und Strom | 2% | 15% | 39% | 54% | 54% |

Wärmebedarf nach Sektoren (S. 29), 1.792 GWh: Haushalte 715 GWh, Gewerbe 662 GWh, Industrie 287 GWh, Öffentliche Gebäude 128 GWh. „Gewerbe“ enthält auch Sonstige.

- **Stromnetz:** Strom für Wärme: 140 GWh (2030) auf 270 GWh (ab 2035). (S. 121)

### Herne

NRW, 155.851 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/059160000000/5b827f3d-d627-46e0-9587-b7c30576528f)

| Endenergie, bei Wärmepumpen nur der Strom (S. 64) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.014 | 846 | 706 | 566 | 426 |
| Gas, Öl, Kohle | 82% | 70% | 56% | 35% | 0% |
| Wärmenetze | 17% | 24% | 32% | 45% | 69% |
| Wärmepumpen und Strom | 1% | 6% | 11% | 19% | 31% |

Wärmebedarf nach Sektoren (S. 22), 1.594 GWh: Haushalte 696,5 GWh, Gewerbe 175,6 GWh, Industrie 628,4 GWh, Öffentliche Gebäude 93,6 GWh. Mit Prozesswärme der Industrie; das Diagramm zum Heizungsmix lässt sie weg.

- **Stromnetz:** Anschlussleistung für Wärme: 2 MW auf 80 bis 105 MW, das sind 67% bis 88% der heutigen Kapazität des Verteilnetzes. Elektroautos kommen dazu. (S. 69)
- **Tempo:** Rund 1.200 fossile Heizungen pro Jahr ersetzen. (S. 86)
- **Kosten:** Rund 2,1 Mrd. €: 920 Mio. € für Sanierung, 659 Mio. € für Wärmenetze. (S. 65)

### Heidelberg

BW, 155.756 Einwohner · Plan von 2023 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/082210000000/3921a6b2-1b21-491d-8c0d-9340988322eb)

| Endenergie, bei Wärmepumpen nur der Strom (S. 173) | heute | 2030 | 2040 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 1.475 | 1.279 | 1.125 |
| Gas, Öl, Kohle | 49% | 29% | 0% |
| Wärmenetze | 46% | 66% | 84% |
| Wärmepumpen und Strom | 2% | 3% | 4% |

Wärmebedarf nach Sektoren (S. 47), 1.381 GWh: Haushalte 58%, Gewerbe 33%, Industrie 6%, Öffentliche Gebäude 3%. Wert für 2020.

- **Wärmenetze:** Wärmenetze steigen von 46% auf 84% bis 2040. (S. 173)
- **Kosten:** Rund 2,8 Mrd. € für die ganze Wärmewende, davon über 500 Mio. € für die Fernwärme. (S. 164)
- **Stromnetz:** Volle Dachflächen-Photovoltaik würde 200 bis 250 MW einspeisen, ein Vielfaches der heutigen Netzhöchstlast (65 MW Niederspannung, 125 MW Mittelspannung). (S. 107)

### Neuss

NRW, 154.317 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/051620024024/f1112516-36f8-41be-baf6-913da61b0696)

| Wärmebedarf (Nutzwärme) (S. 55) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 779 | 728 | 686 | 638 | 580 |
| Gas, Öl, Kohle | 93% | 73% | 54% | 31% | 0% |
| Wärmenetze | 2% | 8% | 13% | 20% | 29% |
| Wärmepumpen und Strom | 4% | 17% | 30% | 45% | 66% |

Endenergie nach Sektoren (S. 59), 3.400 GWh: Haushalte 22%, Gewerbe und Industrie zusammen 77%, Öffentliche Gebäude 1%. Gesamtwert ungefähr. Das Diagramm zum Heizungsmix zählt nur Wohngebäude.

- **Zu beachten:** Die Zeitreihe gilt nur für Wohngebäude (770 GWh). Industrie und Gewerbe brauchen 2.580 GWh. (S. 43)
- **Tempo:** Austauschrate der Heizungen steigt von 4,0% auf 5,5% pro Jahr. (S. 54)

### Regensburg

BY, 151.389 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/093620000000/181067dc-c6e6-4afe-97b4-70da88a25779)

| Endenergie, bei Wärmepumpen nur der Strom (S. 69) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.890 | 1.540 | 1.130 | 900 |
| Gas, Öl, Kohle | 90% | 71% | 34% | 0% |
| Wärmenetze | 14% | 16% | 36% | 47% |
| Wärmepumpen und Strom | 5% | 12% | 27% | 38% |

- **Zu beachten:** 2040 kommt je rund ein Drittel aus Biomethan, Biomasse und Strom. Für das Gebiet Altstadt gibt es noch keine Lösung. (S. 10)
- **Wärmenetze:** Rund 10.000 Gebäude am Wärmenetz im Jahr 2040, ein Drittel aller Gebäude. (S. 69)
- **Stromnetz:** Die Leitung von Schwandorf wird schon verstärkt, ein neues Umspannwerk in Wenzenbach entsteht. (S. 74)
- **Zu beachten:** Die Anteile fossil und Strom enthalten hier auch die Erzeugung der Wärmenetze, sie überschneiden sich also mit dem Netzanteil. (S. 69)

### Ingolstadt

BY, 141.185 Einwohner · Plan von 2024 · Zieljahr 2035 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/091610000000/f53fa85e-3610-4333-91f2-ed636776f49b)

| Endenergie, bei Wärmepumpen nur der Strom (S. 83) | heute | 2030 | 2035 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 1.990 | 1.360 | 990 |
| Gas, Öl, Kohle | 85% | 30% | 0% |
| Wärmenetze | 12% | 29% | 51% |
| Wärmepumpen und Strom | 0% | 7% | 14% |

Wärmebedarf nach Sektoren (S. 24), 1.700 GWh: Haushalte 47,4%, Gewerbe 17,8%, Industrie 31,4%, Öffentliche Gebäude 3,3%.

- **Stromnetz:** 138 GWh Strom für Wärmepumpen im Zielszenario 2035. (S. 43)

### Pforzheim

BW, 134.912 Einwohner · Plan von 2023 · kein Zieljahr für Wärme · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/082310000000/fdf82b05-2733-470d-92a3-3df527451018)

Keine Zeitreihe für die ganze Stadt im Plan.

Wärmebedarf nach Sektoren (S. 15), 2.000 GWh: Haushalte 69%, Gewerbe 18%, Andere 13%. Wert für 2021. „Andere“ sind Industrie, kommunale und nicht zugeordnete Gebäude.

- **Heute:** Heute: 71% Gas, 17% Wärmenetz, 11% Öl. (S. 19)
- **Gebäude:** Sanierungsrate heute 0,9%. Der Plan von 2023 prüft einzelne Gebiete und hat keine Zeitreihe für die ganze Stadt. (S. 87)

### Würzburg

BY, 133.258 Einwohner · Plan von 2025 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/096630000000/90b52010-07db-4afd-a549-0e67691ceff7)

| Wärmebedarf (Nutzwärme) (S. 129) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.550 | 1.400 | 1.330 | 1.240 |
| Gas, Öl, Kohle | 71% | 37% | 19% | 0% |
| Wärmenetze | 25% | 38% | 46% | 53% |
| Wärmepumpen und Strom | 1% | 20% | 33% | 45% |

- **Stromnetz:** Angeschlossene Leistung der Verbraucher +350%, der Erzeuger +400%. (S. 42)

### Offenbach am Main

HE, 132.746 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/064130000000/79d33bb1-cd54-4f10-a554-3df2cd5e330b)

| Endenergie, bei Wärmepumpen nur der Strom (S. 143) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.029 | 885 | 770 | 663 | 562 |
| Gas, Öl, Kohle | 65% | 53% | 40% | 23% | 0% |
| Wärmenetze | – | – | – | – | 82% |
| Wärmepumpen und Strom | – | – | – | – | 16% |

- **Wärmenetze:** 2045 kommen 82% aus Fernwärme, rund 40% davon aus Abwärme von Rechenzentren (S. 82). (S. 143)
- **Gebäude:** Sanierungsrate 1% pro Jahr. (S. 122)

### Fürth

BY, 132.036 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/095630000000/fc1da9d8-5558-4744-8a27-fbf9bd586057)

| Endenergie, bei Wärmepumpen nur der Strom (S. 91) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.200 | 895 | 715 | 501 |
| Gas, Öl, Kohle | 89% | 65% | 41% | 0% |
| Wärmenetze | 5% | 23% | 41% | 67% |
| Wärmepumpen und Strom | 3% | 8% | 13% | 26% |

Endenergie nach Sektoren (S. 31): Haushalte 66%, Gewerbe 9%, Industrie 17%, Öffentliche Gebäude 8%.

- **Tempo:** 1.260 neue Wärmepumpen pro Jahr bis 2040. (S. 89)

### Heilbronn

BW, 131.986 Einwohner · Plan von 2023 · Zieljahr 2035 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/081210000000/659ed361-ce17-42c0-aa62-3b45d5bcf090)

| Endenergie, bei Wärmepumpen nur der Strom (S. 63) | heute | 2030 | 2035 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 1.800 | 920 | 785 |
| Gas, Öl, Kohle | 85% | 40% | 0% |
| Wärmenetze | 10% | 30% | 64% |
| Wärmepumpen und Strom | 1% | 11% | 13% |

Wärmebedarf nach Sektoren (S. 13), 1.525 GWh: Haushalte 64,6%, Gewerbe 11,9%, Industrie 17,2%, Öffentliche Gebäude 6,3%.

- **Tempo:** 988 Wärmepumpen pro Jahr, gerechnet ab 2020; Ziel ist 2035. (S. 62)

### Ulm

BW, 129.882 Einwohner · Plan von 2023 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/084210000000/d6008cd4-1005-47fb-8e02-5e54d5b69b6e)

| Endenergie, bei Wärmepumpen nur der Strom (S. 91) | heute | 2030 | 2040 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 2.106 | 1.686 | 1.422 |
| Gas, Öl, Kohle | 46% | 22% | 0% |
| Wärmenetze | 34% | 48% | 59% |
| Wärmepumpen und Strom | 17% | 20% | 23% |

- **Gebäude:** Sanierungsrate 1,5% pro Jahr, das spart 15% bis 2040. (S. 53)
- **Zu beachten:** „Strom“ enthält auch Strom, der nicht in Wärmepumpen geht. (S. 91)

### Wolfsburg

NI, 129.560 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/031030000000/58fab69d-5c90-40a4-a4c2-53cb0dbbb64a)

| Endenergie, bei Wärmepumpen nur der Strom (S. 78) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.140 | 1.060 | 990 | 918 |
| Gas, Öl, Kohle | 29% | 19% | 8% | 0% |
| Wärmenetze | 67% | 71% | 76% | 81% |
| Wärmepumpen und Strom | 2% | 5% | 8% | 11% |

Endenergie nach Sektoren (S. 35), 1.126 GWh: Haushalte 64,5%, Gewerbe und Industrie zusammen 21,6%, Öffentliche Gebäude 13,9%.

- **Zu beachten:** Die Tabelle nennt für 2025 nur 41,6 GWh Gas und Öl, das Diagramm rund 330 GWh; hier gilt das Diagramm. Wärmenetze liefern schon 67%. (S. 78)

### Göttingen

NI, 127.259 Einwohner · Plan von 2025 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/031590016016/3ac7f0f2-d4b6-4f29-8a91-5a0810a768e9)

| Endenergie, bei Wärmepumpen nur der Strom (S. 104) | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 1.365 | 1.224 | 1.046 |
| Gas, Öl, Kohle | 57% | 35% | 1% |
| Wärmenetze | 24% | 33% | 47% |
| Wärmepumpen und Strom | 16% | 26% | 40% |

Endenergie nach Sektoren (S. 20), 1.612 GWh: Haushalte 62%, Gewerbe und Industrie zusammen 25%, Andere 13%. „Andere“ nennt der Text des Plans nicht.

- **Stromnetz:** Strom für Wärme steigt auf 392 GWh pro Jahr. (S. 58)
- **Gebäude:** Sanierungsrate steigt von 1,2% auf 2%. (S. 73)

### Reutlingen

BW, 118.852 Einwohner · Plan von 2024 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/084150061061/eac84171-d97d-4dc0-bb96-c614a0ce2b89)

| Endenergie mit Umweltwärme (S. 98) | heute | 2030 | 2040 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 1.301 | 1.134 | 999 |
| Gas, Öl, Kohle | 83% | 29% | 0% |
| Wärmenetze | 12% | 22% | 29% |
| Wärmepumpen und Strom | 1% | 32% | 52% |

- **Stromnetz:** 170 GWh Strom für Wärmepumpen und 68 GWh für Großwärmepumpen und Elektrokessel im Jahr 2040. (S. 108)

### Bremerhaven

HB, 118.610 Einwohner · Plan von 2025 · Zieljahr 2038 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/040120000000/b2e1ac13-e1ca-496c-a32b-4f4f22e361c4)

| Endenergie, bei Wärmepumpen nur der Strom (S. 93) | heute | 2030 | 2035 | 2038 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.380 | 1.050 | 840 | 685 |
| Gas, Öl, Kohle | 63% | 41% | 27% | 4% |
| Wärmenetze | 12% | 25% | 31% | 47% |
| Wärmepumpen und Strom | 0% | 5% | 9% | 13% |

Endenergie nach Sektoren (S. 170), 1.378 GWh: Haushalte 823 GWh, Gewerbe 450 GWh, Industrie 57 GWh, Öffentliche Gebäude 48 GWh. „Gewerbe“ enthält auch Sonstige.

- **Stromnetz:** Bis zu 44 GWh Strom für Wärmepumpen im Jahr 2030. (S. 92)
- **Wärmenetze:** Fernwärme: 257 auf 329 GWh, Erdgas: 418 GWh auf null (Ziel 2038). (S. 157)

### Bottrop

NRW, 118.535 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/055120000000/e8d1fca0-c47d-430d-b2ea-bd0c42c9f36d)

| Wärmebedarf (Nutzwärme) (S. 77) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 690 | 662 | 638 | 620 | 598 |
| Gas, Öl, Kohle | 67% | 47% | 27% | 10% | 0% |
| Wärmenetze | 25% | 27% | 31% | 35% | 38% |
| Wärmepumpen und Strom | 8% | 25% | 40% | 52% | 59% |

Endenergie nach Sektoren (S. 22), 1.137 GWh: Haushalte 54%, Gewerbe und Industrie zusammen 41%, Öffentliche Gebäude 4,8%. Mit Prozesswärme, zum Beispiel der Kokerei.

- **Gebäude:** Sanierungsrate steigt von 1,7% auf 2,5%. (S. 65)
- **Zu beachten:** Die Fernwärme nutzt bis etwa 2035 Gas aus der Kokerei. (S. 77)

### Erlangen

BY, 115.928 Einwohner · Plan von 2025 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/095620000000/d1dcf276-6288-47b0-87b9-11a30b60757d)

| Endenergie, bei Wärmepumpen nur der Strom (S. 43) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.396 | 1.063 | 912 | 764 |
| Gas, Öl, Kohle | 70% | 43% | 21% | 0% |
| Wärmenetze | 25% | 47% | 57% | 69% |
| Wärmepumpen und Strom | 1% | 4% | 7% | 12% |

Wärmebedarf nach Sektoren (S. 16), 1.243 GWh: Haushalte 51%, Gewerbe 15%, Industrie 18%, Öffentliche Gebäude 16%.

- **Stromnetz:** 96 GWh Strom für Wärmepumpen und 235 GWh für Ladesäulen im Jahr 2040. Ohne Gleichzeitigkeit gerechnet +460 MW. (S. 49)
- **Abwärme und Quellen:** 2040 kommen 25% der Fernwärme aus der Abwärme eines Rechenzentrums. (S. 43)

### Recklinghausen

NRW, 115.344 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/055620032032/9e84fad5-1e81-46cb-8a43-04003ddf9e52)

| Endenergie mit Umweltwärme (S. 97) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 835 | 762 | 718 | 670 | 608 |
| Gas, Öl, Kohle | 65% | 53% | 28% | 10% | 0% |
| Wärmenetze | 31% | 36% | 50% | 64% | 72% |
| Wärmepumpen und Strom | 1% | 8% | 17% | 21% | 23% |

Endenergie nach Sektoren (S. 29): Haushalte 68,7%, Gewerbe 21,3%, Industrie 4,1%, Öffentliche Gebäude 5,9%.

- **Stromnetz:** Wärmepumpen erhöhen die Spitzenlast im Stromnetz deutlich, der Plan nennt aber keine Zahl. (S. 19)

### Remscheid

NRW, 113.828 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/051200000000/f2594122-150d-4b9b-969e-6332faeb3ae1)

| Endenergie mit Umweltwärme (S. 101) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.121 | 1.042 | – | – | 1.016 |
| Gas, Öl, Kohle | 97% | 84% | 56% | 27% | 0% |
| Wärmenetze | 2% | 2% | 5% | 8% | 10% |
| Wärmepumpen und Strom | 1% | 12% | 34% | 55% | 76% |

- **Zu beachten:** Wärmepumpen liefern 2045 76%, Wärmenetze nur 10%. (S. 101)

### Koblenz

RLP, 113.378 Einwohner · Plan von 2024 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/071110000000/d0cb26ce-a2c5-491e-8246-b3a22001ae1c)

| Wärmebedarf (Nutzwärme) (S. 63) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.480 | 1.450 | 1.420 | 1.394 | 1.360 |
| Gas, Öl, Kohle | 90% | 61% | 41% | 13% | 3% |
| Wärmenetze | 4% | 7% | 10% | 14% | 17% |
| Wärmepumpen und Strom | 5% | 30% | 45% | 65% | 73% |

- **Kosten:** 1,37 Mrd. € Investitionsbedarf. (S. 7)
- **Tempo:** 1.600 neue Heizungen pro Jahr (5,5%). (S. 62)
- **Stromnetz:** 415 GWh Strom für Wärmepumpen im Zielszenario. (S. 60)

### Bergisch Gladbach

NRW, 111.361 Einwohner · Plan von 2024 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/053780004004/42edd8b6-4dc9-4ff7-a516-0d1370442706)

| Endenergie mit Umweltwärme (S. 128) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.426 | 1.281 | 1.152 | 986 | 851 |
| Gas, Öl, Kohle | 94% | 81% | 66% | 28% | 0% |
| Wärmenetze | 2% | 3% | 5% | 9% | 15% |
| Wärmepumpen und Strom | 2% | 12% | 22% | 38% | 54% |

Endenergie nach Sektoren (S. 43): Haushalte 59%, Gewerbe 22%, Industrie 17%, Öffentliche Gebäude 2%.

- **Zu beachten:** 2045 kommen noch 26% aus synthetischem Methan. (S. 128)

### Jena

TH, 109.725 Einwohner · Plan von 2025 · Zieljahr 2035 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/160530000000/ffb9b76f-1b61-48dc-8ad5-f07ff0bd5e77)

| Endenergie, bei Wärmepumpen nur der Strom (S. 86) | heute | 2030 | 2035 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 980 | 825 | 700 |
| Gas, Öl, Kohle | 38% | 19% | 0% |
| Wärmenetze | 42% | 61% | 86% |
| Wärmepumpen und Strom | 1% | 5% | 10% |

- **Wärmenetze:** Wärmenetze steigen von 42% auf 86% bis 2035. (S. 86)
- **Stromnetz:** 70 GWh Strom für Wärmepumpen im Jahr 2035. (S. 84)

### Salzgitter

NI, 104.970 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/031020000000/75fc880e-183e-474e-85bc-6f58e0da6bd2)

| Endenergie mit Umweltwärme (S. 107) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.790 | 1.700 | 1.613 | 1.525 |
| Gas, Öl, Kohle | 83% | 58% | 31% | 0% |
| Wärmenetze | 15% | 20% | 26% | 33% |
| Wärmepumpen und Strom | 1% | 15% | 31% | 49% |

- **Wärmenetze:** Wärmenetze steigen von 15% auf 33% bis 2040. (S. 107)

### Trier

RLP, 104.342 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/072110000000/5b26988a-b39e-4be7-931a-af12adbe3f4e)

| Endenergie, bei Wärmepumpen nur der Strom (S. 87) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.381 | 1.113 | 958 | 811 | 672 |
| Gas, Öl, Kohle | 91% | 72% | 55% | 34% | 0% |
| Wärmenetze | 3% | 5% | 8% | 11% | 18% |
| Wärmepumpen und Strom | 1% | 12% | 22% | 33% | 48% |

- **Stromnetz:** 225 GWh Strom für Wärmepumpen im Jahr 2045, dazu rund 103 GWh für Prozesswärme. (S. 87)

### Siegen

NRW, 102.685 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/059700040040/b19e6da5-dfe2-41a7-beaf-3f4a552e1acc)

| Endenergie mit Umweltwärme (S. 93) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 910 | 900 | 870 | 815 | 745 |
| Gas, Öl, Kohle | 95% | 71% | 48% | 24% | 0% |
| Wärmenetze | 0% | 2% | 5% | 7% | 9% |
| Wärmepumpen und Strom | 0% | 21% | 41% | 61% | 82% |

Endenergie nach Sektoren (S. 33), 1.554 GWh: Haushalte 1.148 GWh, Gewerbe 190 GWh, Industrie 170 GWh, Öffentliche Gebäude 46 GWh. Ohne Prozesswärme der Industrie. Das Diagramm zum Heizungsmix zählt nur Wohngebäude.

- **Zu beachten:** Die Zeitreihe gilt nur für Wohngebäude. 2045 liefern Wärmepumpen 82%. (S. 93)

### Moers

NRW, 101.503 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/051700024024/6adab4d4-9e09-4a0f-9a2f-38f04a955460)

| Wärmebedarf (Nutzwärme) (S. 111) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.000 | 915 | 835 | 749 |
| Gas, Öl, Kohle | 63% | 51% | 37% | 0% |
| Wärmenetze | 31% | 37% | 43% | 71% |
| Wärmepumpen und Strom | 5% | 8% | 16% | 23% |

Wärmebedarf nach Sektoren (S. 111): Haushalte 61%, Gewerbe 13%, Industrie 21%, Öffentliche Gebäude 5%.

- **Stromnetz:** +18,2 MW Netzlast, so viel wie 45 Ortsnetzstationen. Der Wert ist je Einwohner viel kleiner als in Nachbarstädten. (S. 118)

### Gütersloh

NRW, 100.479 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/057540008008/4b392855-be57-4558-8e39-8977b13d2421)

| Endenergie, bei Wärmepumpen nur der Strom (S. 50) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.210 | 1.055 | 880 | 690 | 600 |
| Gas, Öl, Kohle | 95% | 76% | 57% | 28% | 0% |
| Wärmenetze | 1% | 3% | 5% | 10% | 12% |
| Wärmepumpen und Strom | 3% | 16% | 31% | 55% | 77% |

Wärmebedarf nach Sektoren (S. 21), 1.108 GWh: Haushalte 59,6%, Gewerbe und Industrie zusammen 34,7%, Öffentliche Gebäude 5,7%.

- **Stromnetz:** +219 MW Spitzenlast, örtlich bis zum Doppelten. Strom für Wärme: 31 auf 462 GWh; die ganze Stadt braucht heute rund 570 GWh. (S. 50)
- **Gebäude:** Sanierungsrate soll auf 2% steigen. (S. 42)

### Kaiserslautern

RLP, 100.426 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/073120000000/df58da33-71e0-4e32-a066-414bb31c4904)

| Wärmebedarf (Nutzwärme) (S. 63) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 965 | 915 | 860 | 805 |
| Gas, Öl, Kohle | 73% | 54% | 33% | 8% |
| Wärmenetze | 21% | 29% | 38% | 48% |
| Wärmepumpen und Strom | 1% | 13% | 27% | 42% |

Endenergie nach Sektoren (S. 33), 967 GWh: Haushalte 703 GWh, Gewerbe und Industrie zusammen 132 GWh, Öffentliche Gebäude 132 GWh.

- **Tempo:** Pro Jahr 900 Wärmepumpen, 330 Anschlüsse ans Wärmenetz und 500 Sanierungen; 1.100 Öl- und Gaskessel ersetzen. (S. 65)
- **Zu beachten:** Im Zieljahr 2040 bleiben 8% fossil. (S. 63)

### Ohne auswertbaren Plan

- **Der Plan ist noch in Arbeit:** Dortmund

## Oberfranken

### Bayreuth

BY, 72.940 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/094620000000/671b4bbc-da6c-45ed-8cb3-e0e07230f7fd)

| Endenergie mit Umweltwärme (S. 165, 167) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 860 | 652 | 627 | 603 | 603 |
| Gas, Öl, Kohle | 84% | 50% | 14% | 0% | 0% |
| Wärmenetze | 11% | 16% | 21% | 35% | 38% |
| Wärmepumpen und Strom | 0% | 19% | 38% | 41% | 36% |

Endenergie nach Sektoren (S. 89): Haushalte 61,7%, Gewerbe 36,2%, Andere 2,1%. Ohne Prozesswärme der Industrie.

### Hof

BY, 46.778 Einwohner · Plan von 2025 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/094640000000/4d183247-b608-4368-a3b1-f4b5bb13cac3)

| Wärmebedarf (Nutzwärme) (S. 89) | heute | 2030 | 2040 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 701 | 562 | 518 |
| Gas, Öl, Kohle | 77% | 49% | 0% |
| Wärmenetze | 3% | – | 50% |

- **Kosten:** Der Ausbau der Wärmenetze kostet 3,7 Mio. € pro Jahr für 3,5 km neue Leitungen. (S. 90)

### Coburg

BY, 41.064 Einwohner · Plan von 2025 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/094630000000/b36ce63d-08c6-4e22-a866-1b07ca971391)

| Endenergie, bei Wärmepumpen nur der Strom (S. 87) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 606 | 447 | 363 | 300 |
| Gas, Öl, Kohle | 82% | 48% | 23% | 0% |
| Wärmenetze | 13% | 42% | 62% | 77% |
| Wärmepumpen und Strom | 3% | 6% | 9% | 13% |

Endenergie nach Sektoren (S. 29): Haushalte 66,6%, Gewerbe 9,2%, Industrie 12,9%, Öffentliche Gebäude 11,3%.

- **Stromnetz:** Im Stromnetz hängen schon rund 276 MW Photovoltaik und 14 MW Windkraft. (S. 98)

### Lichtenfels

BY, 20.488 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/094780139139/372d614c-7efd-4055-9d79-c1d80d0b0b8b)

| Endenergie mit Umweltwärme (S. 149, 151) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 251 | 241 | 240 | 234 | 231 |
| Gas, Öl, Kohle | 83% | 61% | 20% | 5% | 0% |
| Wärmenetze | 2% | 4% | 24% | 28% | 38% |
| Wärmepumpen und Strom | 4% | 24% | 40% | 47% | 42% |

Endenergie nach Sektoren (S. 73): Haushalte 72,4%, Gewerbe und Industrie zusammen 26,1%, Andere 1,5%.

### Marktredwitz

BY, 17.121 Einwohner · Plan von 2025 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/094790136136/e1742653-db05-4733-8dca-f6b7dcfa0c72)

| Endenergie mit Umweltwärme (S. 66) | heute | 2030 | 2040 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 368 | 338 | 302 |
| Gas, Öl, Kohle | 87% | 66% | 0% |
| Wärmenetze | 2% | 16% | 30% |
| Wärmepumpen und Strom | 3% | 13% | 31% |

Hinweis: „Andere“ enthält 2040 86 GWh Wasserstoff.

Endenergie nach Sektoren (S. 8): Haushalte 40%, Gewerbe und Industrie zusammen 53%, Öffentliche Gebäude 4%, Andere 3%.

- **Zu beachten:** Der Plan setzt 2040 auf 86 GWh Wasserstoff. (S. 66)
- **Abwärme und Quellen:** Nutzbar wären 16 GWh Abwärme der Industrie und 4 GWh aus Abwasser. (S. 10)

### Selb

BY, 14.743 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/094790152152/d9a7d48d-8390-43f8-994b-3c50c22ee117)

| Endenergie mit Umweltwärme (S. 41) | heute | 2045 |
| --- | ---: | ---: |
| Gesamt in GWh | 274 | 265 |
| Gas, Öl, Kohle | 84% | 20% |
| Wärmenetze | 3% | 26% |
| Wärmepumpen und Strom | 2% | 37% |

Hinweis: Der fossile Rest 2045 ist Gas, laut Text soll es Biomethan sein.

- **Zu beachten:** Im Zieljahr stehen noch rund 53 GWh „Erdgas“ in der Bilanz; laut Text soll es Biomethan sein. (S. 42)

### Pegnitz

BY, 13.665 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/094720175175/f027dc55-627e-454a-a3f2-5bc6a9384670)

| Endenergie mit Umweltwärme (S. 120, 122) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 175 | 169 | 162 | 155 | 149 |
| Gas, Öl, Kohle | 80% | 32% | 8% | 0% | 0% |
| Wärmenetze | 0% | 32% | 34% | 34% | 34% |
| Wärmepumpen und Strom | 4% | 28% | 42% | 48% | 48% |

Endenergie nach Sektoren (S. 63): Haushalte 66,7%, Gewerbe 27,9%, Industrie 4,5%, Andere 0,9%.

### Münchberg

BY, 9.969 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://www.muenchberg.de/aktuelles/kommunale-waermeplanung-veroeffentlichung-waermeplan/kommunaler-waermeplan-stadt-muenchberg.pdf)

| Endenergie mit Umweltwärme (S. 70) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 156 | 155 | 160 | 165 | 175 |
| Gas, Öl, Kohle | 82% | 76% | 51% | 24% | 1% |
| Wärmenetze | 2% | 3% | 15% | 28% | 35% |
| Wärmepumpen und Strom | 3% | 7% | 16% | 29% | 41% |

### Rehau

BY, 9.045 Einwohner · Plan von 2024 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/094750162162/18e80295-2125-4b03-af21-db82e52f7af9)

| Endenergie mit Umweltwärme (S. 106, 107) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 110 | 110 | 108 | 106 | 103 |
| Gas, Öl, Kohle | 86% | 40% | 9% | 0% | 0% |
| Wärmenetze | 1% | 16% | 33% | 50% | 50% |
| Wärmepumpen und Strom | 3% | 22% | 29% | 25% | 25% |

Endenergie nach Sektoren (S. 62): Haushalte 65%, Gewerbe und Industrie zusammen 30%, Andere 5%.

- **Abwärme und Quellen:** Eine Abwärmequelle könnte rund 15 GWh im Jahr liefern. (S. 87)

### Wunsiedel

BY, 8.970 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/094790169169/b96d506c-fe2f-4ab2-a58a-2e2e7336159c)

| Endenergie mit Umweltwärme (S. 86) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 326 | 315 | 307 | 299 |
| Gas, Öl, Kohle | 79% | 46% | 23% | 0% |
| Wärmenetze | 2% | 10% | 16% | 22% |
| Wärmepumpen und Strom | 0% | 15% | 21% | 27% |

Endenergie nach Sektoren (S. 8): Haushalte 28%, Gewerbe und Industrie zusammen 67%, Öffentliche Gebäude 3%, Andere 3%.

- **Abwärme und Quellen:** Der Plan will 12 GWh Abwärme im Jahr nutzen. (S. 11)

### Hallstadt

BY, 8.781 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/094710140140/809ca0fb-5b11-4475-803d-5ea03f60ba0d)

| Endenergie mit Umweltwärme (S. 133, 135) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 92 | 85 | 84 | 83 | 81 |
| Gas, Öl, Kohle | 87% | 53% | 13% | 0% | 0% |
| Wärmenetze | 5% | 8% | 19% | 27% | 31% |
| Wärmepumpen und Strom | 5% | 28% | 47% | 52% | 49% |

Endenergie nach Sektoren (S. 69): Haushalte 69,5%, Gewerbe 26,5%, Andere 4%. Ohne Prozesswärme der Industrie.

### Bad Rodach

BY, 6.179 Einwohner · Plan von 2025 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/094730158158/ccf66b29-6ec8-4cf8-ae85-1dd80fc0a60a)

| Endenergie mit Umweltwärme (S. 79) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 167 | 154 | 151 | 149 |
| Gas, Öl, Kohle | 49% | 24% | 9% | 0% |
| Wärmenetze | 7% | 25% | 30% | 30% |
| Wärmepumpen und Strom | 0% | 9% | 15% | 21% |

- **Gebäude:** 0,7% Sanierungen pro Jahr senken den Wärmebedarf um 10,6%. (S. 45)

### Schlüsselfeld

BY, 5.932 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/094710220220/ae80a632-e285-43c5-b960-20b20aaa92e4)

| Endenergie mit Umweltwärme (S. 97, 99) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 74 | 71 | 70 | 67 | 65 |
| Gas, Öl, Kohle | 75% | 28% | 6% | 0% | 0% |
| Wärmenetze | 0% | 34% | 48% | 48% | 48% |
| Wärmepumpen und Strom | 6% | 18% | 22% | 25% | 26% |

### Arzberg

BY, 4.908 Einwohner · Plan von 2025 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/094790112112/27917b34-9ab4-4c48-b77c-a675a4c65d5b)

| Endenergie mit Umweltwärme (S. 85) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 93 | 85 | 79 | 73 |
| Gas, Öl, Kohle | 56% | 44% | 24% | 0% |
| Wärmenetze | 3% | 7% | 15% | 25% |
| Wärmepumpen und Strom | 4% | 32% | 38% | 52% |

Endenergie nach Sektoren (S. 8): Haushalte 69%, Gewerbe und Industrie zusammen 26%, Öffentliche Gebäude 5%.

- **Gebäude:** Angenommen sind 2% sanierte Wohngebäude pro Jahr, rund 37 Gebäude. (S. 11)

### Gräfenberg

BY, 4.160 Einwohner · Plan von 2026 · Zieljahr 2045 · [Gemeinsamer Plan mehrerer Kommunen, PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/094745427132/7e5d9429-4610-4d27-9cc4-41c4db9c4d13)

| Endenergie mit Umweltwärme (S. 90) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 173 | 172 | 173 | 176 | 189 |
| Gas, Öl, Kohle | 64% | 57% | 43% | 24% | 0% |
| Wärmenetze | 4% | 4% | 4% | 4% | 4% |
| Wärmepumpen und Strom | 7% | 13% | 25% | 43% | 65% |

### Kirchenlamitz

BY, 3.122 Einwohner · Plan von 2025 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/094790129129/4b0804b3-ca34-4454-904d-23c50a5f3abc)

| Endenergie mit Umweltwärme (S. 72) | heute | 2030 | 2040 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 53 | 50 | 45 |
| Gas, Öl, Kohle | 45% | 26% | 0% |
| Wärmenetze | 0% | 16% | 31% |
| Wärmepumpen und Strom | 4% | 40% | 49% |

Endenergie nach Sektoren (S. 8): Haushalte 92%, Gewerbe und Industrie zusammen 6%, Öffentliche Gebäude 1%.

- **Gebäude:** Angenommen sind 2,1% sanierte Wohngebäude pro Jahr, rund 27 Gebäude. (S. 11)

### Weißenstadt

BY, 2.880 Einwohner · Plan von 2025 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/094790166166/f03e7fd3-ae0c-4e3f-8270-7b50e4b8b96c)

| Endenergie mit Umweltwärme (S. 74) | heute | 2030 | 2040 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 107 | 93 | 75 |
| Gas, Öl, Kohle | 39% | 25% | 0% |
| Wärmenetze | 7% | 20% | 36% |
| Wärmepumpen und Strom | 1% | 13% | 17% |

Endenergie nach Sektoren (S. 8): Haushalte 39%, Gewerbe und Industrie zusammen 60%, Öffentliche Gebäude 1%.

- **Abwärme und Quellen:** Die Therme könnte 0,2 GWh Abwärme im Jahr liefern. (S. 11)

### Marktleuthen

BY, 2.820 Einwohner · Plan von 2025 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/094790135135/b71d4797-2cd7-4d8a-bf57-6e737626b737)

| Endenergie mit Umweltwärme (S. 80) | heute | 2030 | 2040 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 44 | 41 | 36 |
| Gas, Öl, Kohle | 59% | 34% | 0% |
| Wärmenetze | 0% | 7% | 17% |
| Wärmepumpen und Strom | 3% | 34% | 58% |

Endenergie nach Sektoren (S. 8): Haushalte 88%, Gewerbe und Industrie zusammen 6%, Öffentliche Gebäude 6%.

- **Abwärme und Quellen:** Aus dem gereinigten Abwasser wären 0,9 GWh Wärme im Jahr nutzbar. (S. 45)

### Teuschnitz

BY, 1.847 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://daten2.verwaltungsportal.de/dateien/seitengenerator/ff715552b7335eef65b5c85c3674c42d259859/25_001_-_Kommunaler_Waermeplan_Teuschnitz.pdf)

| Wärmebedarf (Nutzwärme) (S. 60) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 35 | 32 | 31 | 29 | 26 |
| Gas, Öl, Kohle | 73% | 53% | 38% | 23% | 0% |
| Wärmenetze | 0% | 0% | 0% | 0% | 0% |
| Wärmepumpen und Strom | 0% | 8% | 13% | 19% | 26% |

### Kupferberg

BY, 1.049 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/094775437129/b1fb9505-b94d-4ae9-8724-5bb19f2e8a45)

| Endenergie mit Umweltwärme (S. 107, 108) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 12 | 12 | 11 | 11 | 10 |
| Gas, Öl, Kohle | 63% | 37% | 6% | 0% | 0% |
| Wärmenetze | 0% | 0% | 40% | 40% | 40% |
| Wärmepumpen und Strom | 11% | 32% | 27% | 30% | 30% |

Endenergie nach Sektoren (S. 47): Haushalte 85%, Gewerbe und Industrie zusammen 13%, Andere 2%.

### Ohne auswertbaren Plan

- **Der Plan ist noch in Arbeit:** Bamberg, [Forchheim](https://www.forchheim.de/leben-wohnen/natur-klima/klima-energie/kommunale-waermeplanung), Kronach, Bad Staffelstein, Helmbrechts, [Ebermannstadt](https://www.ebermannstadt.de/kommunale-waermeplanung/), [Schwarzenbach an der Saale](https://www.schwarzenbach-saale.de/kommunale-waermeplanung/), Burgkunstadt, [Weismain](https://www.stadt-weismain.de/nachrichten/artikel/kommunale-waermeplanung-298), Hollfeld, [Gefrees](https://gefrees.de/kommunale-warmeplanung/), Schwarzenbach am Wald, Baunach, [Goldkronach](https://www.goldkronach.de/seite/812837/w%C3%A4rmeplanung.html), Schönwald, [Ludwigsstadt](https://www.ludwigsstadt.de/waermeplanung), Betzenstein, [Schauenstein](https://www.schauenstein.de/fileadmin/user_upload/news/2026/09-september/2026-09-02-kommunale-waermeplanung.pdf), Lichtenberg
- **Laut dena fertig, Dokument nicht gefunden:** Kulmbach, [Neustadt bei Coburg](https://www.neustadt-bei-coburg.de/unser-neustadt/stadtplanung/kommunale-waermeplanung)
- **Keinen Plan gefunden:** Rödental, Naila, Scheßlitz, Pottenstein, Creußen, Bad Berneck im Fichtelgebirge, Selbitz, Seßlach, Waischenfeld, Stadtsteinach, Wallenfels, Hohenberg an der Eger

## Oberpfalz

### Weiden in der Oberpfalz

BY, 42.444 Einwohner · Plan von 2025 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/093630000000/6bf76b6b-1a64-45b8-8f1f-3365b6b81845)

| Endenergie mit Umweltwärme (S. 92) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 666 | 600 | 551 | 504 |
| Gas, Öl, Kohle | 92% | 54% | 27% | 0% |
| Wärmenetze | 2% | 18% | 30% | 44% |
| Wärmepumpen und Strom | 1% | 21% | 34% | 47% |

- **Abwärme und Quellen:** Nutzbar wären 12,4 GWh aus Abwasser und 7,7 GWh aus der Industrie. (S. 12)
- **Gebäude:** Angenommen sind 2,1% sanierte Wohngebäude pro Jahr, rund 196 Gebäude. (S. 12)

### Schwandorf

BY, 29.877 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://www.schwandorf.de/media/custom/3655_5991_1.PDF?1787745264)

| Wärmebedarf (Nutzwärme) (S. 99) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 293 | 279 | 265 | 259 |
| Gas, Öl, Kohle | 66% | 42% | 16% | 0% |
| Wärmenetze | 14% | 19% | 28% | 31% |
| Wärmepumpen und Strom | 3% | 19% | 30% | 38% |

Hinweis: nur Wohnen und Kleinverbraucher, ohne Industrie.

### Sulzbach-Rosenberg

BY, 19.379 Einwohner · Plan von 2024 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/093710151151/87d88240-d1f6-4bf2-9cc9-ba391e7f0771)

| Wärmebedarf (Nutzwärme) (S. 117) | heute | 2030 | 2040 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 203 | 188 | 170 |
| Gas, Öl, Kohle | 76% | 59% | 0% |
| Wärmenetze | 3% | 8% | 25% |
| Wärmepumpen und Strom | 0% | 13% | 49% |

Hinweis: nur private Haushalte und Kleingewerbe.

- **Abwärme und Quellen:** Ein Industriegebiet hat rund 22 GWh nutzbare Abwärme im Jahr. (S. 104)

### Burglengenfeld

BY, 14.569 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/093760119119/6ebf04e8-48f5-442e-b021-c2b1bee17774)

| Wärmebedarf (Nutzwärme) (S. 121) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 141 | 136 | 131 | 127 | 123 |
| Gas, Öl, Kohle | 68% | 55% | 34% | 13% | 0% |
| Wärmenetze | 4% | 7% | 13% | 19% | 19% |
| Wärmepumpen und Strom | 10% | 18% | 28% | 37% | 45% |

Hinweis: ohne Industrie.

Wärmebedarf nach Sektoren (S. 36): Haushalte 69,7%, Gewerbe 28,2%, Öffentliche Gebäude 2,1%. Ohne Industrie, die laut Plan 88,7% des gesamten Wärmeverbrauchs der Stadt ausmacht.

- **Abwärme und Quellen:** Rund 119 GWh Abwärme im Jahr stehen zur Verfügung, mit 4 bis 6 Wochen Pause für Revisionen. (S. 70)

### Neutraubling

BY, 14.224 Einwohner · Plan von 2025 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/093750174174/074e43e2-e54b-49eb-8e31-4567b7e28792)

| Endenergie, bei Wärmepumpen nur der Strom (S. 54) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 177 | 140 | 116 | 93 |
| Gas, Öl, Kohle | 93% | 58% | 30% | 0% |
| Wärmenetze | 5% | 23% | 41% | 67% |
| Wärmepumpen und Strom | 1% | 9% | 18% | 30% |

Wärmebedarf nach Sektoren (S. 24), 161 GWh: Haushalte 71,7 GWh, Gewerbe und Industrie zusammen 79,6 GWh, Öffentliche Gebäude 9,7 GWh.

### Roding

BY, 13.157 Einwohner · Jahr des Plans unbekannt · [PDF, nicht ausgewertet](https://www.roding.de/fileadmin/Dateien/stadt/umwelt/waermeplanung/waermeplanung-roding.pdf)

Nicht ausgewertet: Die Seite lehnt automatische Abrufe ab.

### Maxhütte-Haidhof

BY, 12.053 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/093760141141/26c8b87f-5d85-4961-815b-701aa31c33af)

| Wärmebedarf (Nutzwärme) (S. 58) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 145 | 137 | 123 | 101 |
| Gas, Öl, Kohle | 61% | 41% | 24% | 0% |
| Wärmenetze | 1% | 1% | 6% | 20% |
| Wärmepumpen und Strom | 4% | 7% | 11% | 19% |

### Hemau

BY, 9.408 Einwohner · Plan von 2024 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/093750148148/4fb68f5b-9a2b-4880-a8d4-224590ba571d)

| Endenergie mit Umweltwärme (S. 63) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 136 | 113 | 101 | 86 | 86 |
| Gas, Öl, Kohle | 63% | 32% | 12% | 0% | 0% |
| Wärmenetze | 2% | 7% | 9% | 15% | 15% |
| Wärmepumpen und Strom | 9% | 33% | 55% | 70% | 70% |

Wärmebedarf nach Sektoren (S. 17), 113 GWh: Haushalte 60%, Gewerbe und Industrie zusammen 34%, Öffentliche Gebäude 7%.

### Berching

BY, 9.008 Einwohner · Plan von 2026 · Zieljahr 2045 · [Abschlusspräsentation, PDF](https://www.berching.de/pdf/energie/260224_abschlusspraesentation_kommunale-waermeplanung_berching.pdf)

Keine Zeitreihe für die ganze Stadt im Plan.

- **Kosten:** Wärme aus neuen Netzen kostet 13 bis 21 ct/kWh. (S. 29)

### Auerbach in der Oberpfalz

BY, 8.846 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/093710113113/df213da3-4c88-49bc-a2f1-139a72414c59)

| Endenergie mit Umweltwärme (S. 138, 140) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 102 | 96 | 94 | 91 | 88 |
| Gas, Öl, Kohle | 77% | 36% | 8% | 0% | 0% |
| Wärmenetze | 3% | 16% | 23% | 36% | 36% |
| Wärmepumpen und Strom | 5% | 31% | 45% | 42% | 42% |

Endenergie nach Sektoren (S. 65): Haushalte 76,9%, Gewerbe und Industrie zusammen 22,4%, Andere 0,7%.

### Neunburg vorm Wald

BY, 8.093 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/093760147147/4b494318-2798-44c7-b57c-6fed2c213ff5)

| Endenergie mit Umweltwärme (S. 135, 136) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 103 | 97 | 94 | 91 | 89 |
| Gas, Öl, Kohle | 68% | 33% | 9% | 0% | 0% |
| Wärmenetze | 4% | 16% | 20% | 20% | 20% |
| Wärmepumpen und Strom | 2% | 30% | 43% | 48% | 48% |

Endenergie nach Sektoren (S. 69), 184 GWh: Haushalte 37%, Gewerbe 17,7%, Industrie 44%, Andere 1,3%. „Industrie“ ist die Prozesswärme aller Betriebe.

### Vohenstrauß

BY, 7.576 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/093740162162/5004aff4-fbb2-40d8-a414-88835ed5d7b1)

| Wärmebedarf (Nutzwärme) (S. 78) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 90 | 85 | 80 | 75 | 71 |
| Gas, Öl, Kohle | 47% | 34% | 18% | 7% | 0% |
| Wärmenetze | 7% | 10% | 18% | 18% | 19% |
| Wärmepumpen und Strom | 2% | 8% | 15% | 22% | 28% |

Wärmebedarf nach Sektoren (S. 33): Haushalte 79,2%, Gewerbe 14,5%, Industrie 4,3%, Öffentliche Gebäude 2%.

### Bad Kötzting

BY, 7.494 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/093720137137/d6393e8a-a2ad-4e87-8a0f-60ff9fe99333)

| Wärmebedarf (Nutzwärme) (S. 82) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 107 | 102 | 97 | 91 | 87 |
| Gas, Öl, Kohle | 60% | 47% | 31% | 14% | 0% |
| Wärmenetze | 6% | 7% | 8% | 10% | 10% |
| Wärmepumpen und Strom | 8% | 17% | 27% | 38% | 48% |

Wärmebedarf nach Sektoren (S. 34): Haushalte 63%, Gewerbe 31,5%, Industrie 2%, Öffentliche Gebäude 3,5%.

### Vilseck

BY, 6.382 Einwohner · Plan von 2024 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/093710156156/3bca14f6-7112-4390-8b9c-068d9c2a31c4)

| Endenergie mit Umweltwärme (S. 109, 111) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 73 | 66 | 63 | 61 | 60 |
| Gas, Öl, Kohle | 64% | 28% | 5% | 0% | 0% |
| Wärmenetze | 3% | 24% | 38% | 55% | 55% |
| Wärmepumpen und Strom | 9% | 31% | 28% | 23% | 23% |

Endenergie nach Sektoren (S. 67): Haushalte 84%, Gewerbe 15%, Andere 1%. Ohne den Verbrauch der Ziegelei, den der Plan nicht nennt.

### Grafenwöhr

BY, 6.360 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/093740124124/8c80c81b-b7ba-4ec6-aabf-99547c20e8c0)

| Endenergie mit Umweltwärme (S. 137, 139) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 78 | 72 | 71 | 70 | 67 |
| Gas, Öl, Kohle | 82% | 47% | 10% | 0% | 0% |
| Wärmenetze | 2% | 2% | 22% | 32% | 32% |
| Wärmepumpen und Strom | 5% | 34% | 45% | 45% | 45% |

Endenergie nach Sektoren (S. 62): Haushalte 81,7%, Gewerbe 17,4%, Andere 0,9%.

### Hirschau

BY, 5.726 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/093710127127/ea267c6c-9987-4124-bc81-747d8f5fd2e5)

| Endenergie mit Umweltwärme (S. 129, 131) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 84 | 78 | 77 | 75 | 74 |
| Gas, Öl, Kohle | 63% | 18% | 4% | 0% | 0% |
| Wärmenetze | 9% | 51% | 59% | 59% | 59% |
| Wärmepumpen und Strom | 4% | 15% | 18% | 21% | 21% |

Endenergie nach Sektoren (S. 58): Haushalte 73%, Gewerbe 26%, Andere 0,5%. Ohne große Industriebetriebe, deren Verbrauch der Plan geheim hält.

### Erbendorf

BY, 5.095 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/093770116116/ddf90e98-e7db-4569-8025-21fcff6ca020)

Keine Zeitreihe für die ganze Stadt im Plan.

- **Wärmenetze:** Die Fernwärme wächst von 5.800 MWh (2023) auf 8.100 MWh (2045). (S. 26)

### Pfreimd

BY, 4.943 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/093765343153/d0f07b37-4da4-4b87-bd2c-80bed8df42a1)

| Endenergie mit Umweltwärme (S. 111, 113) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 66 | 62 | 62 | 62 | 60 |
| Gas, Öl, Kohle | 74% | 46% | 12% | 0% | 0% |
| Wärmenetze | 0% | 0% | 20% | 46% | 46% |
| Wärmepumpen und Strom | 3% | 27% | 34% | 28% | 28% |

Endenergie nach Sektoren (S. 52-53): Haushalte 75%, Gewerbe und Industrie zusammen 24%, Andere 2,2%. Der Plan zählt die Industrie zum Gewerbe, um ihren Verbrauch geheim zu halten.

### Oberviechtach

BY, 4.905 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/093760151151/ff728376-198f-419e-95bd-2e12958c0c23)

| Endenergie mit Umweltwärme (S. 91, 92) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 70 | 66 | 63 | 61 | 60 |
| Gas, Öl, Kohle | 61% | 45% | 31% | 16% | 0% |
| Wärmenetze | 4% | 8% | 13% | 16% | 17% |

Hinweis: Wärmenetze sind nicht nach Energieträgern getrennt.

Endenergie nach Sektoren (S. 37): Haushalte 70,2%, Gewerbe und Industrie zusammen 27,9%, Öffentliche Gebäude 1,9%.

### Waldershof

BY, 4.315 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/093770157157/73e0202b-7b9b-491e-8887-81f2cbf1290e)

| Wärmebedarf (Nutzwärme) (S. 85) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 40 | 38 | 36 | 34 | 32 |
| Gas, Öl, Kohle | 54% | 43% | 26% | 8% | 0% |
| Wärmenetze | 3% | 10% | 21% | 35% | 36% |
| Wärmepumpen und Strom | 6% | 8% | 13% | 15% | 19% |

Wärmebedarf nach Sektoren (S. 28): Haushalte 74,6%, Gewerbe 13%, Industrie 10,3%, Öffentliche Gebäude 2%.

### Eschenbach in der Oberpfalz

BY, 4.308 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://www.eschenbach-opf.de/media/pages/aktuelles/kommunale-waermeplanung-der-stadt-eschenbach-i-d-opf/fdb3f0809a-1791958695/kwp_stadt_eschenbach_abschlussbericht_endfassung.pdf)

| Endenergie mit Umweltwärme (S. 163, 166) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 78 | 70 | 68 | 65 | 64 |
| Gas, Öl, Kohle | 88% | 58% | 37% | 21% | 0% |
| Wärmenetze | 2% | 2% | 2% | 2% | 2% |
| Wärmepumpen und Strom | 3% | 18% | 30% | 39% | 48% |

### Pressath

BY, 4.217 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://www.pressath.de/media/pages/wirtschaft-bauen/kommunale-warmeplanung/b63d3a0ff8-1770737779/auslegung-abschlussbericht-entwurf.pdf)

| Wärmebedarf (Nutzwärme) (S. 83) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 57 | 53 | 50 | 46 | 44 |
| Gas, Öl, Kohle | 63% | 51% | 32% | 13% | 0% |
| Wärmenetze | 0% | 1% | 8% | 14% | 15% |
| Wärmepumpen und Strom | 10% | 18% | 28% | 37% | 47% |

Wärmebedarf nach Sektoren (S. 35): Haushalte 81,2%, Gewerbe und Industrie zusammen 17,4%, Öffentliche Gebäude 1,4%.

### Rötz

BY, 3.256 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://www.roetz.de/files/roetz/upload/bekanntmachungen/bekanntmachungen-2026/25-056-kommunaler-waermeplan-roetz.pdf)

| Wärmebedarf (Nutzwärme) (S. 57) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 43 | 40 | 38 | 36 | 34 |
| Gas, Öl, Kohle | 57% | 34% | 21% | 7% | 0% |
| Wärmenetze | 4% | 15% | 17% | 18% | 20% |
| Wärmepumpen und Strom | 6% | 10% | 14% | 18% | 20% |

### Ohne auswertbaren Plan

- **Laut dena fertig, Ergebnisse nur als Internetseite:** [Amberg](https://www.energieplanung.online/amberg/kommunale-waermeplanung/ergebnisse/)
- **Der Plan ist noch in Arbeit:** Neumarkt in der Oberpfalz, Cham, [Freystadt](https://buergerservice.freystadt.de/kommunale-waermeplanung/), [Nittenau](https://www.nittenau.de/leben-wohnen/kommunale-waermeplanung), Furth im Wald, [Tirschenreuth](https://www.stadt-tirschenreuth.de/leben-in-tirschenreuth/kommunale-waermeplanung), Teublitz, Parsberg, [Waldsassen](https://www.waldsassen.de/wirtschaft/bauen-und-planen/kommunale-waermeplanung), [Waldmünchen](https://www.waldmuenchen.de/leben-wohnen/bauen/kommunale-waermeplanung-in-der-stadt-waldmuenchen), Dietfurt an der Altmühl, [Nabburg](https://www.nabburg.de/bauen-leben-wohnen/energieversorgungwaeremeplanung), Velburg, Wörth an der Donau, Windischeschenbach, [Bärnau](https://www.baernau.de/wirtschaft-bau/kommunale-waermeplanung), [Pleystein](https://www.pleystein.de/kommunale-waermeplanung/)
- **Laut dena fertig, Dokument nicht gefunden:** Mitterteich, [Neustadt an der Waldnaab](https://www.neustadt-waldnaab.de/rathaus/kommunale-waermeplanung), [Schnaittenbach](https://www.schnaittenbach.de/leben-kultur/kommunale-waermeplanung.html)
- **Keinen Plan gefunden:** Kemnath, Schönsee, Neustadt am Kulm

## Niederbayern

### Passau

BY, 53.039 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://www.passau.de/fileadmin/user_upload/Kommunale_W%C3%A4rmeplanung_Passau_2026_Bericht.pdf)

Keine Zeitreihe für die ganze Stadt im Plan.

- **Heute:** Rund 900 GWh Wärme und 220.000 t CO₂ im Jahr. (S. 88)
- **Heute:** Erdgas deckt 57% des Wärmebedarfs. (S. 33)
- **Abwärme und Quellen:** Die Donau könnte mit 30 MW rund 150 GWh Wärme im Jahr liefern. (S. 52)
- **Tempo:** CO₂ sinkt auf 145.000 t (2030), 39.000 t (2040) und 400 t (2045). (S. 89)

### Deggendorf

BY, 35.044 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/092710119119/9fcd3912-1d17-486d-b93c-869e74d10b65)

| Endenergie, bei Wärmepumpen nur der Strom (S. 104) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 422 | 368 | 301 | 235 | 167 |
| Gas, Öl, Kohle | 69% | 63% | 51% | 33% | 0% |
| Wärmenetze | 8% | 11% | 15% | 20% | 31% |
| Wärmepumpen und Strom | 5% | 8% | 12% | 19% | 32% |

- **Stromnetz:** Das Stromnetz ist schon stark ausgelastet; viele Wärmepumpen gehen nur mit Netzausbau. (S. 13)
- **Kosten:** Neue Heizungen kosten bis 2045 rund 213 Mio. €, 10,7 Mio. € pro Jahr. (S. 14)
- **Zu beachten:** Der Plan widerspricht sich: 2045 laut Zusammenfassung 146 GWh und 5% Wärmenetze, im Diagramm auf S. 104 rund 167 GWh und 31% Fernwärme, auf S. 106 bis zu 16%. (S. 14)

### Dingolfing

BY, 20.749 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/092790112112/b0333171-4f7f-4364-bf8f-4976abc2a3ab)

Keine Zeitreihe für die ganze Stadt im Plan.

Endenergie nach Sektoren (S. 34), 745,7 GWh: Haushalte 163 GWh, Gewerbe und Industrie zusammen 568 GWh, Öffentliche Gebäude 14,7 GWh.

- **Heute:** 745 GWh im Jahr 2022, davon 541,5 GWh Industrie. (S. 32)
- **Heute:** Erdgas liefert 86% der Endenergie. (S. 40)
- **Zu beachten:** 2045: 383 GWh Wasserstoff, 170 GWh Biomasse, 34 GWh Fernwärme und nur 10 GWh Strom für Wärmepumpen. (S. 91)
- **Zu beachten:** Wasserstoff kommt für die Industrie ab 2035, für Haushalte erst ab 2040. (S. 92)
- **Abwärme und Quellen:** Ein Biomasse-Heizwerk am BMW-Werk läuft seit Ende 2025 hoch. (S. 88)

### Vilshofen an der Donau

BY, 18.084 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://www.vilshofen.de/fileadmin/Gemeinde/Bauen-Stadtentwicklung/Energie-Klimaschutz/KWP_Bericht_INEV_Vilshofen_final.pdf)

| Wärmebedarf (Nutzwärme) (S. 91, 94) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 193 | – | – | – | 171 |
| Wärmenetze | 2% | 3% | 5% | 11% | 15% |

Wärmebedarf nach Sektoren (S. 36): Haushalte 79%, Gewerbe 18,3%, Industrie 1,6%, Öffentliche Gebäude 1,2%.

- **Heute:** 46,2% Heizöl, 27,2% Erdgas, 19,9% Biomasse. (S. 34)
- **Wärmenetze:** Ab 2030 entsteht das Netz Jahnallee und Stadtplatz; bis 2035 sollen dort 60% der Gebäude angeschlossen sein. (S. 94)

### Kelheim

BY, 17.066 Einwohner · Plan von 2026 · Zieljahr 2045 · [Entwurf, PDF](https://www.kelheim.de/wp-content/uploads/2026/02/2026-01-22_KWP_Kelheim_Endbericht.pdf)

| Wärmebedarf (Nutzwärme) (S. 60) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 190 | 179 | 172 | 165 | 158 |
| Gas, Öl, Kohle | 72% | 46% | 30% | 13% | 0% |
| Wärmenetze | 13% | 16% | 18% | 21% | 23% |
| Wärmepumpen und Strom | 4% | 23% | 35% | 49% | 63% |

Wärmebedarf nach Sektoren (S. 23), 662,8 GWh: Haushalte 113,6 GWh, Gewerbe 56,4 GWh, Industrie 473 GWh, Öffentliche Gebäude 19,9 GWh. Mit Industrie; das Diagramm zum Heizungsmix lässt sie weg. „Gewerbe“ enthält auch Sonstige.

- **Heute:** 80% Erdgas; die Industrie verbraucht 525,95 GWh, das sind 72%. (S. 26)
- **Zu beachten:** Das Zielszenario und die Zeitreihe lassen die Industrie aus (gezeigt ist Szenario 1). (S. 56)
- **Zu beachten:** Die Datei heißt Endbericht, ist auf jeder Seite aber als Entwurf gekennzeichnet. (S. 1)

### Pocking

BY, 16.414 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://pocking.de/images/pdf/20260330_KWP_Bericht_BAG_Pocking-10.pdf)

| Wärmebedarf (Nutzwärme) (S. 79, 81) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 166 | 152 | 146 | 140 | 135 |
| Gas, Öl, Kohle | 68% | 39% | 23% | 11% | 0% |
| Wärmenetze | – | – | – | – | 10% |

Wärmebedarf nach Sektoren (S. 36): Haushalte 71,9%, Gewerbe 21,1%, Industrie 5%, Öffentliche Gebäude 2%.

- **Heute:** 2022 noch 78,8% fossil: 38,3% Erdgas und 33,4% Heizöl. (S. 96)
- **Zu beachten:** Der Bedarf sinkt auch, weil ein Industriestandort schließt. (S. 78)

### Mainburg

BY, 15.271 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/092730147147/2d139e3c-09ec-402a-8bb9-96fcb7fdb924)

| Wärmebedarf (Nutzwärme) (S. 65/66) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 184 | – | – | – | 160 |
| Gas, Öl, Kohle | 79% | 72% | 48% | 27% | 0% |
| Wärmenetze | 2% | 3% | 26% | 31% | 39% |

- **Wärmenetze:** Ein Netz soll Wärme aus der Abens nutzen: Die Wärmepumpe leistet 3,87 MW und braucht 1,49 MW Strom. (S. 36)
- **Abwärme und Quellen:** Abwärme könnte rund 30 GWh liefern, etwa 20% des Bedarfs von 2045. (S. 45)

### Abensberg

BY, 15.061 Einwohner · Plan von 2024 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/092730111111/51ae4472-3377-43cb-bbfd-efb6320e4543)

| Endenergie, bei Wärmepumpen nur der Strom (S. 62) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 179 | 120 | 91 | 66 | 59 |
| Gas, Öl, Kohle | 81% | 58% | 35% | 0% | 0% |
| Wärmenetze | 8% | 19% | 29% | 43% | 43% |
| Wärmepumpen und Strom | 1% | 10% | 20% | 35% | 34% |

Wärmebedarf nach Sektoren (S. 11), 153 GWh: Haushalte 66%, Gewerbe und Industrie zusammen 26%, Öffentliche Gebäude 8%.

- **Wärmenetze:** Gebäude am Wärmenetz: von 343 auf 1.124. (S. 59)
- **Abwärme und Quellen:** Abwärme der Bayernoil-Raffinerie könnte 2045 77% der Netzwärme liefern. (S. 61)
- **Gebäude:** Wärmepumpen decken 2045 65% des Wärmebedarfs. (S. 61)

### Neustadt an der Donau

BY, 14.778 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://www.neustadt-donau.de/fileadmin/Dateien/Newsartikel/Dateien/2026-07-23_KWP_Neustadt_ad_Donau_komp.pdf)

| Endenergie, bei Wärmepumpen nur der Strom (S. 83) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 294 | 262 | 239 | 217 | 198 |
| Gas, Öl, Kohle | 90% | 63% | 38% | 15% | 0% |
| Wärmenetze | 5% | 22% | 40% | 54% | 60% |
| Wärmepumpen und Strom | 0% | 9% | 16% | 24% | 34% |

Wärmebedarf nach Sektoren (S. 129), 252 GWh: Haushalte 46%, Gewerbe und Industrie zusammen 45%, Öffentliche Gebäude 9%.

- **Wärmenetze:** Gebäude am Wärmenetz: von 184 auf 2.486, dann 49%. (S. 80)
- **Abwärme und Quellen:** 2045 kommen 96% der Netzwärme aus Abwärme von Bayernoil und der Kläranlage. (S. 82)

### Eggenfelden

BY, 14.271 Einwohner · Plan von 2025 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/092770116116/0a7667fa-e8a4-45ea-bd4d-3570d34401cb)

| Wärmebedarf (Nutzwärme) (S. 61) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 219 | 206 | 198 | 190 |
| Gas, Öl, Kohle | 81% | 44% | 21% | 0% |
| Wärmenetze | 6% | 15% | 21% | 27% |
| Wärmepumpen und Strom | 7% | 31% | 48% | 66% |

Wärmebedarf nach Sektoren (S. 24), 218,6 GWh: Haushalte 111,4 GWh, Gewerbe 44,4 GWh, Industrie 45,7 GWh, Öffentliche Gebäude 17,1 GWh.

- **Wärmenetze:** Gebäude am Wärmenetz: von 78 auf 560. (S. 64)
- **Gebäude:** Die Endenergie sinkt um 42%, vor allem durch Wärmepumpen. (S. 61)
- **Zu beachten:** Wasserstoff für Haushalte nennt der Plan unrealistisch. (S. 56)

### Plattling

BY, 13.160 Einwohner · Plan von 2026 · Zieljahr 2045 · [Entwurf, PDF](https://www.esb.de/_Resources/Persistent/e/c/a/1/eca199fc9757124c855397e74907b697dfecbe35/20260319_Kommunale%20W%C3%A4rmeplanung%20Plattling_Abschlussbericht_final.pdf)

| Endenergie, bei Wärmepumpen nur der Strom (S. 75) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 715 | 704 | 663 | 653 | 644 |
| Gas, Öl, Kohle | 98% | 96% | 8% | 2% | 0% |
| Wärmenetze | 1% | 1% | 5% | 5% | 4% |
| Wärmepumpen und Strom | 0% | 1% | 1% | 1% | 1% |

Schätzung: aus Abbildung 50 des Plans abgelesen.

Hinweis: „Andere“ ist ab 2035 vor allem Wasserstoff, 2045 567 von 644 GWh; ob die Leitung dafür kommt, ist offen. „Heute“ beruht auf Verbräuchen von 2022.

Endenergie nach Sektoren (S. 43): Haushalte 15%, Gewerbe 6%, Industrie 78%, Öffentliche Gebäude 1%.

- **Heute:** 98% fossil; 78% des Verbrauchs entfallen auf die Industrie. (S. 43)
- **Zu beachten:** 2045 sind 567 GWh Wasserstoff eingeplant. (S. 77)
- **Stromnetz:** Der gesamte Stromverbrauch steigt von 95 auf 168 GWh, die Winterspitze auf rund 30 MW im Jahr 2045. (S. 92)
- **Wärmenetze:** Der Anteil der Wärmenetze steigt von 1,5 auf 4%; das Diagramm auf S. 78 nennt für 2025 nur 0,9%. (S. 81)
- **Zu beachten:** Der Plan ist ein Entwurf zur Auslegung vom März 2026. (S. 1)

### Pfarrkirchen

BY, 12.764 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://pfarrkirchen.de/media/kwp_abschlussbericht_pfarrkirchen.pdf)

| Endenergie, bei Wärmepumpen nur der Strom (S. 28, 86/87) | heute | 2045 |
| --- | ---: | ---: |
| Gesamt in GWh | 138 | 55 |
| Wärmenetze | – | 69% |

Wärmebedarf nach Sektoren (S. 25), 137,6 GWh: Haushalte 59,5%, Gewerbe und Industrie zusammen 27,4%, Öffentliche Gebäude 13%.

- **Heute:** 63% Erdgas, 20% Heizöl, 2,5% Wärmenetze. (S. 28)
- **Tempo:** 177 neue Wärmepumpen pro Jahr. (S. 84)
- **Wärmenetze:** 2045 hängen 20,4% der Gebäude am Wärmenetz. (S. 84)
- **Zu beachten:** Wärmenetze liefern 2045 38 von 55 GWh Endenergie, weil bei Wärmepumpen nur der Strom zählt. (S. 87)

### Osterhofen

BY, 12.280 Einwohner · Plan von 2024 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/092710141141/4eaf1fba-a531-4a08-b689-c6aad242342a)

Keine Zeitreihe für die ganze Stadt im Plan.

- **Heute:** 3.310 Zentralheizungen laufen fossil. (S. 28)
- **Abwärme und Quellen:** Ein geplanter Elektrolyseur könnte rund 5 GWh Abwärme im Jahr liefern. (S. 65)
- **Zu beachten:** Was aus dem Gasnetz wird, lässt der Plan offen. (S. 110)

### Vilsbiburg

BY, 12.237 Einwohner · Plan von 2025 · [Seite der Stadt](https://www.vilsbiburg.de/abschlussbericht-kommunale-waermeplanung)

Nicht ausgewertet: Die Seite lehnt automatische Abrufe ab.

### Hauzenberg

BY, 11.965 Einwohner · Plan von 2026 · Zieljahr 2045 · [Gemeinsamer Plan mehrerer Kommunen, PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/092750126126/c6ea6117-9617-415f-b99e-f677f746ec74)

Keine Zeitreihe für die ganze Stadt im Plan.

- **Heute:** Gemeinsamer Plan der ILE Abteiland: 1.306,6 GWh für alle Kommunen zusammen. (S. 27)
- **Heute:** 500 GWh Heizöl, 309,2 GWh Erdgas, 304,6 GWh Biomasse. (S. 15)

### Waldkirchen

BY, 11.356 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/092720151151/bfea45dc-3f6a-4dcf-b0e3-035735abafa1)

Keine Zeitreihe für die ganze Stadt im Plan.

- **Zu beachten:** Der Plan widerspricht sich: hier 253,8 GWh Verbrauch, die Tabelle auf S. 23 ergibt rund 420 GWh. (S. 30)
- **Wärmenetze:** Zuerst geplant sind Netze im Ortskern, in Karoli und an der Schulstraße. (S. 105)

### Bogen

BY, 10.453 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/092780118118/7b02399d-2eb4-4586-8aa5-86bf7bb29dde)

| Endenergie, bei Wärmepumpen nur der Strom (S. 72, 79) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 227 | 198 | 164 | 132 | 113 |
| Gas, Öl, Kohle | 88% | 60% | 45% | – | 0% |

Endenergie nach Sektoren (S. 22-23), 225,9 GWh: Haushalte 100,3 GWh, Gewerbe 107,9 GWh, Industrie 14,2 GWh, Öffentliche Gebäude 3,5 GWh. „Gewerbe“ enthält auch Sonstige.

- **Tempo:** Bis 2045 sind 3.705 Heizungen zu tauschen, rund 185 pro Jahr. (S. 82)
- **Gebäude:** Angenommen sind 2% Sanierungen pro Jahr. (S. 71)
- **Stromnetz:** Das Umspannwerk kann 20 MW übernehmen, die Spitzenlast liegt bei rund 4 MW. (S. 20)
- **Abwärme und Quellen:** Ein Ziegelwerk hat 10 bis 25 GWh Abwärme im Jahr. (S. 50)

### Zwiesel

BY, 9.059 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://www.zwiesel.de/media/user_upload/20260306-abschlussbereicht-kwp-zwiesel.pdf)

| Wärmebedarf (Nutzwärme) (S. 81) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 160 | 147 | 136 | 120 | 108 |
| Gas, Öl, Kohle | 81% | 59% | 39% | 21% | 0% |
| Wärmenetze | 6% | 8% | 8% | 9% | 11% |
| Wärmepumpen und Strom | 5% | 17% | 24% | 31% | 44% |

- **Heute:** 177,3 GWh, davon 98,5 GWh Erdgas und 41,9 GWh Heizöl. (S. 26)
- **Gebäude:** 2045 liefern Biomasse 48,7 und Wärmepumpen 47,4 GWh Nutzwärme. (S. 81)

### Viechtach

BY, 8.361 Einwohner · Plan von 2025 · kein Zieljahr für Wärme · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/092760144144/3b4e6f90-699b-455c-8cfb-f9e23212799b)

Keine Zeitreihe für die ganze Stadt im Plan.

- **Heute:** Heizungen: 45% Öl, 31% Gas, 21% Biomasse. (S. 14)
- **Gebäude:** Der Wärmebedarf sinkt bis 2045 um 20%. (S. 53)
- **Wärmenetze:** Rund 6% der Gebäude kommen ans Wärmenetz. (S. 48)
- **Tempo:** Treibhausgase: 30% weniger bis 2030, 74,5% weniger bis 2040. (S. 52)

### Grafenau

BY, 8.203 Einwohner · Plan von 2026 · Zieljahr 2040 · [Gemeinsamer Plan mehrerer Kommunen, PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/092720120120/0b7d296e-eda9-40e6-aab6-a17122a0ffb6)

Keine Zeitreihe für die ganze Stadt im Plan.

- **Heute:** Gemeinsamer Plan der ILE Ilzer Land; Heizöl deckt 45,8% des Bedarfs von 1.047,8 GWh. (S. 119)
- **Wärmenetze:** Gebäude am Wärmenetz in allen Kommunen: von 413 auf 1.517 von 13.584. (S. 100)
- **Zu beachten:** Der Plan nennt 15,1% weniger Verbrauch, dann 666,1 GWh; das passt nicht zu den 1.047,8 GWh von heute. (S. 119)

### Freyung

BY, 7.078 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://www.freyung.de/de/satzungenundverordnungen/kwp_freyung_bericht_final.pdf)

| Wärmebedarf (Nutzwärme) (S. 84) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 120 | 115 | 110 | 105 | 100 |
| Gas, Öl, Kohle | 60% | 48% | 32% | 14% | 0% |

Wärmebedarf nach Sektoren (S. 34): Haushalte 66,1%, Gewerbe 30,7%, Industrie 1,7%, Öffentliche Gebäude 1,6%.

- **Heute:** 45,9% Heizöl, 20,5% Erdgas, 20,2% Biomasse, 9,2% Nahwärme. (S. 32)
- **Tempo:** Treibhausgase: von 27.476 auf 2.914 t. (S. 86)

### Geiselhöring

BY, 6.964 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/092780123123/cd5b394a-6e0f-4b64-84ad-eac0a2f46666)

Keine Zeitreihe für die ganze Stadt im Plan.

- **Heute:** Über 60% Heizöl. (S. 26)
- **Tempo:** Die Zahl der Wärmepumpen verdreifacht sich bis 2030; bis 2045 kommen knapp 200 Anschlüsse ans Wärmenetz. (S. 63)
- **Zu beachten:** Zwei Rechenwege, zwei Ergebnisse: 159,9 GWh aus den Gebäuden, 110,1 GWh aus den Heizungen. (S. 28)

### Riedenburg

BY, 6.090 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://www.riedenburg.de/fileadmin/Dateien/Website/Dateien/Sonstiges/Kommunale_W%C3%A4rmeplanung/260303_-_KWP_Riedenburg_-_Abschlussbericht.pdf)

| Endenergie, bei Wärmepumpen nur der Strom (S. 102) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 90 | 78 | 61 | 46 | 29 |
| Gas, Öl, Kohle | 73% | 67% | 56% | 38% | 0% |
| Wärmenetze | 0% | 0% | 1% | 3% | 6% |
| Wärmepumpen und Strom | 6% | 9% | 15% | 25% | 47% |

- **Stromnetz:** Das Stromnetz ist schon stark ausgelastet. (S. 11)
- **Kosten:** Neue Heizungen kosten bis 2045 rund 58 Mio. €, 2,9 Mio. € pro Jahr. (S. 12)
- **Zu beachten:** Die Zusammenfassung nennt höchstens 2% Wärmenetze, aus den Werten auf S. 102 folgen 6%. (S. 12)

### Ohne auswertbaren Plan

- **Der Plan ist noch in Arbeit:** [Landshut](https://landshut.de/umwelt/klimaschutzmanagement/klimaschutz), Regen, Simbach am Inn, [Bad Griesbach im Rottal](https://www.bad-griesbach.de/buerger-rathaus/stadtinformation/energiewende/kommunale-waermeplanung), [Rottenburg an der Laaber](https://www.rottenburg-laaber.de/artikel/acht-kommunen-starten-gemeinsam-in-die-waermewende)
- **Laut dena fertig, Dokument nicht gefunden:** Straubing
- **Keinen Plan gefunden:** Landau an der Isar

## Unterfranken

### Aschaffenburg

BY, 73.091 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/096610000000/1378e4af-e58d-4c73-a07f-6d19e437e1a3)

| Wärmebedarf (Nutzwärme) (S. 110) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 821 | 770 | 742 | 712 | 694 |
| Gas, Öl, Kohle | 78% | 51% | 35% | 18% | 0% |
| Wärmenetze | 4% | 4% | 4% | 4% | 4% |
| Wärmepumpen und Strom | 3% | 27% | 44% | 59% | 76% |

Wärmebedarf nach Sektoren (S. 34): Haushalte 46,4%, Gewerbe und Industrie zusammen 45,1%, Öffentliche Gebäude 8,5%. Ohne die Papierfabrik DS Smith.

### Bad Kissingen

BY, 23.223 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/096720114114/ebe67c29-9a5e-4ed4-8763-1e27129ba828)

| Endenergie mit Umweltwärme (S. 53) | heute | 2030 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 309 | 291 | 280 | 262 |
| Gas, Öl, Kohle | 93% | 59% | 31% | 0% |
| Wärmepumpen und Strom | 0% | 25% | 42% | 59% |

Endenergie nach Sektoren (S. 29): Haushalte 69%, Gewerbe und Industrie zusammen 26%, Öffentliche Gebäude 5%.

### Kitzingen

BY, 22.936 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://www.stadt-kitzingen.de/die-stadt/kommunale-waermeplanung/2026-03-25-kwp-kitzingen-abschlussbericht.pdf)

| Endenergie, bei Wärmepumpen nur der Strom (S. 83) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 460 | 383 | 340 | 305 | 269 |
| Gas, Öl, Kohle | 89% | 67% | 45% | 25% | 0% |
| Wärmenetze | 2% | 10% | 22% | 29% | 38% |
| Wärmepumpen und Strom | 6% | 20% | 30% | 42% | 58% |

Wärmebedarf nach Sektoren (S. 12), 373 GWh: Haushalte 39%, Gewerbe und Industrie zusammen 56%, Öffentliche Gebäude 5%.

### Bad Neustadt an der Saale

BY, 15.434 Einwohner · Plan von 2025 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/096730114114/926b6f42-c917-46b0-8b3f-237cf3253d31)

| Wärmebedarf (Nutzwärme) (S. 117) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 316 | 286 | 261 | 242 |
| Gas, Öl, Kohle | 92% | 72% | 39% | 0% |
| Wärmenetze | 1% | 3% | 7% | 12% |
| Wärmepumpen und Strom | 1% | 19% | 41% | 67% |

Hinweis: ohne öffentliche Einrichtungen.

### Lohr am Main

BY, 14.996 Einwohner · Plan von 2026 · Zieljahr 2040 · [Zwischenergebnis, PDF](https://www.lohr.de/api/media/file/_Projektdoumentation_Zielszenario.pdf)

| Endenergie, bei Wärmepumpen nur der Strom (S. 22) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 275 | 205 | 140 | 85 |
| Gas, Öl, Kohle | 76% | 69% | 49% | 0% |
| Wärmenetze | 0% | 4% | 11% | 27% |
| Wärmepumpen und Strom | 0% | 11% | 30% | 73% |

Hinweis: Zwischenergebnis, Szenario Wärmenetz.

- **Zu beachten:** Öffentlich ist nur ein Zwischenergebnis, noch nicht der ganze Plan. (S. 22)

### Karlstadt

BY, 14.739 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/096770148148/749ef3e7-1e64-4f91-82ba-efa1d1c72822)

| Wärmebedarf (Nutzwärme) (S. 78) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 151 | 143 | 135 | 126 |
| Gas, Öl, Kohle | 85% | 72% | 44% | 0% |
| Wärmenetze | 2% | 4% | 10% | 19% |
| Wärmepumpen und Strom | 3% | 12% | 30% | 59% |

Endenergie nach Sektoren (S. 18), 971 GWh: Haushalte 102,6 GWh, Gewerbe 34,5 GWh, Industrie 827,4 GWh, Öffentliche Gebäude 6,5 GWh. Mit Industrie; das Diagramm zum Heizungsmix lässt sie weg.

- **Abwärme und Quellen:** Aus der Industrie sind 36.828 MWh Abwärme im Jahr gemeldet. (S. 62)

### Haßfurt

BY, 13.867 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/096740147147/c0d569fb-680f-47bc-ab98-376712089f03)

| Endenergie mit Umweltwärme (S. 160, 162) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 162 | 151 | 148 | 142 | 140 |
| Gas, Öl, Kohle | 76% | 39% | 4% | 0% | 0% |
| Wärmenetze | 11% | 11% | 24% | 24% | 24% |
| Wärmepumpen und Strom | 3% | 21% | 29% | 33% | 33% |

Endenergie nach Sektoren (S. 69): Haushalte 73,4%, Gewerbe 25,8%, Andere 0,8%.

### Ochsenfurt

BY, 11.219 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://www.ochsenfurt.de/fileadmin/Dateien/Bauplatzverwaltung/Dokumente/Wirtschaft_und_Stadtentwicklung/Bauverw/Kommunale_W%C3%A4rmeplanung/260603_Abschlussbericht_verkleinert.pdf)

| Endenergie mit Umweltwärme (S. 154, 156) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 160 | 151 | 150 | 148 | 144 |
| Gas, Öl, Kohle | 71% | 42% | 10% | 0% | 0% |
| Wärmenetze | 17% | 17% | 24% | 25% | 26% |
| Wärmepumpen und Strom | 1% | 25% | 39% | 41% | 37% |

Endenergie nach Sektoren (S. 84): Haushalte 73,8%, Gewerbe 23,7%, Andere 2,5%. Ohne Prozesswärme der Industrie.

### Hammelburg

BY, 10.694 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/096720127127/cfca79cb-760d-4e8a-ba54-9c712725b0c7)

| Endenergie mit Umweltwärme (S. 81) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 141 | 141 | 141 | 146 | 147 |
| Gas, Öl, Kohle | 86% | 79% | 55% | 26% | 0% |
| Wärmenetze | 0% | 0% | 11% | 22% | 21% |
| Wärmepumpen und Strom | 0% | 6% | 18% | 34% | 56% |

### Erlenbach am Main

BY, 9.717 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/096760122122/b60c526e-e450-4d87-9147-3eb74b070a33)

| Wärmebedarf (Nutzwärme) (S. 94) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 82 | 80 | 79 | 78 |
| Gas, Öl, Kohle | 95% | 95% | 8% | 0% |
| Wärmenetze | 1% | 1% | 4% | 13% |
| Wärmepumpen und Strom | 4% | 4% | 12% | 33% |

Hinweis: Szenario A des Plans. „Andere“ enthält 2040 36 GWh Wasserstoff.

Wärmebedarf nach Sektoren (S. 21), 84,3 GWh: Haushalte 65,1 GWh, Gewerbe 15,9 GWh, Öffentliche Gebäude 3,3 GWh.

- **Zu beachten:** Szenario A setzt 2035 auf 58,73 GWh Wasserstoff. (S. 94)

### Miltenberg

BY, 9.351 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/096760139139/ed2e03e7-1089-45c1-89ee-3a655df3f95d)

| Wärmebedarf (Nutzwärme) (S. 100) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 121 | 113 | 105 | 97 | 91 |
| Gas, Öl, Kohle | 77% | 63% | 41% | 16% | 0% |
| Wärmenetze | 4% | 6% | 14% | 20% | 21% |
| Wärmepumpen und Strom | 7% | 15% | 24% | 35% | 45% |

Hinweis: ohne Industrie.

Wärmebedarf nach Sektoren (S. 33): Haushalte 60,3%, Gewerbe 38,3%, Öffentliche Gebäude 1,4%. Ohne Industrie.

- **Abwärme und Quellen:** Eine Quelle liefert ganzjährig rund 86.000 MWh Abwärme mit 70 °C oder mehr. (S. 89)
- **Stromnetz:** Das Stromnetz kann laut Plan für mehr Wärmepumpen ausgebaut werden. (S. 66)

### Obernburg am Main

BY, 8.575 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://www.obernburg.de/media/101515/endbericht_kwp_stadt-obernburg-am-main_final.pdf)

| Wärmebedarf (Nutzwärme) (S. 98) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 93 | 90 | 89 | 88 |
| Gas, Öl, Kohle | 92% | 91% | 6% | 0% |
| Wärmenetze | 0% | 1% | 4% | 7% |
| Wärmepumpen und Strom | 4% | 5% | 13% | 36% |

Hinweis: Szenario A des Plans. „Andere“ enthält 2040 46 GWh Wasserstoff.

Wärmebedarf nach Sektoren (S. 19): Haushalte 72%, Gewerbe 20%, Öffentliche Gebäude 8%.

- **Zu beachten:** Szenario A setzt 2035 auf 66,40 GWh Wasserstoff. (S. 98)

### Münnerstadt

BY, 7.577 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/096720135135/60574593-c80a-40f3-8540-b21aa3de07b3)

| Endenergie mit Umweltwärme (S. 136, 138) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 101 | 94 | 90 | 90 | 87 |
| Gas, Öl, Kohle | 83% | 41% | 8% | 0% | 0% |
| Wärmenetze | 0% | 11% | 23% | 32% | 32% |
| Wärmepumpen und Strom | 0% | 24% | 34% | 34% | 34% |

Endenergie nach Sektoren (S. 60): Haushalte 80,1%, Gewerbe 17%, Andere 2,9%. Ohne Prozesswärme der Industrie.

### Dettelbach

BY, 6.866 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/096750117117/dbc2c5d3-1127-471e-8791-355bcb699722)

| Endenergie mit Umweltwärme (S. 131, 133) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 101 | 92 | 90 | 88 | 84 |
| Gas, Öl, Kohle | 78% | 39% | 7% | 0% | 0% |
| Wärmenetze | 6% | 12% | 28% | 41% | 41% |
| Wärmepumpen und Strom | 0% | 26% | 40% | 45% | 45% |

Endenergie nach Sektoren (S. 58): Haushalte 34%, Gewerbe 33%, Industrie 26%, Andere 7%.

### Zeil am Main

BY, 5.540 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/096740221221/ea91ac0d-db80-4480-91cb-2e9e89d0da4b)

| Endenergie mit Umweltwärme (S. 92, 94) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 67 | 62 | 60 | 58 | 56 |
| Gas, Öl, Kohle | 75% | 54% | 38% | 24% | 0% |
| Wärmenetze | 0% | 9% | 17% | 21% | 40% |

Hinweis: Wärmenetze sind nicht nach Energieträgern getrennt.

Endenergie nach Sektoren (S. 39): Haushalte 77%, Gewerbe und Industrie zusammen 20%, Öffentliche Gebäude 3%.

### Eltmann

BY, 5.311 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/096740133133/009a91fb-7c85-42da-a232-2e03f6644be5)

| Endenergie mit Umweltwärme (S. 132, 134) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 71 | 69 | 68 | 67 | 66 |
| Gas, Öl, Kohle | 77% | 43% | 16% | 0% | 0% |
| Wärmenetze | 5% | 13% | 20% | 28% | 35% |
| Wärmepumpen und Strom | 4% | 22% | 26% | 31% | 27% |

### Hofheim in Unterfranken

BY, 5.125 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/096745612149/c4d6b4af-bbc7-44fc-a057-84dd7072c763)

| Endenergie mit Umweltwärme (S. 128, 130) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 66 | 62 | 60 | 58 | 56 |
| Gas, Öl, Kohle | 77% | 34% | 8% | 0% | 0% |
| Wärmenetze | 5% | 20% | 29% | 29% | 29% |
| Wärmepumpen und Strom | 3% | 21% | 30% | 34% | 33% |

Endenergie nach Sektoren (S. 61): Haushalte 74,9%, Gewerbe und Industrie zusammen 23,8%, Andere 1,3%.

### Iphofen

BY, 4.768 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/096755616139/27a2b5ca-77dd-4f43-ab1f-4c52aa4d065f)

| Endenergie mit Umweltwärme (S. 126, 128) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 71 | 67 | 65 | 62 | 60 |
| Gas, Öl, Kohle | 75% | 45% | 20% | 0% | 0% |
| Wärmenetze | 6% | 9% | 18% | 25% | 25% |
| Wärmepumpen und Strom | 2% | 25% | 40% | 52% | 52% |

Endenergie nach Sektoren (S. 68): Haushalte 64,2%, Gewerbe und Industrie zusammen 34,2%, Andere 1,6%.

### Eibelstadt

BY, 3.091 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://www.eibelstadt.de/_Resources/Persistent/b/d/0/8/bd08c0ac523a66e1659d4bf5be43dca02a04765c/261030%20KWP%20Eibelstadt%20Bericht%20E25013.pdf)

| Wärmebedarf (Nutzwärme) (S. 99) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 33 | 29 | 28 | 27 | 26 |
| Gas, Öl, Kohle | 69% | 52% | 36% | 28% | 0% |

- **Kosten:** Der Ausbau der Wärmenetze kostet 0,2 Mio. € pro Jahr für 0,1 km neue Leitungen. (S. 102)
- **Abwärme und Quellen:** Der Main könnte rund 6.874 MWh Wärme im Jahr liefern. (S. 47)

### Rieneck

BY, 1.868 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/096770177177/e0caaf2d-05e9-46d9-bef9-4c1cd8103658)

| Wärmebedarf (Nutzwärme) (S. 79, 81) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 27 | 26 | 25 | 24 | 23 |
| Gas, Öl, Kohle | 62% | 56% | 17% | 8% | 0% |
| Wärmenetze | 0% | 0% | 33% | 34% | 36% |

Wärmebedarf nach Sektoren (S. 33): Haushalte 94,4%, Gewerbe 3,9%, Öffentliche Gebäude 1,7%.

### Ohne auswertbaren Plan

- **Der Plan ist noch in Arbeit:** Schweinfurt, [Alzenau](https://www.alzenau.de/Quicknavigation/Hilfe/Alzenau-startet-die-Kommunale-W%C3%A4rmeplanung.php?object=tx,2413.7364.1), Volkach, Arnstein, Gerolzhofen, [Bad Königshofen im Grabfeld](https://bad-koenigshofen.de/aushang/eignungspruefung-nach-waermeplanungsgesetz-%c2%a713-abs-4/), Mellrichstadt, Wörth am Main, Bischofsheim in der Rhön, Amorbach, Marktbreit, Marktsteft, Stadtprozelten, Aub, Rothenfels
- **Laut dena fertig, Dokument nicht gefunden:** [Marktheidenfeld](https://www.stadt-marktheidenfeld.de/starkes-interesse-an-der-kommunalen-waermeplanung/), [Bad Brückenau](https://www.bad-brueckenau.de/bekanntmachungen/buergerinfoveranstaltung-zur-kommunalen-waermeplanung-id_1121/)
- **Laut dena fertig, öffentlich ist nur ein Zwischenstand:** [Gemünden am Main](https://www.stadt-gemuenden.de/neuigkeiten/aktueller-stand-zur-waermeplanung-in-gemuenden-amain/)
- **Keinen Plan gefunden:** Ebern, Klingenberg am Main, Königsberg in Bayern, Ostheim vor der Rhön, Prichsenstadt, Mainbernheim, Fladungen, Röttingen

## Mittelfranken

### Schwabach

BY, 40.835 Einwohner · Plan von 2025 · Zieljahr 2040 · [PDF](https://www.schwabach.de/images/referate/referat_5/Klimaschutz/Downloads/Abschlussbericht_KWP_webreduziert.pdf)

| Endenergie, bei Wärmepumpen nur der Strom (S. 88, 89) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 412 | 331 | 273 | 224 |
| Gas, Öl, Kohle | 88% | 60% | 32% | 0% |
| Wärmenetze | – | – | – | 43% |
| Wärmepumpen und Strom | – | – | – | 20% |

Endenergie nach Sektoren (S. 22-23): Haushalte 77,5%, Gewerbe 9,6%, Industrie 7,7%, Öffentliche Gebäude 5,3%.

### Zirndorf

BY, 26.243 Einwohner · Plan von 2024 · [PDF mit Link zur interaktiven Seite](https://datenraum-waermeplanung.de/public/v1/waermeplan/095730134134/480d8095-3aed-4f9b-b182-fd2c178b0624)

Der Plan selbst ist eine interaktive Internetseite mit 145 MB, die PDF verweist nur darauf. Die Werte stehen auf dieser Seite, ohne Seitenzahl.

- **Heute:** Wärme braucht 242 GWh im Jahr (2021), 41% der gesamten Energie.
- **Gebäude:** Der Wärmebedarf sinkt bis 2045 um 19%.
- **Wärmenetze:** Wo sich ein Wärmenetz lohnt, sollen 80% der Gebäude angeschlossen sein.

### Lauf an der Pegnitz

BY, 26.106 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/095740138138/d1648fd5-3fc1-4a86-864b-7b2c877212bd)

| Endenergie mit Umweltwärme (S. 77) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 297 | 271 | 255 | 227 | 207 |
| Gas, Öl, Kohle | 88% | 66% | 53% | 15% | 0% |
| Wärmenetze | 4% | 4% | 6% | 9% | 11% |
| Wärmepumpen und Strom | 0% | 22% | 29% | 53% | 63% |

Hinweis: Klimaschutz-Szenario des Plans.

Wärmebedarf nach Sektoren (S. 26), 297 GWh: Haushalte 60%, Gewerbe und Industrie zusammen 40%. „Gewerbe und Industrie“ enthält auch öffentliche Gebäude.

### Roth

BY, 25.458 Einwohner · Plan von 2026 · Zieljahr 2045 · [Entwurf, PDF](https://www.stadt-roth.de/fileadmin/Website_2024/Bilder/Umwelt_Mobilit%C3%A4t/Energie/entwurf_abschlussbericht_kwp_roth_091226.pdf)

| Endenergie, bei Wärmepumpen nur der Strom (S. 95) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 300 | 282 | 229 | 185 | 105 |
| Gas, Öl, Kohle | 83% | 62% | 48% | 32% | 0% |
| Wärmenetze | 1% | 6% | 13% | 19% | 35% |
| Wärmepumpen und Strom | 4% | 9% | 16% | 26% | 56% |

Endenergie nach Sektoren (S. 31): Haushalte 68,9%, Gewerbe 11,1%, Industrie 12,1%, Öffentliche Gebäude 8%.

- **Abwärme und Quellen:** Rund 9 GWh Abwärme im Jahr an sechs Standorten. (S. 60)

### Herzogenaurach

BY, 24.237 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/095720132132/9d95c124-4d5e-40c9-8eac-0913ed9bf954)

| Wärmebedarf (Nutzwärme) (S. 137) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 345 | 323 | 300 | 284 |
| Gas, Öl, Kohle | 79% | 50% | 1% | 0% |
| Wärmenetze | 9% | 23% | 34% | 37% |
| Wärmepumpen und Strom | 3% | 11% | 13% | 12% |

Hinweis: Szenario 1 des Plans, ohne öffentliche Einrichtungen.

### Weißenburg in Bayern

BY, 18.345 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/095770177177/66017e8d-b752-4273-9ad6-7151d60f3acb)

| Endenergie mit Umweltwärme (S. 146, 147) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 260 | 241 | 233 | 224 | 214 |
| Gas, Öl, Kohle | 86% | 52% | 15% | 6% | 0% |
| Wärmenetze | 4% | 24% | 32% | 35% | 35% |
| Wärmepumpen und Strom | 6% | 18% | 33% | 33% | 34% |

Endenergie nach Sektoren (S. 73): Haushalte 61%, Gewerbe und Industrie zusammen 37,7%, Andere 1,3%.

- **Abwärme und Quellen:** Die Kläranlage könnte rund 9 GWh Wärme im Jahr liefern. (S. 131)

### Altdorf bei Nürnberg

BY, 15.478 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/095740112112/2b6cf786-d685-4a6d-91f0-727da6230a26)

| Wärmebedarf (Nutzwärme) (S. 82) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 177 | 161 | 153 | 149 | 148 |
| Gas, Öl, Kohle | 70% | 49% | 30% | 6% | 0% |
| Wärmenetze | 5% | 12% | 20% | 35% | 35% |
| Wärmepumpen und Strom | 12% | 25% | 33% | 40% | 45% |

### Stein

BY, 14.866 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/095730127127/38738d4f-2ccd-46dc-a338-d9bf1aeca25a)

| Endenergie mit Umweltwärme (S. 121, 123) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 160 | 145 | 141 | 141 | 134 |
| Gas, Öl, Kohle | 83% | 40% | 8% | 0% | 0% |
| Wärmenetze | 11% | 13% | 21% | 35% | 36% |
| Wärmepumpen und Strom | 0% | 19% | 32% | 31% | 30% |

Endenergie nach Sektoren (S. 68): Haushalte 70,2%, Gewerbe und Industrie zusammen 28,5%, Andere 1,3%.

### Hilpoltstein

BY, 13.654 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/095760127127/34436e30-8e13-477f-a2be-23a50402bf24)

| Wärmebedarf (Nutzwärme) (S. 84) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 181 | 170 | 160 | 150 | 142 |
| Gas, Öl, Kohle | 74% | 64% | 52% | 39% | 28% |
| Wärmenetze | 2% | 5% | 9% | 10% | 12% |
| Wärmepumpen und Strom | 4% | 12% | 19% | 28% | 36% |

Wärmebedarf nach Sektoren (S. 37): Haushalte 67,2%, Gewerbe 21,2%, Industrie 10,3%, Öffentliche Gebäude 1,3%.

- **Zu beachten:** Das Diagramm zeigt auch für 2045 noch Gas und Öl. (S. 84)

### Neustadt an der Aisch

BY, 13.294 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/095750153153/1c19d35a-5c39-4c85-b9c1-4f12e930230e)

| Endenergie mit Umweltwärme (S. 57) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 163 | 162 | 167 | 170 | 184 |
| Gas, Öl, Kohle | 82% | 74% | 50% | 28% | 0% |
| Wärmenetze | 2% | 3% | 15% | 20% | 27% |
| Wärmepumpen und Strom | 4% | 9% | 21% | 35% | 53% |

### Treuchtlingen

BY, 13.159 Einwohner · Plan von 2025 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/095770173173/540b1b27-44e8-4d4b-826b-98c811e35457)

| Endenergie, bei Wärmepumpen nur der Strom (S. 74) | heute | 2030 | 2040 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 208 | 177 | 135 |
| Gas, Öl, Kohle | 63% | 55% | 0% |
| Wärmenetze | 2% | 21% | 45% |
| Wärmepumpen und Strom | 1% | 2% | 5% |

Hinweis: Gas im Jahr 2040 laut Plan Biomethan.

Wärmebedarf nach Sektoren (S. 22), 182 GWh: Haushalte 83,4%, Gewerbe 2%, Industrie 9,5%, Öffentliche Gebäude 5,1%.

### Röthenbach an der Pegnitz

BY, 12.529 Einwohner · Plan von 2025 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/095740152152/0c91760a-5987-4e0c-89a6-0e35301cc047)

| Wärmebedarf (Nutzwärme) (S. 89) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 166 | 154 | 142 | 133 |
| Gas, Öl, Kohle | 93% | 67% | 36% | 0% |
| Wärmenetze | 1% | 11% | 13% | 19% |
| Wärmepumpen und Strom | 2% | 14% | 37% | 59% |

Hinweis: ohne öffentliche Einrichtungen.

### Hersbruck

BY, 12.346 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/095740132132/40b7a5a7-07d3-41b9-be33-b635aca73933)

| Endenergie mit Umweltwärme (S. 141, 143) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 142 | 132 | 131 | 127 | 124 |
| Gas, Öl, Kohle | 87% | 49% | 11% | 0% | 0% |
| Wärmenetze | 9% | 18% | 34% | 36% | 36% |
| Wärmepumpen und Strom | 0% | 18% | 31% | 37% | 37% |

Endenergie nach Sektoren (S. 74): Haushalte 71,2%, Gewerbe 23,8%, Andere 5%. Ohne Prozesswärme der Industrie.

- **Abwärme und Quellen:** Die Kläranlage könnte 14,8 GWh Wärme liefern, 10,5% des Verbrauchs. (S. 111)

### Langenzenn

BY, 10.438 Einwohner · Plan von 2025 · Zieljahr 2040 · [PDF](https://www.langenzenn.de/fileadmin/Dateien/Dateien/3_Leben_Wohnen/Bauen/Kommunale_W%C3%A4rmeplanung/Gesamtbericht_kWP.pdf)

| Wärmebedarf (Nutzwärme) (S. 148) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 151 | 143 | 137 | 132 |
| Gas, Öl, Kohle | 83% | 66% | 45% | 0% |
| Wärmenetze | 0% | 3% | 7% | 13% |
| Wärmepumpen und Strom | 4% | 13% | 27% | 42% |

Hinweis: aus den Teilwerten der Verbrauchergruppen zusammengerechnet.

- **Stromnetz:** Der Plan weist auf Engpässe im Stromnetz hin. (S. 109)

### Herrieden

BY, 8.295 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/095710166166/9a430751-9e37-4cea-a82e-53c26a0e2b35)

| Endenergie, bei Wärmepumpen nur der Strom (S. 105) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 178 | 163 | 151 | 131 | 110 |
| Gas, Öl, Kohle | 55% | 45% | 36% | 23% | 0% |
| Wärmenetze | 10% | 15% | 19% | 22% | 25% |
| Wärmepumpen und Strom | 1% | 1% | 2% | 5% | 10% |

Wärmebedarf nach Sektoren (S. 34), 161,2 GWh: Haushalte 106,9 GWh, Gewerbe 27,3 GWh, Industrie 24,4 GWh, Öffentliche Gebäude 2,7 GWh. „Gewerbe“ enthält auch Sonstige.

### Greding

BY, 7.154 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/095760122122/6197588b-1515-401c-ab19-c3cc1eca7178)

| Endenergie mit Umweltwärme (S. 133, 134) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 66 | 61 | 60 | 57 | 55 |
| Gas, Öl, Kohle | 88% | 43% | 10% | 0% | 0% |
| Wärmenetze | 2% | 13% | 26% | 30% | 30% |
| Wärmepumpen und Strom | 3% | 26% | 38% | 42% | 42% |

Endenergie nach Sektoren (S. 75): Haushalte 58%, Gewerbe und Industrie zusammen 12%, Andere 30%.

### Leutershausen

BY, 5.570 Einwohner · Plan von 2025 · Zieljahr 2045 · [Entwurf, PDF](https://www.leutershausen.de/wirtschaft-bauen-klima-umweltschutz/klima-umweltschutz/energiewende/kommunale-waermeplanung-kwp/entwurf-waermeplan-leutershausen-v1.pdf)

| Wärmebedarf (Nutzwärme) (S. 148) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 91 | 86 | 82 | 79 | 77 |
| Gas, Öl, Kohle | 50% | 39% | 23% | 8% | 0% |
| Wärmenetze | 16% | 23% | 23% | 31% | 31% |
| Wärmepumpen und Strom | 3% | 7% | 26% | 35% | 50% |

Hinweis: aus den Teilwerten der Verbrauchergruppen zusammengerechnet.

### Spalt

BY, 5.196 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/095760147147/2a374e20-f51b-4128-9608-681c7d80e3f5)

| Endenergie mit Umweltwärme (S. 111, 113) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 64 | 61 | 59 | 57 | 55 |
| Gas, Öl, Kohle | 75% | 33% | 9% | 0% | 0% |
| Wärmenetze | 6% | 25% | 25% | 41% | 41% |
| Wärmepumpen und Strom | 2% | 29% | 46% | 42% | 41% |

Endenergie nach Sektoren (S. 47): Haushalte 88,4%, Gewerbe 10,7%, Andere 0,9%.

### Wolframs-Eschenbach

BY, 3.282 Einwohner · Jahr des Plans unbekannt · [PDF, nicht ausgewertet](https://www.wolframs-eschenbach.de/download.php?file=BerichtKWPWolframsEschenbach.pdf)

Nicht ausgewertet: Die Seite lehnt automatische Abrufe ab.

### Ohne auswertbaren Plan

- **Der Plan ist noch in Arbeit:** Ansbach, Oberasbach, [Gunzenhausen](https://www.gunzenhausen.de/waermeplanung.html), Höchstadt an der Aisch, Feuchtwangen, Bad Windsheim, Dinkelsbühl, Heilsbronn, Baiersdorf, Pappenheim, Burgbernheim, Merkendorf, [Schillingsfürst](https://www.schillingsfuerst.de/leben-wohnen/klima-umwelt-energie/kommunale-waermeplanung), Ornbau, Velden
- **Laut dena fertig, Dokument nicht gefunden:** Rothenburg ob der Tauber, [Uffenheim](https://www.uffenheim.de/unsere-stadt/umwelt-und-naturschutz/kommunale-waermeplanung), [Heideck](https://www.heideck.de/kommunalewaermeplanung/), Scheinfeld
- **Keinen Plan gefunden:** Wassertrüdingen, Windsbach, Abenberg, Ellingen

## Schwaben

### Kempten (Allgäu)

BY, 67.645 Einwohner · Plan von 2025 · Zieljahr 2035 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/097630000000/4577b3e4-f5f6-4cce-98e6-c679d4bb02e6)

| Endenergie, bei Wärmepumpen nur der Strom (S. 90) | heute | 2030 | 2035 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 840 | 570 | 474 |
| Gas, Öl, Kohle | 68% | 26% | 0% |
| Wärmenetze | 25% | 51% | 63% |
| Wärmepumpen und Strom | 2% | 7% | 12% |

Wärmebedarf nach Sektoren (S. 23-24), 746 GWh: Haushalte 52,9%, Gewerbe 2,6%, Industrie 36,9%, Öffentliche Gebäude 7,6%.

### Neu-Ulm

BY, 62.641 Einwohner · Plan von 2025 · Zieljahr 2040 · [Seite der Stadt mit PDF](https://nu.neu-ulm.de/buerger-service/leben-in-neu-ulm/umwelt-natur/energie-klimaschutz/kommunaler-waermeplan)

| Endenergie mit Umweltwärme (S. 47) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.269 | 1.185 | 1.109 | 996 |
| Gas, Öl, Kohle | 79% | 51% | 27% | 0% |
| Wärmenetze | 7% | 13% | 20% | 28% |
| Wärmepumpen und Strom | 5% | 20% | 32% | 41% |

Endenergie nach Sektoren (S. 25): Haushalte 59%, Gewerbe und Industrie zusammen 40%, Öffentliche Gebäude 1%.

- **Abwärme und Quellen:** 172 GWh Abwärme im Jahr wären nutzbar. (S. 57)

### Memmingen

BY, 44.192 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/097640000000/ac1ab4a7-4127-4e65-9560-d75bf6516336)

| Endenergie mit Umweltwärme (S. 62) | heute | 2040 |
| --- | ---: | ---: |
| Gesamt in GWh | 550 | 540 |
| Gas, Öl, Kohle | 82% | 7% |
| Wärmenetze | 4% | 46% |
| Wärmepumpen und Strom | 5% | 46% |

Hinweis: konventionelles Szenario; 2040 bleiben Gasheizungen.

### Friedberg

BY, 29.953 Einwohner · Plan von 2024 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/097710130130/a2d0d5cc-10b3-4413-9da2-4b2dbb3b7b08)

| Endenergie, bei Wärmepumpen nur der Strom (S. 61) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 415 | 287 | 226 | 178 |
| Gas, Öl, Kohle | 87% | 58% | 34% | 0% |
| Wärmenetze | 1% | 23% | 39% | 62% |
| Wärmepumpen und Strom | 5% | 13% | 18% | 25% |

Wärmebedarf nach Sektoren (S. 33), 360 GWh: Haushalte 70,7%, Gewerbe 9,4%, Industrie 15,6%, Öffentliche Gebäude 4,3%.

### Königsbrunn

BY, 27.879 Einwohner · Plan von 2025 · Zieljahr 2040 · [Gemeinsamer Plan mehrerer Kommunen, PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/097720163163/77a74387-2a62-4ed6-8f95-d182d8cc898d)

| Endenergie mit Umweltwärme (S. 68) | heute | 2030 | 2040 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 1.413 | 1.258 | 1.086 |
| Gas, Öl, Kohle | 86% | 39% | 0% |
| Wärmepumpen und Strom | 3% | 43% | 56% |

Hinweis: gemeinsame Bilanz aller 17 Kommunen des Plans.

- **Kosten:** Gemeinsamer Plan von 17 Kommunen; Investitionen rund 325 Mio. €. (S. 65)

### Senden

BY, 23.641 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://www.stadt-senden.de/fileadmin/Dateien/Cross7/Startseite/Wirtschaft_&_Bau/Energie_&_Umwelt/Kommunale_Warmeplanung/AQ2026_10_01_Kommunaler_Warmeplan_Stadt_Senden.pdf)

| Endenergie mit Umweltwärme (S. 38) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 282 | 266 | 250 | 237 | 223 |
| Gas, Öl, Kohle | 90% | 67% | 42% | 17% | 0% |
| Wärmenetze | 3% | 9% | 12% | 15% | 22% |
| Wärmepumpen und Strom | 2% | 15% | 34% | 50% | 55% |

Endenergie nach Sektoren (S. 15), 283 GWh: Haushalte 202 GWh, Gewerbe und Industrie zusammen 78 GWh, Öffentliche Gebäude 3,3 GWh.

### Gersthofen

BY, 23.427 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://gersthofen.de/wp-content/uploads/2026/02/Abschlussbericht-KWP-Gersthofen-FINAL.pdf)

| Endenergie mit Umweltwärme (S. 90) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 610 | 580 | 550 | 520 | 520 |
| Gas, Öl, Kohle | 47% | 40% | 17% | 0% | 0% |
| Wärmenetze | 52% | 56% | 62% | 68% | 68% |
| Wärmepumpen und Strom | 0% | 3% | 5% | 7% | 7% |

Hinweis: Zu den Wärmenetzen zählt der Plan auch die Reststoffe, die im Industriepark Dampf erzeugen, heute rund 305 GWh.

Endenergie nach Sektoren (S. 35): Haushalte 118 GWh, Gewerbe und Industrie zusammen 460 GWh, Öffentliche Gebäude 12 GWh, Andere 21 GWh. Rund 305 GWh bei Gewerbe und Industrie sind Reststoffe (vor allem aufbereiteter Abfall), die im Industriepark Dampf erzeugen. Der Strom der Chlor-Alkali-Elektrolyse dort zählt nicht mit. „Andere“ sind Gebäude mit gemischter Nutzung.

- **Abwärme und Quellen:** Drei Kläranlagen könnten etwa 20, 10 und 30 GWh Wärme im Jahr liefern. (S. 62)

### Sonthofen

BY, 21.734 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/097800139139/6caa4861-5307-47b5-90f7-356bcd46db37)

| Wärmebedarf (Nutzwärme) (S. 80) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 195 | 184 | 176 | 169 |
| Gas, Öl, Kohle | 79% | 67% | 41% | 1% |
| Wärmenetze | 9% | 13% | 19% | 30% |
| Wärmepumpen und Strom | 3% | 11% | 27% | 51% |

Endenergie nach Sektoren (S. 17), 227 GWh: Haushalte 60%, Gewerbe 39%, Öffentliche Gebäude 1%.

### Günzburg

BY, 21.423 Einwohner · Plan von 2024 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/097740135135/d602090c-2ec9-4835-927a-78b22bee2f51)

| Endenergie mit Umweltwärme (S. 84) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 377 | 347 | 337 | 327 | 317 |
| Gas, Öl, Kohle | 86% | 64% | 41% | 20% | 0% |
| Wärmenetze | 8% | 12% | 14% | 19% | 22% |
| Wärmepumpen und Strom | 2% | 19% | 33% | 45% | 56% |

### Nördlingen

BY, 20.352 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/097790194194/332d6bc0-a5fc-425f-bd09-2c719e37ed77)

| Endenergie, bei Wärmepumpen nur der Strom (S. 101) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 320 | 349 | 314 | 290 | 270 |
| Gas, Öl, Kohle | 83% | 76% | 63% | 46% | 0% |
| Wärmenetze | 6% | 7% | 9% | 17% | 23% |
| Wärmepumpen und Strom | 1% | 7% | 15% | 21% | 28% |

### Donauwörth

BY, 19.990 Einwohner · Plan von 2025 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/097790131131/d308849c-49cc-4ff7-9993-6307cf4db183)

| Endenergie, bei Wärmepumpen nur der Strom (S. 48) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 327 | 224 | 178 | 140 |
| Gas, Öl, Kohle | 92% | 54% | 27% | 0% |
| Wärmenetze | – | – | – | 65% |
| Wärmepumpen und Strom | – | 10% | 18% | 28% |

### Marktoberdorf

BY, 18.617 Einwohner · Plan von 2025 · Zieljahr 2045 · [Entwurf, PDF](https://www.marktoberdorf.de/allgemein/Anlage-Kommunale-Waermeplanung.pdf)

| Endenergie mit Umweltwärme (S. 86) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 474 | 439 | 416 | 394 | 372 |
| Gas, Öl, Kohle | 96% | 78% | 49% | 25% | 0% |
| Wärmenetze | 4% | 5% | 8% | 10% | 10% |
| Wärmepumpen und Strom | 0% | 9% | 25% | 38% | 53% |

Endenergie nach Sektoren (S. 28-29): Haushalte 43,2%, Gewerbe und Industrie zusammen 51,3%, Öffentliche Gebäude 5,5%.

- **Kosten:** Die Wärmewende kostet bis 2045 rund 799 Mio. €. (S. 10)

### Illertissen

BY, 18.433 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/097750129129/d842e658-c88f-4800-8422-9a9c4bd99e9b)

| Wärmebedarf (Nutzwärme) (S. 204) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 157 | 153 | 150 | 148 |
| Gas, Öl, Kohle | 79% | 66% | 25% | 0% |
| Wärmenetze | 1% | 1% | 1% | 1% |
| Wärmepumpen und Strom | 15% | 24% | 42% | 71% |

Hinweis: Szenario A des Plans.

- **Abwärme und Quellen:** Gemeldet sind 17.325 MWh Abwärme. (S. 155)

### Bobingen

BY, 17.905 Einwohner · Plan von 2025 · Zieljahr 2040 · [Gemeinsamer Plan mehrerer Kommunen, PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/097720125125/39c5c0d8-b462-4ca0-9fd7-e8f7296a815c)

| Endenergie mit Umweltwärme (S. 66) | heute | 2030 | 2040 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 1.413 | 1.258 | 1.086 |
| Gas, Öl, Kohle | 86% | 39% | 0% |
| Wärmepumpen und Strom | 3% | 43% | 56% |

Hinweis: gemeinsame Bilanz aller 17 Kommunen des Plans.

- **Kosten:** Gemeinsamer Plan von 17 Kommunen; Investitionen rund 325 Mio. €. (S. 63)

### Stadtbergen

BY, 15.649 Einwohner · Plan von 2024 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/097720202202/8f91f5e6-fd3d-4a26-ac7d-b0d3089a459c)

| Endenergie, bei Wärmepumpen nur der Strom (S. 69) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 141 | 95 | 71 | 55 |
| Gas, Öl, Kohle | 90% | 63% | 30% | 0% |
| Wärmepumpen und Strom | 2% | – | – | – |

Wärmebedarf nach Sektoren (S. 27), 123 GWh: Haushalte 84,9%, Gewerbe 7,4%, Industrie 2,9%, Öffentliche Gebäude 4,8%.

### Füssen

BY, 15.287 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/097770129129/668100e5-d1d1-4a07-a033-0fda8db71309)

| Endenergie mit Umweltwärme (S. 84, 85) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 185 | 175 | 168 | 162 | 162 |
| Gas, Öl, Kohle | 88% | 63% | 44% | 23% | 0% |
| Wärmenetze | 0% | 0% | 8% | 11% | 13% |

Hinweis: Wärmenetze sind nicht nach Energieträgern getrennt.

Endenergie nach Sektoren (S. 34): Haushalte 72,2%, Gewerbe und Industrie zusammen 26,3%, Öffentliche Gebäude 1,5%.

### Schwabmünchen

BY, 15.277 Einwohner · Plan von 2025 · Zieljahr 2040 · [Gemeinsamer Plan mehrerer Kommunen, PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/097720200200/db751d43-a58b-4c23-8f2a-1f242be7d2b3)

| Endenergie mit Umweltwärme (S. 69) | heute | 2030 | 2040 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 1.413 | 1.258 | 1.086 |
| Gas, Öl, Kohle | 86% | 39% | 0% |
| Wärmepumpen und Strom | 3% | 43% | 56% |

Hinweis: gemeinsame Bilanz aller 17 Kommunen des Plans.

- **Kosten:** Gemeinsamer Plan von 17 Kommunen; Investitionen rund 325 Mio. €. (S. 66)

### Immenstadt im Allgäu

BY, 14.391 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/097800124124/a85efca4-2ad7-43eb-8f70-3ace59f6c639)

| Wärmebedarf (Nutzwärme) (S. 85) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 166 | 158 | 152 | 147 |
| Gas, Öl, Kohle | 78% | 66% | 40% | 1% |
| Wärmenetze | 6% | 8% | 14% | 23% |
| Wärmepumpen und Strom | 3% | 11% | 28% | 54% |

- **Abwärme und Quellen:** Insgesamt 14,6 GWh Abwärme, davon rund 5,4 GWh aus der größten Quelle. (S. 64)

### Weißenhorn

BY, 14.186 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://www.weissenhorn.de/fileadmin/Dateien/Bauen/W%C3%A4rmeplanung/2026-03-10_KWP_Weissenhorn_Endbericht.pdf)

| Endenergie, bei Wärmepumpen nur der Strom (S. 68) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 367 | 349 | 331 | 312 | 294 |
| Gas, Öl, Kohle | 68% | 55% | 33% | 12% | 0% |
| Wärmenetze | 12% | 16% | 21% | 27% | 33% |
| Wärmepumpen und Strom | 1% | 1% | 2% | 2% | 3% |

Hinweis: Szenario mit Zieljahr 2045. „Andere“ ist 2045 vor allem Wasserstoff, 127 von 294 GWh.

Wärmebedarf nach Sektoren (S. 24), 326,2 GWh: Haushalte 103,8 GWh, Gewerbe 21,8 GWh, Industrie 192,9 GWh, Öffentliche Gebäude 7,7 GWh. „Gewerbe“ enthält auch Sonstige.

- **Zu beachten:** 2045 heizt die Stadt vor allem mit 127,4 GWh Wasserstoff. (S. 68)

### Lindenberg im Allgäu

BY, 11.587 Einwohner · Plan von 2026 · Zieljahr 2045 · [Entwurf, PDF](https://www.lindenberg.de/fileadmin/Dokumente/Klimaschutz/Kommunale_W%C3%A4rmeplanung/2026-11-23_Entwurf_KWP_Lindenberg.pdf)

| Endenergie mit Umweltwärme (S. 34) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 158 | 149 | 141 | 134 | 129 |
| Gas, Öl, Kohle | 88% | 69% | 28% | 10% | 0% |
| Wärmenetze | 0% | 11% | 16% | 21% | 23% |
| Wärmepumpen und Strom | 2% | 9% | 44% | 56% | 62% |

Wärmebedarf nach Sektoren (S. 12), 159 GWh: Haushalte 74,7%, Gewerbe und Industrie zusammen 21,9%, Öffentliche Gebäude 3,4%.

- **Abwärme und Quellen:** Zwei Abwärmequellen liefern bald rund 8,3 GWh im Jahr, mit Wärmepumpen 10,9 GWh. (S. 23)

### Burgau

BY, 10.670 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/097740121121/113ab99d-b606-4136-9b6d-cc9c1f118f04)

| Endenergie, bei Wärmepumpen nur der Strom (S. 74) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 210 | 199 | 180 | 162 | 154 |
| Gas, Öl, Kohle | 87% | 82% | 47% | 9% | 0% |
| Wärmenetze | 0% | 0% | 0% | 0% | 0% |
| Wärmepumpen und Strom | 1% | 4% | 4% | 5% | 7% |

Hinweis: „Andere“ ist 2045 vor allem Wasserstoff, 112 von 154 GWh.

Endenergie nach Sektoren (S. 39): Haushalte 41%, Gewerbe 19%, Industrie 30%, Öffentliche Gebäude 10%.

- **Zu beachten:** Der Plan sieht kein Wärmenetz vor; 2045 liefert Wasserstoff 112 GWh. (S. 76)

### Rain

BY, 9.127 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/097790201201/4d458fcc-e076-4e46-88ec-d71d1dfbe11b)

| Wärmebedarf (Nutzwärme) (S. 41) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 533 | 527 | 509 | 487 | 480 |
| Gas, Öl, Kohle | 98% | 27% | 21% | 7% | 0% |
| Wärmenetze | 0% | 1% | 2% | 3% | 5% |
| Wärmepumpen und Strom | 1% | 3% | 4% | 13% | 18% |

Hinweis: „Andere“ sind vor allem grüne Gase für die Industrie.

- **Heute:** 533 GWh Endenergie, über 97% davon fossil; der größte Teil ist Prozesswärme. (S. 18)

### Gundelfingen an der Donau

BY, 7.783 Einwohner · Plan von 2025 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/097735713136/91085aa1-2752-445b-9d16-a65a58b79c80)

| Endenergie, bei Wärmepumpen nur der Strom (S. 58) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 171 | 127 | 100 | 73 |
| Gas, Öl, Kohle | 94% | 62% | 34% | 0% |
| Wärmenetze | 1% | 4% | 9% | 15% |
| Wärmepumpen und Strom | 1% | 19% | 39% | 74% |

Endenergie nach Sektoren (S. 27), 170,6 GWh: Haushalte 57,9 GWh, Gewerbe 19,4 GWh, Industrie 85,4 GWh, Öffentliche Gebäude 7,9 GWh. „Gewerbe“ enthält auch Sonstige.

### Wemding

BY, 5.757 Einwohner · Plan von 2024 · Zieljahr 2040 · [PDF](https://www.wemding.de/pdf/planverfahren/bericht_kommunale-waermeplanung_stadt-wemding.pdf)

Keine Zeitreihe für die ganze Stadt im Plan.

- **Gebäude:** Der Wärmebedarf sinkt von 90,15 GWh (2023) auf 50,49 GWh (2040). (S. 36)

### Harburg (Schwaben)

BY, 5.598 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/097790155155/0b330843-9c09-4301-85c7-7962e4b7ef1e)

| Wärmebedarf (Nutzwärme) (S. 182) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 55 | 54 | 53 | 51 |
| Gas, Öl, Kohle | 39% | 30% | 17% | 0% |
| Wärmenetze | 19% | 22% | 27% | 35% |
| Wärmepumpen und Strom | 9% | 13% | 22% | 36% |

Wärmebedarf nach Sektoren (S. 23): Haushalte 46,8 GWh, Gewerbe und Industrie zusammen 6,1 GWh, Öffentliche Gebäude 2,2 GWh.

### Ohne auswertbaren Plan

- **Der Plan ist noch in Arbeit:** Kaufbeuren, [Aichach](https://www.aichach.de/B%C3%BCrger/Planen-Bauen-Umwelt-/Energie-Umwelt/Kommunale-W%C3%A4rmeplanung/), Dillingen an der Donau, Bad Wörishofen, Mindelheim, Vöhringen, [Buchloe](https://www.buchloe.de/klimaschutz/waermeplanung/status/), Lauingen (Donau), Wertingen, Ichenhausen, [Höchstädt an der Donau](https://www.vg-hoechstaedt.de/index.php/hoechstaedt?view=article&id=2667:hoechstaedt-a-d-donau-startet-kommunale-waermeplanung&catid=11), Thannhausen, Monheim, Oettingen in Bayern
- **Keinen Plan gefunden:** Lindau (Bodensee), Neusäß, Krumbach (Schwaben), Leipheim

## Oberbayern

### Freising

BY, 48.928 Einwohner · Plan von 2025 · Zieljahr 2035 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/091780124124/fcd72fdc-cf13-40ba-8d9d-f4923c7ebba7)

| Endenergie, bei Wärmepumpen nur der Strom (S. 54) | heute | 2030 | 2035 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 526 | 425 | 332 |
| Gas, Öl, Kohle | 68% | 34% | 0% |
| Wärmenetze | 27% | 35% | 47% |
| Wärmepumpen und Strom | 4% | 23% | 40% |

Endenergie nach Sektoren (S. 22): Haushalte 56%, Gewerbe und Industrie zusammen 36%, Öffentliche Gebäude 8%.

- **Abwärme und Quellen:** Die Industrie hat rund 58 GWh Abwärme im Jahr, das meiste davon Texas Instruments. (S. 31)

### Dachau

BY, 47.138 Einwohner · Plan von 2025 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/091740115115/d41dbc69-d549-4195-a2fb-2d23c0f656dc)

| Endenergie, bei Wärmepumpen nur der Strom (S. 57) | heute | 2030 | 2040 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 550 | 364 | 220 |
| Gas, Öl, Kohle | 92% | 62% | 0% |
| Wärmenetze | 2% | 19% | 47% |
| Wärmepumpen und Strom | 1% | 9% | 34% |

Wärmebedarf nach Sektoren (S. 21), 467 GWh: Haushalte 64,6%, Gewerbe 14,5%, Industrie 11,1%, Öffentliche Gebäude 9,8%.

### Landsberg am Lech

BY, 29.257 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/091810130130/d74b999d-d3f4-4067-8d85-9a0940fd2085)

| Wärmebedarf (Nutzwärme) (S. 36) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 370 | 350 | 337 | 326 | 305 |
| Gas, Öl, Kohle | 74% | 65% | 49% | 28% | 5% |
| Wärmenetze | 3% | 5% | 7% | 10% | 15% |
| Wärmepumpen und Strom | 19% | 27% | 38% | 54% | 69% |

Wärmebedarf nach Sektoren (S. 13): Haushalte 69%, Gewerbe und Industrie zusammen 30%, Andere 1%.

- **Abwärme und Quellen:** Tiefe Geothermie könnte 168 GWh im Jahr liefern, oberflächennahe 65 GWh. (S. 7)

### Pfaffenhofen an der Ilm

BY, 26.996 Einwohner · Plan von 2024 · Zieljahr 2035 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/091860143143/85367648-22ef-42a2-beb8-aa2cc83ff42a)

| Wärmebedarf (Nutzwärme) (S. 87) | heute | 2030 | 2035 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 305 | 265 | 257 |
| Gas, Öl, Kohle | 67% | 39% | 0% |
| Wärmenetze | 23% | 29% | 33% |
| Wärmepumpen und Strom | 4% | 14% | 34% |

Hinweis: Szenario 1 des Plans (Netze verdichten, sonst dezentral).

Endenergie nach Sektoren (S. 25), 368 GWh: Haushalte 60%, Gewerbe 26%, Industrie 12%, Öffentliche Gebäude 2%. Gesamtwert aus dem Anteil des Gewerbes zurückgerechnet.

- **Kosten:** Wärmepumpen kosten im gewählten Szenario 95 Mio. €. (S. 87)

### Waldkraiburg

BY, 25.737 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/091830148148/8f7f1580-62d4-4595-bee8-b5de5cea6e60)

| Wärmebedarf (Nutzwärme) (S. 74) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 261 | 241 | 229 | 218 | 207 |
| Gas, Öl, Kohle | 81% | 54% | 44% | 23% | 0% |
| Wärmenetze | 13% | 31% | 40% | 46% | 52% |
| Wärmepumpen und Strom | 4% | 11% | 13% | 24% | 31% |

- **Abwärme und Quellen:** Tiefengeothermie liefert 2045 rund 108.305 MWh. (S. 74)
- **Heute:** Die Geothermieanlage lieferte 2022 schon 38.172 MWh. (S. 53)

### Weilheim in Oberbayern

BY, 23.279 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://www.weilheim.de/attachments/article/17036/W%C3%A4rmeplan%20Weilheim%202026.pdf)

| Endenergie, bei Wärmepumpen nur der Strom (S. 98) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 247 | 208 | 162 | 140 | 118 |
| Gas, Öl, Kohle | 79% | 70% | 51% | 29% | 0% |
| Wärmenetze | 4% | 4% | 9% | 18% | 29% |
| Wärmepumpen und Strom | 2% | 7% | 14% | 20% | 27% |

Hinweis: Sanierungsquote 1,5% pro Jahr.

### Traunstein

BY, 20.877 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/091890155155/ae29acab-d959-4a63-9dc7-893c31cdc65e)

| Endenergie mit Umweltwärme (S. 157, 160) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 236 | 208 | 201 | 192 | 185 |
| Gas, Öl, Kohle | 83% | 39% | 22% | 0% | 0% |
| Wärmenetze | 2% | 12% | 20% | 30% | 30% |
| Wärmepumpen und Strom | 2% | 24% | 24% | 21% | 21% |

Endenergie nach Sektoren (S. 76): Haushalte 56,7%, Gewerbe 24,2%, Industrie 17,1%, Andere 1,9%.

- **Abwärme und Quellen:** Ein Betrieb hat rund 15 bis 24 GWh Abwärme im Jahr. (S. 119)

### Puchheim

BY, 20.858 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/091790145145/2481bc30-00d5-4fc2-b49d-6cfa1aea231b)

| Endenergie, bei Wärmepumpen nur der Strom (S. 80) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 213 | 186 | 169 | 152 | 135 |
| Gas, Öl, Kohle | 83% | 62% | 46% | 25% | 0% |
| Wärmenetze | 13% | 25% | 34% | 46% | 61% |
| Wärmepumpen und Strom | 0% | 4% | 8% | 12% | 17% |

### Moosburg an der Isar

BY, 20.012 Einwohner · Plan von 2025 · Zieljahr 2035 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/091780143143/8969c698-6bba-43c1-8a39-ec7af3be7e22)

| Endenergie, bei Wärmepumpen nur der Strom (S. 77) | heute | 2030 | 2035 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 343 | 313 | 275 |
| Gas, Öl, Kohle | 91% | 86% | 0% |
| Wärmenetze | 2% | 6% | 22% |
| Wärmepumpen und Strom | 2% | 5% | 9% |

Hinweis: Szenario „Wärmenetz“ des Plans, Sektoren zusammengerechnet.

Endenergie nach Sektoren (S. 30): Haushalte 120 GWh, Gewerbe und Industrie zusammen 206 GWh, Öffentliche Gebäude 4,8 GWh, Andere 8,4 GWh. „Andere“ sind Gebäude mit gemischter Nutzung.

### Wolfratshausen

BY, 19.658 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/091730147147/74bdc63f-a499-4826-b7f6-136d5aea96e6)

| Wärmebedarf (Nutzwärme) (S. 89) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 160 | 150 | 144 | 138 | 131 |
| Gas, Öl, Kohle | 95% | 55% | 25% | 14% | 0% |
| Wärmenetze | 0% | 28% | 44% | 46% | 51% |
| Wärmepumpen und Strom | 2% | 11% | 21% | 27% | 34% |

Hinweis: Szenario mit Fernwärme und Sanierungsrate 1,7%.

Wärmebedarf nach Sektoren (S. 14): Haushalte 63,3%, Gewerbe und Industrie zusammen 30,3%, Öffentliche Gebäude 6,4%.

- **Abwärme und Quellen:** Die Industrie meldet nur 5.712 MWh Abwärme im Jahr. (S. 71)

### Burghausen

BY, 19.558 Einwohner · Plan von 2025 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/091710112112/5eca1eaa-3950-4ef1-8c91-03be0378c076)

| Endenergie, bei Wärmepumpen nur der Strom (S. 75) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 192 | 162 | 144 | 125 |
| Gas, Öl, Kohle | 77% | 47% | 24% | 0% |
| Wärmenetze | 15% | 37% | 55% | 78% |
| Wärmepumpen und Strom | 2% | 6% | 9% | 13% |

Hinweis: ohne Industrie, Szenario 1 des Plans.

Endenergie nach Sektoren (S. 30): Haushalte 74,4%, Gewerbe 8,8%, Öffentliche Gebäude 16,8%. Ohne Industrie. „Gewerbe“ enthält auch Sonstige.

### Kolbermoor

BY, 19.094 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://www.kolbermoor.de/fileadmin/Stadt_Kolbermoor/Dateien/Abschlussbericht_kWP_Kolbermoor.pdf)

| Endenergie, bei Wärmepumpen nur der Strom (S. 7) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 142 | 134 | 127 | 120 | 115 |
| Gas, Öl, Kohle | 82% | 31% | 9% | 0% | 0% |
| Wärmenetze | 4% | 22% | 32% | 35% | 34% |
| Wärmepumpen und Strom | 3% | 32% | 42% | 42% | 42% |

### Bad Aibling

BY, 18.497 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/091870117117/ef9c1963-7b97-46ef-8752-c48bc8e3462f)

| Endenergie, bei Wärmepumpen nur der Strom (S. 61) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 200 | 160 | 136 | 111 |
| Gas, Öl, Kohle | 82% | 51% | 27% | 0% |
| Wärmenetze | 5% | 23% | 40% | 65% |
| Wärmepumpen und Strom | 2% | 6% | 10% | 16% |

Wärmebedarf nach Sektoren (S. 22), 186,7 GWh: Haushalte 112,5 GWh, Gewerbe 36,7 GWh, Öffentliche Gebäude 37,5 GWh. „Gewerbe“ enthält auch Sonstige.

### Schrobenhausen

BY, 17.815 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://www.schrobenhausen.de/ceasy/resource/?id=5480&download=1)

| Endenergie mit Umweltwärme (S. 81) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 364 | 355 | 333 | 302 | 292 |
| Gas, Öl, Kohle | 85% | 80% | 62% | 16% | 0% |
| Wärmenetze | 1% | 1% | 5% | 7% | 15% |
| Wärmepumpen und Strom | 7% | 11% | 26% | 34% | 40% |

Hinweis: nichtindustrielle und industrielle Wärme (S. 84) zusammengerechnet, Wärmepumpen mit Solarthermie.

Wärmebedarf nach Sektoren (S. 25), 409 GWh: Haushalte 40%, Gewerbe und Industrie zusammen 56%, Öffentliche Gebäude 4%. Mit Prozesswärme.

- **Abwärme und Quellen:** Etwa 89 GWh Abwärme im Jahr, aber mit niedriger Temperatur. (S. 54)

### Garching bei München

BY, 17.656 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/091840119119/b010b0bc-d05b-4362-9695-b1835ca072a2)

| Endenergie, bei Wärmepumpen nur der Strom (S. 58) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 258 | 241 | 229 | 209 | 207 |
| Gas, Öl, Kohle | 46% | 27% | 15% | 0% | 0% |
| Wärmenetze | 52% | 65% | 74% | 87% | 88% |
| Wärmepumpen und Strom | 0% | 4% | 7% | 10% | 10% |

- **Abwärme und Quellen:** Die Industrie hat rund 23 GWh Abwärme im Jahr. (S. 33)

### Freilassing

BY, 17.619 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/091720118118/e5732fac-f95a-48b2-affb-6fb6eb9c6305)

| Wärmebedarf (Nutzwärme) (S. 83) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 170 | 167 | 161 | 156 | 150 |
| Gas, Öl, Kohle | 81% | 51% | 37% | 15% | 0% |
| Wärmenetze | 4% | 13% | 13% | 20% | 23% |
| Wärmepumpen und Strom | 0% | 11% | 22% | 34% | 45% |

Wärmebedarf nach Sektoren (S. 39): Haushalte 53%, Gewerbe und Industrie zusammen 45,2%, Öffentliche Gebäude 1,8%.

### Grafing bei München

BY, 13.942 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/091750122122/3b0a5618-033f-42aa-b96a-c87c0ee1c6d2)

| Endenergie, bei Wärmepumpen nur der Strom (S. 77) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 158 | 131 | 112 | 96 | 80 |
| Gas, Öl, Kohle | 74% | 58% | 41% | 22% | 0% |
| Wärmenetze | 14% | 22% | 31% | 42% | 52% |
| Wärmepumpen und Strom | 1% | 7% | 13% | 20% | 29% |

### Eichstätt

BY, 13.891 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/091760123123/78c16b98-6690-4b77-83d8-102d6e0bd7c6)

| Endenergie mit Umweltwärme (S. 126, 127) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 171 | 163 | 161 | 151 | 146 |
| Gas, Öl, Kohle | 80% | 52% | 34% | 17% | 0% |
| Wärmenetze | 16% | 24% | 26% | 25% | 26% |
| Wärmepumpen und Strom | 2% | 17% | 29% | 41% | 52% |

Endenergie nach Sektoren (S. 67): Haushalte 68,8%, Gewerbe und Industrie zusammen 29,5%, Andere 1,7%.

### Altötting

BY, 13.138 Einwohner · Plan von 2025 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/091710111111/f33ee025-f502-4915-8e8f-09fd99baa5de)

| Endenergie, bei Wärmepumpen nur der Strom (S. 64) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 166 | 143 | 128 | 114 |
| Gas, Öl, Kohle | 52% | 30% | 15% | 0% |
| Wärmenetze | 42% | 55% | 66% | 79% |
| Wärmepumpen und Strom | 1% | 5% | 9% | 13% |

Wärmebedarf nach Sektoren (S. 24), 139,9 GWh: Haushalte 95,7 GWh, Gewerbe 10,6 GWh, Industrie 8,5 GWh, Öffentliche Gebäude 25 GWh.

### Ebersberg

BY, 12.408 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/091750115115/5f9b822f-bb5d-4406-859c-314deb02cf7a)

| Endenergie mit Umweltwärme (S. 127, 130) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 120 | 114 | 111 | 110 | 107 |
| Gas, Öl, Kohle | 71% | 41% | 12% | 0% | 0% |
| Wärmenetze | 11% | 19% | 19% | 29% | 29% |
| Wärmepumpen und Strom | 6% | 28% | 48% | 51% | 50% |

Endenergie nach Sektoren (S. 70): Haushalte 76,1%, Gewerbe und Industrie zusammen 23,3%, Andere 0,5%.

### Wasserburg am Inn

BY, 12.375 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/091870182182/d465dc6a-b850-463a-ad1e-93923de15b42)

| Endenergie, bei Wärmepumpen nur der Strom (S. 88) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 604 | 585 | 563 | 541 | 519 |
| Gas, Öl, Kohle | 94% | 79% | 42% | 28% | 0% |
| Wärmenetze | 3% | 6% | 10% | 14% | 18% |
| Wärmepumpen und Strom | 0% | 1% | 7% | 14% | 21% |

Hinweis: „Andere“ ist 2045 vor allem Wasserstoff für die Industrie, 240 von 519 GWh.

Endenergie nach Sektoren (S. 30), 603,7 GWh: Haushalte 83,4 GWh, Gewerbe 36,2 GWh, Industrie 431 GWh, Öffentliche Gebäude 53,2 GWh. „Gewerbe“ enthält auch Sonstige.

- **Zu beachten:** 2045 stehen 239,8 GWh Wasserstoff in der Bilanz, vor allem für die Industrie. (S. 88)

### Trostberg

BY, 11.337 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/091890157157/4a1f35db-a772-446e-b599-811c46d8a62c)

Keine Zeitreihe für die ganze Stadt im Plan.

- **Heute:** 136 GWh für Raumwärme und Warmwasser, 339,3 GWh für Prozesswärme. (S. 15)
- **Abwärme und Quellen:** Der Fluss könnte über 350 GWh Wärme im Jahr liefern, je nach Abfluss. (S. 36)

### Beilngries

BY, 10.218 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/091760114114/b8b1a4c6-7de9-4dfa-9745-6139b1050804)

| Endenergie mit Umweltwärme (S. 146, 150) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 115 | 106 | 101 | 97 | 94 |
| Gas, Öl, Kohle | 66% | 34% | 8% | 0% | 0% |
| Wärmenetze | 5% | 10% | 16% | 22% | 33% |
| Wärmepumpen und Strom | 4% | 36% | 51% | 52% | 45% |

Endenergie nach Sektoren (S. 65): Haushalte 67,9%, Gewerbe und Industrie zusammen 31,4%, Andere 0,8%.

### Neuötting

BY, 8.991 Einwohner · Plan von 2025 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/091710125125/0174bc7d-2760-4e0d-a2dd-466a1d9ffae2)

| Endenergie, bei Wärmepumpen nur der Strom (S. 63) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 98 | 78 | 65 | 52 |
| Gas, Öl, Kohle | 75% | 48% | 26% | 0% |
| Wärmenetze | 3% | 14% | 24% | 39% |
| Wärmepumpen und Strom | 2% | 8% | 14% | 23% |

Endenergie nach Sektoren (S. 22): Haushalte 78,2%, Gewerbe 11,3%, Industrie 0,2%, Öffentliche Gebäude 10,3%.

### Vohburg an der Donau

BY, 8.891 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/091860158158/a70ac5e4-e6d6-43c9-b086-d579e4c213f8)

| Endenergie mit Umweltwärme (S. 145, 147) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 91 | 86 | 71 | 75 | 75 |
| Gas, Öl, Kohle | 76% | 34% | 7% | 0% | 0% |
| Wärmenetze | 2% | 21% | 34% | 63% | 76% |
| Wärmepumpen und Strom | 10% | 32% | 40% | 26% | 17% |

Endenergie nach Sektoren (S. 61): Haushalte 79,8%, Gewerbe 19,4%, Andere 0,8%. Ohne große Industriebetriebe, deren Verbrauch der Plan geheim hält.

### Laufen

BY, 7.336 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/091720122122/0e3ba63e-ef51-40f5-b0c7-5a913d0ce97a)

Keine Zeitreihe für die ganze Stadt im Plan.

Wärmebedarf nach Sektoren (S. 18), 113,8 GWh: Haushalte 79,5 GWh, Gewerbe und Industrie zusammen 19,6 GWh, Öffentliche Gebäude 14,7 GWh.

- **Heute:** Der Wärmebedarf liegt bei 114 GWh. (S. 18)
- **Abwärme und Quellen:** Ein Betrieb hat 9.636 MWh nutzbare Abwärme im Jahr. (S. 66)

### Neumarkt-Sankt Veit

BY, 6.334 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/091835149129/c50110d4-81f7-42ea-a98a-39224780d932)

| Endenergie, bei Wärmepumpen nur der Strom (S. 67) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 70 | 63 | 59 | 54 | 49 |
| Gas, Öl, Kohle | 64% | 46% | 33% | 18% | 0% |
| Wärmenetze | 4% | 10% | 15% | 21% | 27% |
| Wärmepumpen und Strom | 2% | 5% | 8% | 11% | 14% |

Wärmebedarf nach Sektoren (S. 17), 81,5 GWh: Haushalte 49,8 GWh, Gewerbe 12,7 GWh, Öffentliche Gebäude 14,1 GWh, Andere 4,9 GWh.

- **Abwärme und Quellen:** Die Kläranlage könnte 6 bis 8 GWh Wärme im Jahr liefern. (S. 42)

### Tittmoning

BY, 5.826 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://www.tittmoning.de/medien/pdf/sonstiges/KWP_Endbericht_Tittmoning.pdf?m=1762941499&m=1762941499)

Keine Zeitreihe für die ganze Stadt im Plan.

- **Heute:** Der Verbrauch für Wärme liegt bei 108,8 GWh. (S. 45)
- **Gebäude:** 1,5% Sanierungen pro Jahr senken ihn auf 78,2 GWh. (S. 77)

### Ohne auswertbaren Plan

- **Der Plan ist noch in Arbeit:** [Rosenheim](https://www.rosenheim.de/waermeplanung/), Fürstenfeldbruck, Erding, Neuburg an der Donau, [Olching](https://www.olching.de/politik-and-service/aktuelles/start-der-kommunalen-waermeplanung), [Geretsried](https://www.geretsried.de/waermeplanung), [Starnberg](https://www.starnberg.de/wirtschaft-planen-bauen/energie-und-umwelt/kommunale-waermeplanung), Bad Tölz, Bad Reichenhall, [Penzberg](https://www.penzberg.de/rathaus/bekanntmachungen/finanzen/kommunale-waermeplanung/), Dorfen, [Schongau](https://www.schongau.de/Klimaschutz/Kommunale-Waermeplanung-der-Stadt-Schongau)
- **Laut dena fertig, Dokument nicht gefunden:** Germering, Unterschleißheim
- **Keinen Plan gefunden:** Mühldorf am Inn, Traunreut, Miesbach, Töging am Inn, Tegernsee
- **Fertig, aber die veröffentlichte PDF ist beschädigt:** [Geisenfeld](https://datenraum-waermeplanung.de/public/v1/waermeplan/091865156122/1e619acf-575b-428d-a33d-b20cbfc839f8)
