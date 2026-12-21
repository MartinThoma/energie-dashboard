# Wärmepläne: das Wichtigste je Stadt

Erzeugt aus `staedte.json` mit `node scripts/build-heat-plan-notes.mjs`, nicht von Hand ändern.
102 Städte, nach Einwohnern sortiert: alle Großstädte mit Plan, ab Passau die Städte in Niederbayern. Seiten sind PDF-Seiten, nicht die gedruckten Seitenzahlen.
Anteile verschiedener Städte sind nur bei gleicher Bilanz vergleichbar; warum, steht in der [README](README.md).

## Berlin

BE, 3.685.265 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/110000000000/ee6ecf0a-bdb5-4603-8b0f-69ec50cb867d)

| Endenergie mit Umweltwärme (Tabelle 34) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 33.800 | 30.700 | 29.700 | 28.100 | 26.800 |
| Gas, Öl, Kohle | 65% | 50% | 32% | 14% | 0% |
| Wärmenetze | 30% | 36% | 41% | 49% | 54% |
| Wärmepumpen und Strom | 4% | 13% | 25% | 34% | 43% |

- **Gebäude:** Sanierungsrate im Zielszenario im Mittel 1,7% pro Jahr; das Szenario mit 2,0% wurde verworfen. (S. 89)
- **Wärmenetze:** Das Fernwärmenetz wächst heute um rund 20 km Leitung und 25.000 Wohneinheiten pro Jahr. (S. 24)
- **Kosten:** Stromnetz Berlin will in fünf Jahren 2,9 Mrd. €, Berliner Energie und Wärme 3,3 Mrd. € investieren. (S. 121)
- **Abwärme und Quellen:** Abwärme der Rechenzentren: 2025 über 400 GWh, bis 2030 rund 1.000 GWh pro Jahr mehr als 2023 erwartet. (S. 55)

## Hamburg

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

## München

BY, 1.505.005 Einwohner · Plan von 2024 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/091620000000/8b92fd20-f54d-4e2b-86d5-2bff9537e50c)

| Endenergie mit Umweltwärme (S. 17) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 10.920 | 10.620 | 9.990 | 9.330 | 8.730 |
| Gas, Öl, Kohle | 56% | 40% | 27% | 16% | 0% |
| Wärmenetze | 39% | 45% | 50% | 55% | 62% |
| Wärmepumpen und Strom | 4% | 13% | 20% | 25% | 33% |

- **Kosten:** Investitionen: rund 3,6 Mrd. € in Heizsysteme (S. 17), 14,2 Mrd. € in energetische Sanierung, jeweils ohne Förderung. (S. 166)
- **Stromnetz:** Die Stadtwerke erwarten im Stromnetz Ausbaukosten von über 1 Mrd. € und mehr als 100 zusätzliche Vollzeitstellen bis 2050. (S. 168)

## Köln

NRW, 1.024.621 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/053150000000/ec34620f-45ae-47c4-9402-a16c58a90d15)

| Endenergie, bei Wärmepumpen nur der Strom (S. 89) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 9.200 | 7.820 | 6.560 | 5.340 | 4.450 |
| Gas, Öl, Kohle | 85% | 69% | 51% | 27% | 0% |
| Wärmenetze | 13% | 18% | 24% | 33% | 42% |
| Wärmepumpen und Strom | 2% | 13% | 24% | 37% | 52% |

- **Stromnetz:** RheinEnergie erwartet, dass der Leistungsbedarf im Stromnetz auf das 2- bis 2,5-Fache steigt (Wärme, Verkehr, Speicher, Rechenzentren zusammen). (S. 104)
- **Kosten:** Rund 2 Mrd. € für Umbau und Ausbau der Energieinfrastruktur bis 2035, wenn die Bedingungen stimmen. (S. 104)
- **Tempo:** Im Schnitt müssen 5% der Gas- und Ölheizungen pro Jahr ersetzt werden. (S. 96)
- **Gebäude:** Klimaneutralität 2045 braucht laut Plan eine Sanierungsrate von 2,5% pro Jahr; Ausgangswert ist 1% (S. 79). (S. 97)
- **Abwärme und Quellen:** In Niehl baut RheinEnergie eine Großwärmepumpe mit 150 MW Wärmeleistung. (S. 30)

## Frankfurt am Main

HE, 756.021 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/064120000000/a9d72cbf-c594-48c1-b0df-1d465babedd4)

| Endenergie mit Umweltwärme (S. 147) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 6.540 | 6.420 | 6.260 | 6.040 | 5.690 |
| Gas, Öl, Kohle | 70% | 55% | 36% | 22% | 0% |
| Wärmenetze | 30% | 31% | 34% | 37% | 40% |
| Wärmepumpen und Strom | 0% | 9% | 20% | 27% | 36% |

- **Stromnetz:** Lastspitze 2025: 860 MW, davon 280 MW Rechenzentren. Bis 2045 könnten Rechenzentren 1.000 bis 1.500 MW, Elektroautos 650 MW und Wärmepumpen 600 MW brauchen; die Anschlusskapazität müsste sich verdreifachen. (S. 62)
- **Stromnetz:** Geplant sind ein 380-kV-Umspannwerk in Eschborn (bis 2031), neue Umspannwerke in Griesheim und Frankfurt-Ostend und eine neue 380-kV-Leitung. (S. 62)
- **Abwärme und Quellen:** 951 GWh Abwärme pro Jahr aus bestehenden Rechenzentren, dazu rund 4.185 GWh aus dem Industriepark Höchst (S. 122, theoretisch). (S. 113)
- **Zu beachten:** Maßgeblich ist Szenario 2 von dreien. Auch 2045 kommen noch 13% aus Biomethan. (S. 147)

## Düsseldorf

NRW, 618.685 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/051110000000/53540e14-7816-46fe-adfb-0df5dec3a38f)

| Endenergie mit Umweltwärme (S. 107) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 8.670 | 8.230 | 7.930 | 7.650 | 7.400 |
| Gas, Öl, Kohle | 81% | 67% | 47% | 24% | 0% |
| Wärmenetze | 12% | 17% | 23% | 30% | 36% |
| Wärmepumpen und Strom | 3% | 12% | 21% | 34% | 48% |

- **Gebäude:** Sanierungsrate nur 1% pro Jahr (bundesweit 0,7%); das sind bis 2045 rund 26.000 von 134.000 Gebäuden und 520 GWh weniger Wärmebedarf. (S. 88)
- **Zu beachten:** Die Stadt will schon 2035 klimaneutral sein, der Wärmeplan rechnet aber bis 2045. (S. 3)

## Stuttgart

BW, 612.663 Einwohner · Plan von 2023 · Zieljahr 2035 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/081110000000/95a67e00-c340-4004-b36c-91e000a82d5e)

| Endenergie mit Umweltwärme (S. 97) | heute | 2030 | 2035 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 6.340 | 5.300 | 4.200 |
| Gas, Öl, Kohle | 70% | 31% | 0% |
| Wärmenetze | 27% | 43% | 51% |
| Wärmepumpen und Strom | 2% | 21% | 41% |

- **Tempo:** Pro Jahr nötig: 5.500 Heizungswechsel, 3.400 Wärmepumpen, 1.500 Anschlüsse ans Wärmenetz und 2.600 Sanierungen (gezählt in Flurstücken). (S. 15)
- **Wärmenetze:** Im Schnitt 27 km neue Trasse pro Jahr bis 2035, im Spitzenjahr 2031 sogar 50 km. (S. 100)
- **Gebäude:** Sanierungsrate 3,7% pro Jahr auf KfW-55-Niveau, das spart 33% Energie. Das ist ein Vielfaches des heutigen Tempos. (S. 14)

## Leipzig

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

## Bremen

HB, 586.271 Einwohner · Plan von 2026 · Zieljahr 2038 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/040110000000/173f803d-39c5-47d2-bbdb-e1a660060a05)

| Endenergie, bei Wärmepumpen nur der Strom (S. 188-189) | heute | 2030 | 2035 | 2038 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 7.005 | 5.646 | 4.886 | 4.301 |
| Gas, Öl, Kohle | 80% | 60% | 41% | 0% |
| Wärmenetze | 15% | 27% | 38% | 47% |
| Wärmepumpen und Strom | 1% | 5% | 9% | 14% |

- **Stromnetz:** Jahreshöchstlast steigt durch Wärme von 732 MW (2023) auf 971 MW (+33%, Szenario 1) oder 1.086 MW (+48%, Szenario 2) im Jahr 2038, ohne Speicher und Gleichzeitigkeit gerechnet. (S. 186)
- **Kosten:** Investitionskosten zusammen 18,9 Mrd. €. (S. 11)
- **Wärmenetze:** Gebäude am Wärmenetz: 7.817 auf 23.456 (7% auf 20%) in Szenario 2. Der Netzausbau müsste von 10 auf 16 km pro Jahr steigen (S. 198). (S. 189)
- **Zu beachten:** Zwei gleichrangige Szenarien; die Zeitreihe oben ist Szenario 2. In Szenario 1 haben 2038 noch 33% der Gebäude einen Gasanschluss. (S. 188)
- **Zu beachten:** 2038 sind 1.120 GWh (26%) „synthetische Gase/Elektrifizierung“, vor allem für die Industrie. (S. 189)

## Essen

NRW, 574.682 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/051130000000/38e333e7-1533-4d27-9530-bee42ae9cff3)

| Endenergie, bei Wärmepumpen nur der Strom (S. 75) | heute | 2045 |
| --- | ---: | ---: |
| Gesamt in GWh | 5.622 | 3.380 |
| Gas, Öl, Kohle | 78% | 0% |
| Wärmenetze | 17% | 56% |
| Wärmepumpen und Strom | 4% | 27% |

- **Stromnetz:** +270 bis +450 MW Spitzenlast durch Wärme, örtlich das Zwei- bis Dreifache von heute. Der Netzbetreiber sieht trotzdem viele Lastreserven. (S. 79)
- **Wärmenetze:** 332 km neue Fernwärmetrassen (+70%). (S. 80)

## Dresden

SN, 564.904 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/146120000000/d865ddc2-e60b-44a6-8560-3cb734e2dd0d)

| Endenergie mit Umweltwärme (S. 132) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 4.693 | 4.250 | 4.154 | 4.104 | 4.090 |
| Gas, Öl, Kohle | 51% | 38% | 18% | 4% | 0% |
| Wärmenetze | 46% | 45% | 54% | 65% | 67% |
| Wärmepumpen und Strom | 2% | 13% | 20% | 23% | 26% |

- **Stromnetz:** +195 MW Spitzenlast durch Wärme in der Niederspannung bis 2045, mit Gleichzeitigkeitsfaktor 0,7. Höchstlast heute: 435 MW (S. 55). (S. 32)
- **Kosten:** Rund 5 Mrd. € insgesamt: 2,26 Mrd. € für neue Heizungen, 1,77 Mrd. € für Fernwärme, 0,69 Mrd. € für Effizienz. Für das Stromnetz 0,33 Mrd. € (S. 141). (S. 13)
- **Wärmenetze:** Netzanschlüsse steigen auf etwa 22.000; Fernwärme deckt dann 63% der Nutzwärme. (S. 119)
- **Gebäude:** Sanierungsrate nur 0,2%, dafür werden 5,3% der Heizungen pro Jahr gewechselt. (S. 114)

## Nürnberg

BY, 529.508 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/095640000000/c0cb5553-1d26-4ef2-9c08-6237ea1b665e)

| Endenergie mit Umweltwärme (S. 128) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 5.958 | 5.186 | 4.631 | 4.121 | 3.589 |
| Gas, Öl, Kohle | 72% | 60% | 44% | 24% | 0% |
| Wärmenetze | 20% | 26% | 34% | 43% | 50% |
| Wärmepumpen und Strom | 5% | 9% | 16% | 25% | 38% |

- **Gebäude:** Drei Effizienzszenarien mit 0,99%, 1,87% und 2,41% Sanierungsrate pro Jahr. (S. 56)
- **Kosten:** Altholzkraftwerk für die Fernwärme: rund 110 Mio. €. (S. 160)

## Hannover

NI, 522.131 Einwohner · Plan von 2024 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/032410001001/a51270cd-22df-4161-b617-8e251d3c23e0)

| Wärmebedarf (Nutzwärme) (S. 21) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 5.346 | – | – | – | 3.200 |
| Gas, Öl, Kohle | 72% | 43% | 20% | 9% | 0% |
| Wärmenetze | 28% | 46% | 62% | 64% | 65% |
| Wärmepumpen und Strom | 0% | 11% | 19% | 27% | 34% |

- **Kosten:** enercity investiert über 750 Mio. € in den Umbau der Fernwärme. (S. 76)
- **Wärmenetze:** Der Anteil der Wärmenetze steigt von 28% auf 65%; der größte Teil des Zuwachses fällt in die Zeit bis 2035. (S. 21)

## Duisburg

NRW, 502.270 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/051120000000/709f4712-a789-4707-a3e9-860b0f62d4b5)

| Endenergie, bei Wärmepumpen nur der Strom (S. 128) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 4.030 | 3.310 | 2.860 | 2.460 | 2.000 |
| Gas, Öl, Kohle | 74% | 56% | 42% | 25% | 0% |
| Wärmenetze | 21% | 34% | 43% | 56% | 71% |
| Wärmepumpen und Strom | 1% | 3% | 5% | 8% | 15% |

- **Stromnetz:** Zusätzliche Lastspitzen bis 2045: Wärmepumpen bis +186 MW, Ladesäulen bis +113 MW, Einspeisung aus Photovoltaik bis 518 MW. (S. 133)
- **Tempo:** Hausanschlüsse ans Fernwärmenetz: von rund 150 auf rund 350 pro Jahr. (S. 145)
- **Kosten:** Rund 350 Mio. € für die Umstellung der Fernwärmeerzeugung, darin 75 Mio. € für eine Flusswärmepumpe. (S. 142)

## Bochum

NRW, 358.676 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/059110000000/d4dbbca6-21bb-4d86-8fa0-039b1f8c9ded)

| Endenergie, Umweltwärme unklar (S. 104) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 2.820 | 2.650 | 2.520 | 2.340 | 2.220 |
| Gas, Öl, Kohle | 81% | 58% | 35% | 19% | 0% |
| Wärmenetze | 18% | 25% | 28% | 33% | 37% |
| Wärmepumpen und Strom | 1% | 17% | 38% | 48% | 63% |

- **Gebäude:** Sanierungsrate steigt von 0,8% (2026) auf 1,5% (2035). (S. 80)
- **Stromnetz:** Das Stromnetz stößt laut Plan zunehmend an seine Kapazitätsgrenzen. (S. 149)
- **Zu beachten:** Industrie (360 GWh) ist nicht enthalten. Der Plan nennt statt Wärmepumpen „dezentrale Versorgung“. (S. 104)

## Wuppertal

NRW, 358.193 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/051240000000/526acd7b-901b-4d4a-b776-281b6bb3779f)

| Endenergie, bei Wärmepumpen nur der Strom (S. 105) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 3.570 | 2.850 | 2.370 | 1.930 | 1.476 |
| Gas, Öl, Kohle | 82% | 66% | 51% | 31% | 0% |
| Wärmenetze | 14% | 24% | 32% | 42% | 57% |
| Wärmepumpen und Strom | 1% | 6% | 11% | 19% | 33% |

- **Gebäude:** 73% der Gebäude heizen 2045 mit Luft- oder Erdwärmepumpen; sie brauchen 483 GWh Strom. (S. 105)
- **Wärmenetze:** Wärmenetze: 484 auf 840 GWh. (S. 105)

## Bielefeld

NRW, 331.605 Einwohner · Plan von 2025 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/057110000000/beefa792-78db-4f48-9963-b95f7376493d)

| Endenergie, bei Wärmepumpen nur der Strom (S. 55) | heute | 2030 | 2040 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 3.290 | 2.350 | 1.500 |
| Gas, Öl, Kohle | 80% | 54% | 0% |
| Wärmenetze | 16% | 35% | 75% |
| Wärmepumpen und Strom | 1% | 7% | 17% |

- **Tempo:** Rund 3.000 neue Wärmepumpen pro Jahr nötig. (S. 53)
- **Tempo:** Hausanschlüsse ans Wärmenetz: von rund 50 auf rund 350 pro Jahr. (S. 77)
- **Stromnetz:** Erneuerung des Niederspannungsnetzes soll sich versechsfachen, von 5 auf 30 km pro Jahr. (S. 84)

## Bonn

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

## Mannheim

BW, 318.035 Einwohner · Plan von 2024 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/082220000000/0dc0aa38-3a3c-4f23-b51a-6ee720e2854a)

| Endenergie, bei Wärmepumpen nur der Strom (S. 87) | heute | 2030 | 2040 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 3.560 | 2.600 | 1.708 |
| Gas, Öl, Kohle | 50% | 22% | 0% |
| Wärmenetze | 47% | 68% | 81% |
| Wärmepumpen und Strom | 2% | 4% | 6% |

- **Wärmenetze:** Wärmenetze liefern schon heute 47%, 2040 sollen es 81% sein. (S. 87)

## Karlsruhe

BW, 309.050 Einwohner · Plan von 2023 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/082120000000/c1cbead8-14a9-4044-b68e-a47e94060138)

| Wärmebedarf (Nutzwärme) (S. 109) | heute | 2030 | 2040 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 3.180 | 2.620 | 2.080 |
| Gas, Öl, Kohle | 72% | 44% | 0% |
| Wärmenetze | 26% | 40% | 58% |
| Wärmepumpen und Strom | 0% | 16% | 42% |

- **Zu beachten:** Der Plan nennt sein Szenario für 2040 selbst „ambitioniert und theoretisch“: 4,8% Sanierungsrate und jedes Jahr 4,8% der Heizungen auf Wärmepumpen. (S. 108)
- **Stromnetz:** Wärmepumpen allein bräuchten rund 800 GWh Strom zusätzlich. (S. 84)

## Münster

NRW, 308.258 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/055150000000/39786cb0-7f46-48ca-9dfe-66d415d3b3d6)

| Endenergie, bei Wärmepumpen nur der Strom (S. 211) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 2.740 | 2.190 | 1.820 | 1.590 | 1.330 |
| Gas, Öl, Kohle | 76% | 57% | 45% | 25% | 0% |
| Wärmenetze | 20% | 25% | 30% | 36% | 46% |
| Wärmepumpen und Strom | 1% | 9% | 18% | 28% | 41% |

- **Tempo:** Pro Jahr über 2.000 Gebäude auf dezentrale Heizungen und 120 bis 170 auf Fernwärme umstellen; heute sind es rund 1.000 neue Zentralheizungen pro Jahr. Zusammen 48.000 Gebäude bis 2045. (S. 143)
- **Stromnetz:** Dezentrale Wärmepumpen brauchen 2045 rund 555 GWh Strom. (S. 224)
- **Kosten:** Sanierung kostet 1,73 Mrd. €, das sind 46% der Investitionen, trägt aber nur rund 24% zum Ziel bei. (S. 215)

## Augsburg

BY, 301.105 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/097610000000/d6dcb110-b3a7-42ed-970b-4dbbf7fd5dae)

| Endenergie mit Umweltwärme (S. 104) | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.505 | 1.306 | 1.150 | 992 |
| Gas, Öl, Kohle | 51% | 19% | 0% | 0% |
| Wärmenetze | 15% | 24% | 33% | 42% |
| Wärmepumpen und Strom | 19% | 45% | 58% | 52% |

- **Tempo:** 2.200 Heizungen pro Jahr austauschen (6,7%). (S. 81)
- **Gebäude:** Sanierungsrate steigt von 1,8% auf bis zu 2,6% ab 2036. (S. 55)

## Wiesbaden

HE, 288.850 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/064140000000/a5e8f752-7686-481f-a7b9-fd1bbe287fef)

| Endenergie mit Umweltwärme (S. 97) | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 2.789 | 2.676 | 2.533 | 2.385 |
| Gas, Öl, Kohle | 76% | 60% | 40% | 17% |
| Wärmenetze | 16% | 20% | 24% | 27% |
| Wärmepumpen und Strom | 7% | 19% | 35% | 56% |

- **Zu beachten:** 2045 sind in der Tabelle noch 17% Gas; ob es klimaneutral ist, steht dort nicht. (S. 97)
- **Gebäude:** Die Sanierungsrate liegt heute unter 0,7% pro Jahr. (S. 88)

## Gelsenkirchen

NRW, 267.930 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/055130000000/3e13a4e6-f18a-4b09-b71f-e4dcd192c3a6)

| Wärmebedarf (Nutzwärme) (S. 77) | heute | 2045 |
| --- | ---: | ---: |
| Gesamt in GWh | 1.649 | 1.445 |
| Gas, Öl, Kohle | – | 0% |
| Wärmenetze | – | 39% |
| Wärmepumpen und Strom | – | 60% |

- **Zu beachten:** Die Tabelle für 2045 enthält noch 11.880 GWh Heizöl für die Industrie. Die Anteile oben gelten ohne Industrie. (S. 77)
- **Wärmenetze:** Beide Fernwärmenetze sollen um je rund 2 km pro Jahr wachsen. (S. 81)

## Mönchengladbach

NRW, 267.213 Einwohner · Plan von 2024 · kein Zieljahr für Wärme · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/051160000000/7cbe60b6-cdbc-4ace-9a0d-5ff1c3110ae0)

Keine Zeitreihe für die ganze Stadt im Plan.

- **Zu beachten:** Das Dokument ist ein „Energiekonzept“ (2024) für die ganze Energie, kein Wärmeplan nach Wärmeplanungsgesetz. Keine Zeitreihe nur für Wärme. (S. 175)
- **Stromnetz:** Stromverbrauch der Stadt: 889 GWh (2020) auf 2.150 GWh (2045). (S. 178)
- **Gebäude:** Sanierungsrate 2,8% pro Jahr angenommen. (S. 175)

## Aachen

NRW, 262.670 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/053340002002/571396f1-6ae2-49dd-9296-b902f7148753)

| Wärmebedarf (Nutzwärme) (S. 142) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 2.400 | 2.175 | 2.060 | 1.970 | 1.880 |
| Gas, Öl, Kohle | 77% | 54% | 36% | 15% | 0% |
| Wärmenetze | 14% | 23% | 31% | 36% | 41% |
| Wärmepumpen und Strom | 5% | 19% | 27% | 36% | 46% |

- **Stromnetz:** +320 GWh Strom und +230 MW Netzlast durch dezentrale Wärmepumpen bis 2045. (S. 136)
- **Tempo:** Neue Fernwärmeleitungen: von 1,5 auf 4,5 km pro Jahr, laut Plan „sehr ambitioniert“. Dazu 2.000 Gebäude pro Jahr umstellen (S. 138). (S. 122)
- **Kosten:** Rund 4,04 Mrd. € Investitionen, davon gehen 450 Mio. € für nicht mehr nötige Kessel ab. (S. 146)
- **Zu beachten:** Die Fassung im Datenraum ist ein Entwurf vom 4.11.2025. (S. 1)

## Braunschweig

NI, 252.962 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/031010000000/0a6c384a-3e1a-4662-abc1-b5ef0cf0f33c)

| Wärmebedarf (Nutzwärme) (S. 44) | heute | 2030 | 2040 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 2.665 | 2.400 | 2.105 |
| Gas, Öl, Kohle | 69% | 39% | 0% |
| Wärmenetze | 29% | 38% | 50% |
| Wärmepumpen und Strom | 1% | 18% | 41% |

- **Wärmenetze:** Wärmenetze steigen von 29% auf 50% bis 2040. (S. 44)

## Kiel

SH, 252.668 Einwohner · Plan von 2024 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/010020000000/5f9fe7a3-e4fd-4b09-bf6a-efb45577d4d2)

Keine Zeitreihe für die ganze Stadt im Plan.

- **Heute:** Heute: 42% Fernwärme, 1% Nahwärme, 34% Gas, 19% Heizöl, 4% feste Biomasse von rund 2.400 GWh Wärmebedarf. (S. 3)
- **Gebäude:** Bis 2040 sinkt der Wärmebedarf um 18%. Eine Sanierungsrate von 2% bei Wohngebäuden hält die Stadt für nicht realistisch und rechnet mit 1,2%. (S. 3)
- **Zu beachten:** Im Datenraum liegt nur die Ratsvorlage mit Anhängen, keine Zeitreihe bis 2040. (S. 1)

## Chemnitz

SN, 245.618 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/145110000000/8dd7974f-7cde-4660-9446-67c89f3dbe9b)

| Wärmebedarf (Nutzwärme) (S. 83) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 2.335 | 2.270 | 2.220 | 2.140 |
| Gas, Öl, Kohle | 58% | 46% | 38% | 0% |
| Wärmenetze | 33% | 41% | 47% | 61% |
| Wärmepumpen und Strom | 8% | 11% | 13% | 18% |

- **Wärmenetze:** Wärmenetze steigen von 33% auf 61% bis 2040. (S. 83)

## Magdeburg

ST, 244.329 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/150030000000/fb1453ce-6410-40ac-a9c0-77323ec5b303)

| Wärmebedarf (Nutzwärme) (S. 57) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | – | – | – | – | – |
| Gas, Öl, Kohle | 74% | 52% | 38% | 19% | 1% |
| Wärmenetze | 23% | 36% | 45% | 53% | 60% |
| Wärmepumpen und Strom | 1% | 10% | 17% | 27% | 38% |

- **Wärmenetze:** Wärmenetze steigen von 23% auf 60% bis 2045. (S. 57)

## Freiburg im Breisgau

BW, 237.460 Einwohner · Plan von 2021 · Zieljahr 2050 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/083110000000/c47d317f-67ae-42c6-9bf8-d2dced3a7ce4)

| Endenergie mit Umweltwärme (S. 63) | heute | 2030 |
| --- | ---: | ---: |
| Gesamt in GWh | 1.890 | 1.600 |
| Gas, Öl, Kohle | 72% | 48% |
| Wärmenetze | 22% | 32% |
| Wärmepumpen und Strom | 1% | 9% |

- **Zu beachten:** „Masterplan Wärme“ von 2021: Der Ausstieg aus Gas und Öl ist erst für 2050 vorgesehen (Wärmenetze 51%, Wärmepumpen 27%). (S. 63)

## Krefeld

NRW, 231.406 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/051140000000/550fbf72-65b7-4ac2-9af5-f34939000c47)

| Endenergie, bei Wärmepumpen nur der Strom (S. 90) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 3.110 | 2.300 | 1.960 | 1.520 | 1.000 |
| Gas, Öl, Kohle | 90% | 77% | 69% | 49% | 0% |
| Wärmenetze | 9% | 14% | 17% | 24% | 40% |
| Wärmepumpen und Strom | 1% | 8% | 12% | 20% | 55% |

- **Stromnetz:** 44.000 Wärmepumpen brauchen 300 bis 400 MW elektrische Leistung. Der Netzbetreiber sieht das Netz dafür gerüstet. (S. 87)
- **Zu beachten:** 2040 sind noch 49% fossil; der Rest soll in fünf Jahren wegfallen. (S. 90)

## Halle (Saale)

ST, 226.767 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/150020000000/4e3dcda3-3746-4c43-82c1-34af050d1fd7)

| Wärmebedarf (Nutzwärme) (S. 46) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.695 | 1.640 | 1.565 | 1.485 | 1.405 |
| Gas, Öl, Kohle | 61% | 47% | 29% | 9% | 0% |
| Wärmenetze | 38% | 43% | 47% | 55% | 55% |
| Wärmepumpen und Strom | 1% | 7% | 18% | 28% | 36% |

- **Wärmenetze:** Wärmenetze steigen von 38% auf 55%. (S. 46)
- **Gebäude:** Sanierungsrate steigt von 1,2% auf 2% im Jahr 2045. (S. 33)

## Mainz

RLP, 224.684 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/073150000000/c47b20ef-0f98-4e4c-b9ec-a599bc1ef826)

| Endenergie mit Umweltwärme (S. 136) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 2.670 | 2.540 | 2.440 | 2.350 |
| Gas, Öl, Kohle | 83% | 53% | 14% | 0% |
| Wärmenetze | 15% | 17% | 31% | 50% |
| Wärmepumpen und Strom | 2% | 31% | 55% | 50% |

- **Gebäude:** Sanierungsrate 2% pro Jahr. (S. 134)

## Erfurt

TH, 218.793 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/160510000000/e021e1eb-c1a9-4237-80ed-45049aabfeff)

| Endenergie mit Umweltwärme (S. 179) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.833 | 1.748 | 1.664 | 1.611 | 1.557 |
| Gas, Öl, Kohle | 65% | 53% | 36% | 18% | 0% |
| Wärmenetze | 29% | 34% | 38% | 42% | 47% |
| Wärmepumpen und Strom | 1% | 2% | 2% | 3% | 4% |

- **Zu beachten:** 2045 sind 568 GWh (36%) „unbekannt“: Für die Prüfgebiete steht die Technik noch nicht fest. Deshalb ist der Anteil der Wärmepumpen oben zu klein. (S. 179)
- **Stromnetz:** In einigen Ortsteilen gibt es schon heute Engpässe im Stromnetz. (S. 121)

## Lübeck

SH, 216.889 Einwohner · Plan von 2024 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/010030000000/780ad32d-26d8-4ad5-8724-a1e040029988)

| Endenergie mit Umweltwärme (S. 83,84) | heute | 2030 | 2040 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 2.527 | 1.998 | 1.647 |
| Gas, Öl, Kohle | 78% | 38% | 0% |
| Wärmenetze | 11% | 40% | 67% |
| Wärmepumpen und Strom | 8% | 14% | 18% |

- **Gebäude:** Sanierung soll die Wärmeabnahme bis 2040 um rund 35% senken. (S. 70)
- **Stromnetz:** Den Ausbau des Stromnetzes klammert der Plan ausdrücklich aus. (S. 45)

## Oberhausen

NRW, 213.646 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/051190000000/81d0f7da-79b9-4cc3-917a-c9cb3ccdcaca)

Keine Zeitreihe für die ganze Stadt im Plan.

- **Wärmenetze:** Anteil der Wärmenetze an der Nutzwärme: 26% (2030), 28% (2035), 30% (2040), 33% (2045). Nur auf Raumwärme bezogen 55% im Jahr 2045. (S. 87)
- **Wärmenetze:** 1.800 Gebäude sollen neu ans Netz. Gebäude am Gasnetz: 23.218 (2030) auf 6 (2045, S. 87). (S. 88)
- **Abwärme und Quellen:** Tiefe Geothermie soll 2045 26% der Fernwärme liefern. (S. 89)
- **Zu beachten:** Wasserstoff und seine Derivate: 616 GWh im Jahr 2045, fast alles für einen Industriepark. (S. 87)

## Rostock

MV, 205.307 Einwohner · Plan von 2022 · Zieljahr 2035 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/130030000000/199533f0-f2ba-4c6b-a1de-296bf8f4666c)

Keine Zeitreihe für die ganze Stadt im Plan.

- **Stromnetz:** Der Strombedarf der Stadt steigt allein durch die Wärmewende um bis zu 40%. (S. 18)
- **Wärmenetze:** Beim heutigen Ausbautempo sind +100 GWh Fernwärme bis 2035 erreichbar; das Ziel von +200 GWh nennt der Plan „sehr ambitioniert“. (S. 81)
- **Kosten:** 368 bis 616 Mio. € für Erzeuger, Speicher und Netze bis 2035; 860 Mio. € für Sanierung bei 1,2% pro Jahr (S. 111). (S. 110)
- **Heute:** Heute: 44% Fernwärme, 44% Erdgas der Stadtwerke, 12% anderes. Der Plan von 2022 behandelt vor allem die Fernwärme. (S. 80)

## Kassel

HE, 197.230 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/066110000000/89155077-37f5-4f5e-843e-f3e7d3ba573a)

| Endenergie, bei Wärmepumpen nur der Strom (S. 18,163-165) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 2.464 | 2.029 | 1.718 | 1.332 | 1.248 |
| Gas, Öl, Kohle | 78% | 60% | 39% | 0% | 0% |
| Wärmenetze | 21% | 31% | 40% | 57% | 57% |
| Wärmepumpen und Strom | – | 6% | 14% | 29% | 29% |

- **Wärmenetze:** Gebäude am Wärmenetz: 4.147 (2030) auf 5.289 (2040); am Gasnetz 21.125 auf 3.163. (S. 88)
- **Abwärme und Quellen:** 2040 kommen 56% der Fernwärme aus Siedlungsabfall. (S. 88)

## Hagen

NRW, 190.384 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/059140000000/0ad8e4bc-0eb5-472b-ab34-3ff22f053654)

| Endenergie mit Umweltwärme (S. 80) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 2.845 | 2.780 | 2.715 | 2.650 | 2.585 |
| Gas, Öl, Kohle | 95% | 73% | 50% | 25% | 0% |
| Wärmenetze | 2% | 3% | 3% | 10% | 21% |
| Wärmepumpen und Strom | 1% | 23% | 45% | 62% | 76% |

- **Tempo:** Der Netzausbau beginnt erst spät: Fernwärme bleibt bis 2035 bei 3% und steigt dann in zehn Jahren auf 21% (900 auf bis zu 8.000 Anschlüsse, S. 70). (S. 80)
- **Zu beachten:** Für den Rückbau der 22.000 Gasanschlüsse gibt es laut Plan keine Anhaltspunkte, obwohl 2045 kein Gas mehr fließen soll. (S. 83)

## Potsdam

BB, 184.754 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/120540000000/7523fc67-33c9-4aea-8938-bfe9756307d5)

| Endenergie mit Umweltwärme (S. 72) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.349 | 1.215 | 1.201 | 1.213 | 1.207 |
| Gas, Öl, Kohle | 54% | 35% | 22% | 10% | 0% |
| Wärmenetze | 45% | 47% | 50% | 52% | 54% |
| Wärmepumpen und Strom | 1% | 12% | 20% | 28% | 36% |

- **Wärmenetze:** Fernwärmenetz: 220 km heute, mindestens 120 km mehr bis 2045. (S. 88)
- **Stromnetz:** Bis zu 80 GWh Strom für Wärmepumpen im Jahr 2035. (S. 71)

## Saarbrücken

SL, 182.971 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/100410100100/87782e3b-23be-41f0-a339-7e147c6cf6bc)

| Endenergie, bei Wärmepumpen nur der Strom (S. 35,85) | heute | 2045 |
| --- | ---: | ---: |
| Gesamt in GWh | 2.037 | 852 |
| Gas, Öl, Kohle | 64% | 0% |
| Wärmenetze | 26% | 60% |
| Wärmepumpen und Strom | 3% | 34% |

- **Gebäude:** Sanierungsrate nur 1,1% pro Jahr; der Wärmebedarf sinkt um 22% (S. 74). (S. 72)
- **Stromnetz:** 80% der Gebäude heizen 2045 mit Wärmepumpen (291 GWh Strom, S. 85); der Plan warnt vor einer Belastung des Verteilnetzes. (S. 84)

## Hamm

NRW, 179.968 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/059150000000/c927d213-71b8-409c-906f-c10a07ccf569)

| Endenergie mit Umweltwärme (S. 31) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.541 | 1.458 | 1.374 | 1.298 | 1.235 |
| Gas, Öl, Kohle | 91% | 72% | 50% | 24% | 0% |
| Wärmenetze | 7% | 12% | 17% | 23% | 29% |
| Wärmepumpen und Strom | 1% | 13% | 25% | 40% | 53% |

- **Gebäude:** Sanierungsrate 1,25% pro Jahr, „realistisch, aber ambitioniert“. (S. 18)

## Ludwigshafen am Rhein

RLP, 177.222 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/073140000000/e35e89ff-4e07-47eb-8b53-6d76b787bf51)

| Endenergie, bei Wärmepumpen nur der Strom (S. 118) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.315 | 1.050 | 910 | 810 | 710 |
| Gas, Öl, Kohle | 71% | 52% | 35% | 20% | 0% |
| Wärmenetze | 24% | 33% | 42% | 50% | 59% |
| Wärmepumpen und Strom | 0% | 10% | 18% | 23% | 32% |

- **Stromnetz:** Strom für Wärmepumpen: 61 GWh (2030) auf 155 GWh (2045). (S. 116)
- **Wärmenetze:** 40 km neue Wärmenetze, rund 3 km pro Jahr bis 2038. (S. 100)
- **Kosten:** Rund 2,1 Mrd. € Investitionen, davon 47% für Sanierung (S. 122). (S. 121)

## Oldenburg (Oldb)

NI, 176.614 Einwohner · Plan von 2025 · Zieljahr 2035 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/034030000000/372a4058-5964-4d47-927c-140ad68fa672)

| Endenergie, bei Wärmepumpen nur der Strom (S. 119) | heute | 2030 | 2035 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 1.950 | 1.060 | 710 |
| Gas, Öl, Kohle | 93% | 47% | 0% |
| Wärmenetze | 4% | 25% | 48% |
| Wärmepumpen und Strom | 1% | 23% | 45% |

- **Tempo:** 4.300 Wärmepumpen pro Jahr ab 2026, bei heute insgesamt rund 1.300. Ziel ist 2035. Dazu 300 Hausanschlüsse ans Wärmenetz pro Jahr. (S. 122)

## Mülheim an der Ruhr

NRW, 173.050 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/051170000000/0117c871-fc6b-421f-954c-a0b2daa06c39)

| Endenergie mit Umweltwärme (S. 185) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.739 | 1.605 | 1.524 | 1.455 | 1.395 |
| Gas, Öl, Kohle | 89% | 63% | 43% | 19% | 0% |
| Wärmenetze | 7% | 18% | 24% | 29% | 34% |
| Wärmepumpen und Strom | 3% | 17% | 31% | 41% | 54% |

- **Stromnetz:** +240 GWh Strom und +230 MW Netzlast durch dezentrale Wärmepumpen, dazu rund 40 MW für zentrale Anlagen. (S. 120)
- **Tempo:** Über 1.500 Gebäude pro Jahr auf dezentrale Heizungen, 150 auf Fernwärme umstellen; über 4 km Trasse pro Jahr (S. 115). (S. 122)
- **Kosten:** Rund 2,5 Mrd. € bis 2045, die Hälfte für den Umstieg auf Wärmepumpen. (S. 128)

## Leverkusen

NRW, 168.581 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/053160000000/fa4c9ea0-380c-4f24-b672-b385d32ca7f8)

| Endenergie, bei Wärmepumpen nur der Strom (S. 149) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.310 | 1.070 | 820 | 570 | 382 |
| Gas, Öl, Kohle | 88% | 88% | 64% | 36% | 0% |
| Wärmenetze | 11% | 4% | 17% | 28% | 43% |
| Wärmepumpen und Strom | 0% | 7% | 18% | 34% | 56% |

- **Zu beachten:** Bis 2030 bleibt der fossile Anteil bei 88%; danach muss er in 15 Jahren auf null fallen. (S. 149)
- **Gebäude:** Sanierungsrate 2% pro Jahr. (S. 143)

## Darmstadt

HE, 167.029 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/064110000000/a079b2c6-6d22-4c27-98b8-34b3a39c3549)

| Endenergie mit Umweltwärme (S. 134) | heute | 2035 | 2045 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 1.386 | 1.182 | 1.009 |
| Gas, Öl, Kohle | 77% | 42% | 0% |
| Wärmenetze | 15% | 24% | 32% |
| Wärmepumpen und Strom | 4% | 30% | 65% |

- **Gebäude:** Verglichen werden 1% (Trend) und 2% Sanierungsrate pro Jahr. (S. 84)

## Osnabrück

NI, 166.057 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/034040000000/5f89904a-c6fc-4829-888a-c0af6cd6b7dd)

| Endenergie mit Umweltwärme (S. 96) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 2.330 | 2.300 | 2.285 | 2.265 | 2.250 |
| Gas, Öl, Kohle | 95% | 82% | 57% | 12% | 0% |
| Wärmenetze | 2% | 2% | 4% | 11% | 14% |
| Wärmepumpen und Strom | 1% | 7% | 24% | 51% | 61% |

- **Gebäude:** Sanierungsrate 1,25% pro Jahr. (S. 26)
- **Zu beachten:** Der fossile Anteil fällt vor allem zwischen 2035 (57%) und 2040 (12%). (S. 96)

## Solingen

NRW, 165.626 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/051220000000/f3962678-219d-4d8b-b575-4a5f079b7b05)

| Endenergie, bei Wärmepumpen nur der Strom (S. 132) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.559 | 1.135 | 930 | 750 | 596 |
| Gas, Öl, Kohle | 90% | 72% | 55% | 31% | 0% |
| Wärmenetze | 6% | 11% | 16% | 22% | 30% |
| Wärmepumpen und Strom | 1% | 11% | 19% | 33% | 53% |

- **Stromnetz:** +280 GWh Strom und +183 MW Netzlast durch dezentrale Wärmepumpen, dazu 28 MW für zentrale Anlagen. (S. 125)
- **Kosten:** Rund 2,7 Mrd. € Investitionen; die Hälfte ist Sanierung, die rund 30% zum Ziel beiträgt. (S. 140)

## Paderborn

NRW, 156.378 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/057740032032/f6eeae99-ce6a-4131-85e0-9ab8e0d2525b)

| Endenergie mit Umweltwärme (S. 91) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.625 | 1.450 | 1.385 | 1.310 | 1.275 |
| Gas, Öl, Kohle | 96% | 71% | 38% | 5% | 0% |
| Wärmenetze | 1% | 10% | 12% | 21% | 22% |
| Wärmepumpen und Strom | 2% | 15% | 39% | 54% | 54% |

- **Stromnetz:** Strom für Wärme: 140 GWh (2030) auf 270 GWh (ab 2035). (S. 121)

## Herne

NRW, 155.851 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/059160000000/5b827f3d-d627-46e0-9587-b7c30576528f)

| Endenergie, bei Wärmepumpen nur der Strom (S. 64) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.014 | 846 | 706 | 566 | 426 |
| Gas, Öl, Kohle | 82% | 70% | 56% | 35% | 0% |
| Wärmenetze | 17% | 24% | 32% | 45% | 69% |
| Wärmepumpen und Strom | 1% | 6% | 11% | 19% | 31% |

- **Stromnetz:** Anschlussleistung für Wärme: 2 MW auf 80 bis 105 MW, das sind 67% bis 88% der heutigen Kapazität des Verteilnetzes. Elektroautos kommen dazu. (S. 69)
- **Tempo:** Rund 1.200 fossile Heizungen pro Jahr ersetzen. (S. 86)
- **Kosten:** Rund 2,1 Mrd. €: 920 Mio. € für Sanierung, 659 Mio. € für Wärmenetze. (S. 65)

## Heidelberg

BW, 155.756 Einwohner · Plan von 2023 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/082210000000/3921a6b2-1b21-491d-8c0d-9340988322eb)

| Endenergie, bei Wärmepumpen nur der Strom (S. 173) | heute | 2030 | 2040 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 1.475 | 1.279 | 1.125 |
| Gas, Öl, Kohle | 49% | 29% | 0% |
| Wärmenetze | 46% | 66% | 84% |
| Wärmepumpen und Strom | 2% | 3% | 4% |

- **Wärmenetze:** Wärmenetze steigen von 46% auf 84% bis 2040. (S. 173)
- **Kosten:** Rund 2,8 Mrd. € für die ganze Wärmewende, davon über 500 Mio. € für die Fernwärme. (S. 164)
- **Stromnetz:** Volle Dachflächen-Photovoltaik würde 200 bis 250 MW einspeisen, ein Vielfaches der heutigen Netzhöchstlast (65 MW Niederspannung, 125 MW Mittelspannung). (S. 107)

## Neuss

NRW, 154.317 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/051620024024/f1112516-36f8-41be-baf6-913da61b0696)

| Wärmebedarf (Nutzwärme) (S. 55) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 779 | 728 | 686 | 638 | 580 |
| Gas, Öl, Kohle | 93% | 73% | 54% | 31% | 0% |
| Wärmenetze | 2% | 8% | 13% | 20% | 29% |
| Wärmepumpen und Strom | 4% | 17% | 30% | 45% | 66% |

- **Zu beachten:** Die Zeitreihe gilt nur für Wohngebäude (770 GWh). Industrie und Gewerbe brauchen 2.580 GWh. (S. 43)
- **Tempo:** Austauschrate der Heizungen steigt von 4,0% auf 5,5% pro Jahr. (S. 54)

## Regensburg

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

## Ingolstadt

BY, 141.185 Einwohner · Plan von 2024 · Zieljahr 2035 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/091610000000/f53fa85e-3610-4333-91f2-ed636776f49b)

| Endenergie, bei Wärmepumpen nur der Strom (S. 83) | heute | 2030 | 2035 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 1.990 | 1.360 | 990 |
| Gas, Öl, Kohle | 85% | 30% | 0% |
| Wärmenetze | 12% | 29% | 51% |
| Wärmepumpen und Strom | 0% | 7% | 14% |

- **Stromnetz:** 138 GWh Strom für Wärmepumpen im Zielszenario 2035. (S. 43)

## Pforzheim

BW, 134.912 Einwohner · Plan von 2023 · kein Zieljahr für Wärme · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/082310000000/fdf82b05-2733-470d-92a3-3df527451018)

Keine Zeitreihe für die ganze Stadt im Plan.

- **Heute:** Heute: 71% Gas, 17% Wärmenetz, 11% Öl. (S. 19)
- **Gebäude:** Sanierungsrate heute 0,9%. Der Plan von 2023 prüft einzelne Gebiete und hat keine Zeitreihe für die ganze Stadt. (S. 87)

## Würzburg

BY, 133.258 Einwohner · Plan von 2025 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/096630000000/90b52010-07db-4afd-a549-0e67691ceff7)

| Wärmebedarf (Nutzwärme) (S. 129) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.550 | 1.400 | 1.330 | 1.240 |
| Gas, Öl, Kohle | 71% | 37% | 19% | 0% |
| Wärmenetze | 25% | 38% | 46% | 53% |
| Wärmepumpen und Strom | 1% | 20% | 33% | 45% |

- **Stromnetz:** Angeschlossene Leistung der Verbraucher +350%, der Erzeuger +400%. (S. 42)

## Offenbach am Main

HE, 132.746 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/064130000000/79d33bb1-cd54-4f10-a554-3df2cd5e330b)

| Endenergie, bei Wärmepumpen nur der Strom (S. 143) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.029 | 885 | 770 | 663 | 562 |
| Gas, Öl, Kohle | 65% | 53% | 40% | 23% | 0% |
| Wärmenetze | – | – | – | – | 82% |
| Wärmepumpen und Strom | – | – | – | – | 16% |

- **Wärmenetze:** 2045 kommen 82% aus Fernwärme, rund 40% davon aus Abwärme von Rechenzentren (S. 82). (S. 143)
- **Gebäude:** Sanierungsrate 1% pro Jahr. (S. 122)

## Fürth

BY, 132.036 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/095630000000/fc1da9d8-5558-4744-8a27-fbf9bd586057)

| Endenergie, bei Wärmepumpen nur der Strom (S. 91) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.200 | 895 | 715 | 501 |
| Gas, Öl, Kohle | 89% | 65% | 41% | 0% |
| Wärmenetze | 5% | 23% | 41% | 67% |
| Wärmepumpen und Strom | 3% | 8% | 13% | 26% |

- **Tempo:** 1.260 neue Wärmepumpen pro Jahr bis 2040. (S. 89)

## Heilbronn

BW, 131.986 Einwohner · Plan von 2023 · Zieljahr 2035 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/081210000000/659ed361-ce17-42c0-aa62-3b45d5bcf090)

| Endenergie, bei Wärmepumpen nur der Strom (S. 63) | heute | 2030 | 2035 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 1.800 | 920 | 785 |
| Gas, Öl, Kohle | 85% | 40% | 0% |
| Wärmenetze | 10% | 30% | 64% |
| Wärmepumpen und Strom | 1% | 11% | 13% |

- **Tempo:** 988 Wärmepumpen pro Jahr, gerechnet ab 2020; Ziel ist 2035. (S. 62)

## Ulm

BW, 129.882 Einwohner · Plan von 2023 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/084210000000/d6008cd4-1005-47fb-8e02-5e54d5b69b6e)

| Endenergie, bei Wärmepumpen nur der Strom (S. 91) | heute | 2030 | 2040 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 2.106 | 1.686 | 1.422 |
| Gas, Öl, Kohle | 46% | 22% | 0% |
| Wärmenetze | 34% | 48% | 59% |
| Wärmepumpen und Strom | 17% | 20% | 23% |

- **Gebäude:** Sanierungsrate 1,5% pro Jahr, das spart 15% bis 2040. (S. 53)
- **Zu beachten:** „Strom“ enthält auch Strom, der nicht in Wärmepumpen geht. (S. 91)

## Wolfsburg

NI, 129.560 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/031030000000/58fab69d-5c90-40a4-a4c2-53cb0dbbb64a)

| Endenergie, bei Wärmepumpen nur der Strom (S. 78) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.140 | 1.060 | 990 | 918 |
| Gas, Öl, Kohle | 29% | 19% | 8% | 0% |
| Wärmenetze | 67% | 71% | 76% | 81% |
| Wärmepumpen und Strom | 2% | 5% | 8% | 11% |

- **Zu beachten:** Die Tabelle nennt für 2025 nur 41,6 GWh Gas und Öl, das Diagramm rund 330 GWh; hier gilt das Diagramm. Wärmenetze liefern schon 67%. (S. 78)

## Göttingen

NI, 127.259 Einwohner · Plan von 2025 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/031590016016/3ac7f0f2-d4b6-4f29-8a91-5a0810a768e9)

| Endenergie, bei Wärmepumpen nur der Strom (S. 104) | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 1.365 | 1.224 | 1.046 |
| Gas, Öl, Kohle | 57% | 35% | 1% |
| Wärmenetze | 24% | 33% | 47% |
| Wärmepumpen und Strom | 16% | 26% | 40% |

- **Stromnetz:** Strom für Wärme steigt auf 392 GWh pro Jahr. (S. 58)
- **Gebäude:** Sanierungsrate steigt von 1,2% auf 2%. (S. 73)

## Reutlingen

BW, 118.852 Einwohner · Plan von 2024 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/084150061061/eac84171-d97d-4dc0-bb96-c614a0ce2b89)

| Endenergie mit Umweltwärme (S. 98) | heute | 2030 | 2040 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 1.301 | 1.134 | 999 |
| Gas, Öl, Kohle | 83% | 29% | 0% |
| Wärmenetze | 12% | 22% | 29% |
| Wärmepumpen und Strom | 1% | 32% | 52% |

- **Stromnetz:** 170 GWh Strom für Wärmepumpen und 68 GWh für Großwärmepumpen und Elektrokessel im Jahr 2040. (S. 108)

## Bremerhaven

HB, 118.610 Einwohner · Plan von 2025 · Zieljahr 2038 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/040120000000/b2e1ac13-e1ca-496c-a32b-4f4f22e361c4)

| Endenergie, bei Wärmepumpen nur der Strom (S. 93) | heute | 2030 | 2035 | 2038 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.380 | 1.050 | 840 | 685 |
| Gas, Öl, Kohle | 63% | 41% | 27% | 4% |
| Wärmenetze | 12% | 25% | 31% | 47% |
| Wärmepumpen und Strom | 0% | 5% | 9% | 13% |

- **Stromnetz:** Bis zu 44 GWh Strom für Wärmepumpen im Jahr 2030. (S. 92)
- **Wärmenetze:** Fernwärme: 257 auf 329 GWh, Erdgas: 418 GWh auf null (Ziel 2038). (S. 157)

## Bottrop

NRW, 118.535 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/055120000000/e8d1fca0-c47d-430d-b2ea-bd0c42c9f36d)

| Wärmebedarf (Nutzwärme) (S. 77) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 690 | 662 | 638 | 620 | 598 |
| Gas, Öl, Kohle | 67% | 47% | 27% | 10% | 0% |
| Wärmenetze | 25% | 27% | 31% | 35% | 38% |
| Wärmepumpen und Strom | 8% | 25% | 40% | 52% | 59% |

- **Gebäude:** Sanierungsrate steigt von 1,7% auf 2,5%. (S. 65)
- **Zu beachten:** Die Fernwärme nutzt bis etwa 2035 Gas aus der Kokerei. (S. 77)

## Erlangen

BY, 115.928 Einwohner · Plan von 2025 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/095620000000/d1dcf276-6288-47b0-87b9-11a30b60757d)

| Endenergie, bei Wärmepumpen nur der Strom (S. 43) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.396 | 1.063 | 912 | 764 |
| Gas, Öl, Kohle | 70% | 43% | 21% | 0% |
| Wärmenetze | 25% | 47% | 57% | 69% |
| Wärmepumpen und Strom | 1% | 4% | 7% | 12% |

- **Stromnetz:** 96 GWh Strom für Wärmepumpen und 235 GWh für Ladesäulen im Jahr 2040. Ohne Gleichzeitigkeit gerechnet +460 MW. (S. 49)
- **Abwärme und Quellen:** 2040 kommen 25% der Fernwärme aus der Abwärme eines Rechenzentrums. (S. 43)

## Recklinghausen

NRW, 115.344 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/055620032032/9e84fad5-1e81-46cb-8a43-04003ddf9e52)

| Endenergie mit Umweltwärme (S. 97) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 835 | 762 | 718 | 670 | 608 |
| Gas, Öl, Kohle | 65% | 53% | 28% | 10% | 0% |
| Wärmenetze | 31% | 36% | 50% | 64% | 72% |
| Wärmepumpen und Strom | 1% | 8% | 17% | 21% | 23% |

- **Stromnetz:** Wärmepumpen erhöhen die Spitzenlast im Stromnetz deutlich, der Plan nennt aber keine Zahl. (S. 19)

## Remscheid

NRW, 113.828 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/051200000000/f2594122-150d-4b9b-969e-6332faeb3ae1)

| Endenergie mit Umweltwärme (S. 101) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.121 | 1.042 | – | – | 1.016 |
| Gas, Öl, Kohle | 97% | 84% | 56% | 27% | 0% |
| Wärmenetze | 2% | 2% | 5% | 8% | 10% |
| Wärmepumpen und Strom | 1% | 12% | 34% | 55% | 76% |

- **Zu beachten:** Wärmepumpen liefern 2045 76%, Wärmenetze nur 10%. (S. 101)

## Koblenz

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

## Bergisch Gladbach

NRW, 111.361 Einwohner · Plan von 2024 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/053780004004/42edd8b6-4dc9-4ff7-a516-0d1370442706)

| Endenergie mit Umweltwärme (S. 128) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.426 | 1.281 | 1.152 | 986 | 851 |
| Gas, Öl, Kohle | 94% | 81% | 66% | 28% | 0% |
| Wärmenetze | 2% | 3% | 5% | 9% | 15% |
| Wärmepumpen und Strom | 2% | 12% | 22% | 38% | 54% |

- **Zu beachten:** 2045 kommen noch 26% aus synthetischem Methan. (S. 128)

## Jena

TH, 109.725 Einwohner · Plan von 2025 · Zieljahr 2035 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/160530000000/ffb9b76f-1b61-48dc-8ad5-f07ff0bd5e77)

| Endenergie, bei Wärmepumpen nur der Strom (S. 86) | heute | 2030 | 2035 |
| --- | ---: | ---: | ---: |
| Gesamt in GWh | 980 | 825 | 700 |
| Gas, Öl, Kohle | 38% | 19% | 0% |
| Wärmenetze | 42% | 61% | 86% |
| Wärmepumpen und Strom | 1% | 5% | 10% |

- **Wärmenetze:** Wärmenetze steigen von 42% auf 86% bis 2035. (S. 86)
- **Stromnetz:** 70 GWh Strom für Wärmepumpen im Jahr 2035. (S. 84)

## Salzgitter

NI, 104.970 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/031020000000/75fc880e-183e-474e-85bc-6f58e0da6bd2)

| Endenergie mit Umweltwärme (S. 107) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.790 | 1.700 | 1.613 | 1.525 |
| Gas, Öl, Kohle | 83% | 58% | 31% | 0% |
| Wärmenetze | 15% | 20% | 26% | 33% |
| Wärmepumpen und Strom | 1% | 15% | 31% | 49% |

- **Wärmenetze:** Wärmenetze steigen von 15% auf 33% bis 2040. (S. 107)

## Trier

RLP, 104.342 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/072110000000/5b26988a-b39e-4be7-931a-af12adbe3f4e)

| Endenergie, bei Wärmepumpen nur der Strom (S. 87) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.381 | 1.113 | 958 | 811 | 672 |
| Gas, Öl, Kohle | 91% | 72% | 55% | 34% | 0% |
| Wärmenetze | 3% | 5% | 8% | 11% | 18% |
| Wärmepumpen und Strom | 1% | 12% | 22% | 33% | 48% |

- **Stromnetz:** 225 GWh Strom für Wärmepumpen im Jahr 2045, dazu rund 103 GWh für Prozesswärme. (S. 87)

## Siegen

NRW, 102.685 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/059700040040/b19e6da5-dfe2-41a7-beaf-3f4a552e1acc)

| Endenergie mit Umweltwärme (S. 93) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 910 | 900 | 870 | 815 | 745 |
| Gas, Öl, Kohle | 95% | 71% | 48% | 24% | 0% |
| Wärmenetze | 0% | 2% | 5% | 7% | 9% |
| Wärmepumpen und Strom | 0% | 21% | 41% | 61% | 82% |

- **Zu beachten:** Die Zeitreihe gilt nur für Wohngebäude. 2045 liefern Wärmepumpen 82%. (S. 93)

## Moers

NRW, 101.503 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/051700024024/6adab4d4-9e09-4a0f-9a2f-38f04a955460)

| Wärmebedarf (Nutzwärme) (S. 111) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.000 | 915 | 835 | 749 |
| Gas, Öl, Kohle | 63% | 51% | 37% | 0% |
| Wärmenetze | 31% | 37% | 43% | 71% |
| Wärmepumpen und Strom | 5% | 8% | 16% | 23% |

- **Stromnetz:** +18,2 MW Netzlast, so viel wie 45 Ortsnetzstationen. Der Wert ist je Einwohner viel kleiner als in Nachbarstädten. (S. 118)

## Gütersloh

NRW, 100.479 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/057540008008/4b392855-be57-4558-8e39-8977b13d2421)

| Endenergie, bei Wärmepumpen nur der Strom (S. 50) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 1.210 | 1.055 | 880 | 690 | 600 |
| Gas, Öl, Kohle | 95% | 76% | 57% | 28% | 0% |
| Wärmenetze | 1% | 3% | 5% | 10% | 12% |
| Wärmepumpen und Strom | 3% | 16% | 31% | 55% | 77% |

- **Stromnetz:** +219 MW Spitzenlast, örtlich bis zum Doppelten. Strom für Wärme: 31 auf 462 GWh; die ganze Stadt braucht heute rund 570 GWh. (S. 50)
- **Gebäude:** Sanierungsrate soll auf 2% steigen. (S. 42)

## Kaiserslautern

RLP, 100.426 Einwohner · Plan von 2026 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/073120000000/df58da33-71e0-4e32-a066-414bb31c4904)

| Wärmebedarf (Nutzwärme) (S. 63) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 965 | 915 | 860 | 805 |
| Gas, Öl, Kohle | 73% | 54% | 33% | 8% |
| Wärmenetze | 21% | 29% | 38% | 48% |
| Wärmepumpen und Strom | 1% | 13% | 27% | 42% |

- **Tempo:** Pro Jahr 900 Wärmepumpen, 330 Anschlüsse ans Wärmenetz und 500 Sanierungen; 1.100 Öl- und Gaskessel ersetzen. (S. 65)
- **Zu beachten:** Im Zieljahr 2040 bleiben 8% fossil. (S. 63)

## Passau

BY, 53.039 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://www.passau.de/fileadmin/user_upload/Kommunale_W%C3%A4rmeplanung_Passau_2026_Bericht.pdf)

Keine Zeitreihe für die ganze Stadt im Plan.

- **Heute:** Rund 900 GWh Wärme und 220.000 t CO₂ im Jahr. (S. 88)
- **Heute:** Erdgas deckt 57% des Wärmebedarfs. (S. 33)
- **Abwärme und Quellen:** Die Donau könnte mit 30 MW rund 150 GWh Wärme im Jahr liefern. (S. 52)
- **Tempo:** CO₂ sinkt auf 145.000 t (2030), 39.000 t (2040) und 400 t (2045). (S. 89)

## Deggendorf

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

## Dingolfing

BY, 20.749 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/092790112112/b0333171-4f7f-4364-bf8f-4976abc2a3ab)

Keine Zeitreihe für die ganze Stadt im Plan.

- **Heute:** 745 GWh im Jahr 2022, davon 541,5 GWh Industrie. (S. 32)
- **Heute:** Erdgas liefert 86% der Endenergie. (S. 40)
- **Zu beachten:** 2045: 383 GWh Wasserstoff, 170 GWh Biomasse, 34 GWh Fernwärme und nur 10 GWh Strom für Wärmepumpen. (S. 91)
- **Zu beachten:** Wasserstoff kommt für die Industrie ab 2035, für Haushalte erst ab 2040. (S. 92)
- **Abwärme und Quellen:** Ein Biomasse-Heizwerk am BMW-Werk läuft seit Ende 2025 hoch. (S. 88)

## Vilshofen an der Donau

BY, 18.084 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://www.vilshofen.de/fileadmin/Gemeinde/Bauen-Stadtentwicklung/Energie-Klimaschutz/KWP_Bericht_INEV_Vilshofen_final.pdf)

| Wärmebedarf (Nutzwärme) (S. 91, 94) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 193 | – | – | – | 171 |
| Wärmenetze | 2% | 3% | 5% | 11% | 15% |

- **Heute:** 46,2% Heizöl, 27,2% Erdgas, 19,9% Biomasse. (S. 34)
- **Wärmenetze:** Ab 2030 entsteht das Netz Jahnallee und Stadtplatz; bis 2035 sollen dort 60% der Gebäude angeschlossen sein. (S. 94)

## Kelheim

BY, 17.066 Einwohner · Plan von 2026 · Zieljahr 2045 · [Entwurf, PDF](https://www.kelheim.de/wp-content/uploads/2026/02/2026-01-22_KWP_Kelheim_Endbericht.pdf)

| Wärmebedarf (Nutzwärme) (S. 60) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 190 | 179 | 172 | 165 | 158 |
| Gas, Öl, Kohle | 72% | 46% | 30% | 13% | 0% |
| Wärmenetze | 13% | 16% | 18% | 21% | 23% |
| Wärmepumpen und Strom | 4% | 23% | 35% | 49% | 63% |

- **Heute:** 80% Erdgas; die Industrie verbraucht 525,95 GWh, das sind 72%. (S. 26)
- **Zu beachten:** Das Zielszenario und die Zeitreihe lassen die Industrie aus (gezeigt ist Szenario 1). (S. 56)
- **Zu beachten:** Die Datei heißt Endbericht, ist auf jeder Seite aber als Entwurf gekennzeichnet. (S. 1)

## Pocking

BY, 16.414 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://pocking.de/images/pdf/20260330_KWP_Bericht_BAG_Pocking-10.pdf)

| Wärmebedarf (Nutzwärme) (S. 79, 81) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 166 | 152 | 146 | 140 | 135 |
| Gas, Öl, Kohle | 68% | 39% | 23% | 11% | 0% |
| Wärmenetze | – | – | – | – | 10% |

- **Heute:** 2022 noch 78,8% fossil: 38,3% Erdgas und 33,4% Heizöl. (S. 96)
- **Zu beachten:** Der Bedarf sinkt auch, weil ein Industriestandort schließt. (S. 78)

## Mainburg

BY, 15.271 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/092730147147/2d139e3c-09ec-402a-8bb9-96fcb7fdb924)

| Wärmebedarf (Nutzwärme) (S. 65/66) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 184 | – | – | – | 160 |
| Gas, Öl, Kohle | 79% | 72% | 48% | 27% | 0% |
| Wärmenetze | 2% | 3% | 26% | 31% | 39% |

- **Wärmenetze:** Ein Netz soll Wärme aus der Abens nutzen: Die Wärmepumpe leistet 3,87 MW und braucht 1,49 MW Strom. (S. 36)
- **Abwärme und Quellen:** Abwärme könnte rund 30 GWh liefern, etwa 20% des Bedarfs von 2045. (S. 45)

## Abensberg

BY, 15.061 Einwohner · Plan von 2024 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/092730111111/51ae4472-3377-43cb-bbfd-efb6320e4543)

| Endenergie, bei Wärmepumpen nur der Strom (S. 62) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 179 | 120 | 91 | 66 | 59 |
| Gas, Öl, Kohle | 81% | 58% | 35% | 0% | 0% |
| Wärmenetze | 8% | 19% | 29% | 43% | 43% |
| Wärmepumpen und Strom | 1% | 10% | 20% | 35% | 34% |

- **Wärmenetze:** Gebäude am Wärmenetz: von 343 auf 1.124. (S. 59)
- **Abwärme und Quellen:** Abwärme der Bayernoil-Raffinerie könnte 2045 77% der Netzwärme liefern. (S. 61)
- **Gebäude:** Wärmepumpen decken 2045 65% des Wärmebedarfs. (S. 61)

## Neustadt an der Donau

BY, 14.778 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://www.neustadt-donau.de/fileadmin/Dateien/Newsartikel/Dateien/2026-07-23_KWP_Neustadt_ad_Donau_komp.pdf)

| Endenergie, bei Wärmepumpen nur der Strom (S. 83) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 294 | 262 | 239 | 217 | 198 |
| Gas, Öl, Kohle | 90% | 63% | 38% | 15% | 0% |
| Wärmenetze | 5% | 22% | 40% | 54% | 60% |
| Wärmepumpen und Strom | 0% | 9% | 16% | 24% | 34% |

- **Wärmenetze:** Gebäude am Wärmenetz: von 184 auf 2.486, dann 49%. (S. 80)
- **Abwärme und Quellen:** 2045 kommen 96% der Netzwärme aus Abwärme von Bayernoil und der Kläranlage. (S. 82)

## Eggenfelden

BY, 14.271 Einwohner · Plan von 2025 · Zieljahr 2040 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/092770116116/0a7667fa-e8a4-45ea-bd4d-3570d34401cb)

| Wärmebedarf (Nutzwärme) (S. 61) | heute | 2030 | 2035 | 2040 |
| --- | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 219 | 206 | 198 | 190 |
| Gas, Öl, Kohle | 81% | 44% | 21% | 0% |
| Wärmenetze | 6% | 15% | 21% | 27% |
| Wärmepumpen und Strom | 7% | 31% | 48% | 66% |

- **Wärmenetze:** Gebäude am Wärmenetz: von 78 auf 560. (S. 64)
- **Gebäude:** Die Endenergie sinkt um 42%, vor allem durch Wärmepumpen. (S. 61)
- **Zu beachten:** Wasserstoff für Haushalte nennt der Plan unrealistisch. (S. 56)

## Plattling

BY, 13.160 Einwohner · Plan von 2026 · Zieljahr 2045 · [Entwurf, PDF](https://www.esb.de/_Resources/Persistent/e/c/a/1/eca199fc9757124c855397e74907b697dfecbe35/20260319_Kommunale%20W%C3%A4rmeplanung%20Plattling_Abschlussbericht_final.pdf)

Keine Zeitreihe für die ganze Stadt im Plan.

- **Heute:** 98% fossil; 78% des Verbrauchs entfallen auf die Industrie. (S. 43)
- **Zu beachten:** 2045 sind 567 GWh Wasserstoff eingeplant. (S. 77)
- **Stromnetz:** Der gesamte Stromverbrauch steigt von 95 auf 168 GWh, die Winterspitze auf rund 30 MW im Jahr 2045. (S. 92)
- **Wärmenetze:** Der Anteil der Wärmenetze steigt von 1,5 auf 4%. (S. 81)
- **Zu beachten:** Der Plan ist ein Entwurf zur Auslegung vom März 2026. (S. 1)

## Pfarrkirchen

BY, 12.764 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://pfarrkirchen.de/media/kwp_abschlussbericht_pfarrkirchen.pdf)

| Endenergie, bei Wärmepumpen nur der Strom (S. 28, 86/87) | heute | 2045 |
| --- | ---: | ---: |
| Gesamt in GWh | 138 | 55 |
| Wärmenetze | – | 69% |

- **Heute:** 63% Erdgas, 20% Heizöl, 2,5% Wärmenetze. (S. 28)
- **Tempo:** 177 neue Wärmepumpen pro Jahr. (S. 84)
- **Wärmenetze:** 2045 hängen 20,4% der Gebäude am Wärmenetz. (S. 84)
- **Zu beachten:** Wärmenetze liefern 2045 38 von 55 GWh Endenergie, weil bei Wärmepumpen nur der Strom zählt. (S. 87)

## Osterhofen

BY, 12.280 Einwohner · Plan von 2024 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/092710141141/4eaf1fba-a531-4a08-b689-c6aad242342a)

Keine Zeitreihe für die ganze Stadt im Plan.

- **Heute:** 3.310 Zentralheizungen laufen fossil. (S. 28)
- **Abwärme und Quellen:** Ein geplanter Elektrolyseur könnte rund 5 GWh Abwärme im Jahr liefern. (S. 65)
- **Zu beachten:** Was aus dem Gasnetz wird, lässt der Plan offen. (S. 110)

## Vilsbiburg

BY, 12.237 Einwohner · Plan von 2025 · [Seite der Stadt](https://www.vilsbiburg.de/abschlussbericht-kommunale-waermeplanung)

Nicht ausgewertet: Die Seite lehnt automatische Abrufe ab.

## Hauzenberg

BY, 11.965 Einwohner · Plan von 2026 · Zieljahr 2045 · [Gemeinsamer Plan mehrerer Kommunen, PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/092750126126/c6ea6117-9617-415f-b99e-f677f746ec74)

Keine Zeitreihe für die ganze Stadt im Plan.

- **Heute:** Gemeinsamer Plan der ILE Abteiland: 1.306,6 GWh für alle Kommunen zusammen. (S. 27)
- **Heute:** 500 GWh Heizöl, 309,2 GWh Erdgas, 304,6 GWh Biomasse. (S. 15)

## Waldkirchen

BY, 11.356 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/092720151151/bfea45dc-3f6a-4dcf-b0e3-035735abafa1)

Keine Zeitreihe für die ganze Stadt im Plan.

- **Zu beachten:** Der Plan widerspricht sich: hier 253,8 GWh Verbrauch, die Tabelle auf S. 23 ergibt rund 420 GWh. (S. 30)
- **Wärmenetze:** Zuerst geplant sind Netze im Ortskern, in Karoli und an der Schulstraße. (S. 105)

## Bogen

BY, 10.453 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/092780118118/7b02399d-2eb4-4586-8aa5-86bf7bb29dde)

| Endenergie, bei Wärmepumpen nur der Strom (S. 72, 79) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 227 | 198 | 164 | 132 | 113 |
| Gas, Öl, Kohle | 88% | 60% | 45% | – | 0% |

- **Tempo:** Bis 2045 sind 3.705 Heizungen zu tauschen, rund 185 pro Jahr. (S. 82)
- **Gebäude:** Angenommen sind 2% Sanierungen pro Jahr. (S. 71)
- **Stromnetz:** Das Umspannwerk kann 20 MW übernehmen, die Spitzenlast liegt bei rund 4 MW. (S. 20)
- **Abwärme und Quellen:** Ein Ziegelwerk hat 10 bis 25 GWh Abwärme im Jahr. (S. 50)

## Zwiesel

BY, 9.059 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://www.zwiesel.de/media/user_upload/20260306-abschlussbereicht-kwp-zwiesel.pdf)

| Wärmebedarf (Nutzwärme) (S. 81) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 160 | 147 | 136 | 120 | 108 |
| Gas, Öl, Kohle | 81% | 59% | 39% | 21% | 0% |
| Wärmenetze | 6% | 8% | 8% | 9% | 11% |
| Wärmepumpen und Strom | 5% | 17% | 24% | 31% | 44% |

- **Heute:** 177,3 GWh, davon 98,5 GWh Erdgas und 41,9 GWh Heizöl. (S. 26)
- **Gebäude:** 2045 liefern Biomasse 48,7 und Wärmepumpen 47,4 GWh Nutzwärme. (S. 81)

## Viechtach

BY, 8.361 Einwohner · Plan von 2025 · kein Zieljahr für Wärme · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/092760144144/3b4e6f90-699b-455c-8cfb-f9e23212799b)

Keine Zeitreihe für die ganze Stadt im Plan.

- **Heute:** Heizungen: 45% Öl, 31% Gas, 21% Biomasse. (S. 14)
- **Gebäude:** Der Wärmebedarf sinkt bis 2045 um 20%. (S. 53)
- **Wärmenetze:** Rund 6% der Gebäude kommen ans Wärmenetz. (S. 48)
- **Tempo:** Treibhausgase: 30% weniger bis 2030, 74,5% weniger bis 2040. (S. 52)

## Grafenau

BY, 8.203 Einwohner · Plan von 2026 · Zieljahr 2040 · [Gemeinsamer Plan mehrerer Kommunen, PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/092720120120/0b7d296e-eda9-40e6-aab6-a17122a0ffb6)

Keine Zeitreihe für die ganze Stadt im Plan.

- **Heute:** Gemeinsamer Plan der ILE Ilzer Land; Heizöl deckt 45,8% des Bedarfs von 1.047,8 GWh. (S. 119)
- **Wärmenetze:** Gebäude am Wärmenetz in allen Kommunen: von 413 auf 1.517 von 13.584. (S. 100)
- **Zu beachten:** Der Plan nennt 15,1% weniger Verbrauch, dann 666,1 GWh; das passt nicht zu den 1.047,8 GWh von heute. (S. 119)

## Freyung

BY, 7.078 Einwohner · Plan von 2026 · Zieljahr 2045 · [PDF](https://www.freyung.de/de/satzungenundverordnungen/kwp_freyung_bericht_final.pdf)

| Wärmebedarf (Nutzwärme) (S. 84) | heute | 2030 | 2035 | 2040 | 2045 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt in GWh | 120 | 115 | 110 | 105 | 100 |
| Gas, Öl, Kohle | 60% | 48% | 32% | 14% | 0% |

- **Heute:** 45,9% Heizöl, 20,5% Erdgas, 20,2% Biomasse, 9,2% Nahwärme. (S. 32)
- **Tempo:** Treibhausgase: von 27.476 auf 2.914 t. (S. 86)

## Geiselhöring

BY, 6.964 Einwohner · Plan von 2025 · Zieljahr 2045 · [PDF](https://datenraum-waermeplanung.de/public/v1/waermeplan/092780123123/cd5b394a-6e0f-4b64-84ad-eac0a2f46666)

Keine Zeitreihe für die ganze Stadt im Plan.

- **Heute:** Über 60% Heizöl. (S. 26)
- **Tempo:** Die Zahl der Wärmepumpen verdreifacht sich bis 2030; bis 2045 kommen knapp 200 Anschlüsse ans Wärmenetz. (S. 63)
- **Zu beachten:** Zwei Rechenwege, zwei Ergebnisse: 159,9 GWh aus den Gebäuden, 110,1 GWh aus den Heizungen. (S. 28)

## Riedenburg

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
