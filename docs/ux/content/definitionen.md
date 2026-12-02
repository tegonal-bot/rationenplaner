# Definitionen

## Eckdaten

- **Zielgruppe:** Schweinehalter:innen, die ihr Futter selbst mischen.
- **Zweck:** Die App bewertet, ob ein Rezept den Bedarf der Tiere deckt, und erstellt die Mischliste für den Mischwagen.
- **Sprache und Formate:** Deutsch (Schweiz), de-CH. Die Formate bleiben vorerst de-CH, für Eingabe und Anzeige – Zahlen
  1'234.5, Datum 11.11.2026, Zeit 09:05, Preise CHF 1'234.50, Mengen in kg, Anteile zusätzlich in %. Die Texte der
  ersten Version werden voraussichtlich maschinell übersetzt (DeepL).
- **Daten:** Keine Benutzerkonten. Die Daten bleiben im Browser und lassen sich exportieren und auf einem anderen Gerät
  importieren.

## Basis- und Expertenansicht

- Gilt für Anzeigen mit Nährwerten: «Komponenten», «Eigene Komponenten», Rezept, Optimieren, Ergänzungsfutter. Eingaben
  sind in beiden Ansichten gleich; Ausnahmen sind das Aminosäuren-Niveau und Min und Max der Optimierung, welche nur die
  Expertenansicht zeigt und ändern lässt.
- **Einstellung «Expertenansicht»:** eine globale Einstellung, ein oder aus. Sie gilt für alle Anzeigen; es gibt keinen
  Schalter pro Anzeige. Wo die Einstellung liegt, ist noch offen, vermutlich auf einer Seite «Einstellungen» in einem
  Dialog.
- **Basisansicht** (Standard): wenige Werte, für Laien verständlich, je mit Bewertung zu tief, ok oder zu hoch.
- **Expertenansicht:** alle Werte, welche die Berechnung liefert, je mit Bewertung und Verhältnis zum Bedarf in % (wie
  «Relation zum Bedarf in %» im Excel). Neben jedem Wert in Frischsubstanz steht der Wert bei 88 % TS.
- **88 % TS:** Referenzwert zum berechneten Wert in Frischsubstanz, nur in der Expertenansicht.

## Begriffe

- **Komponente:** Futtermittel aus dem Katalog «Komponenten» (rund 300, Daten aus dem Excel), mit Name; lässt sich in
  «Eigene Komponenten» kopieren und anpassen.
- **Eigene Komponente:** Futtermittel, das der Betrieb selbst erfasst, aus einer Laboranalyse (nur Trockensubstanz oder
  fünf Rohnährstoffe, bezogen auf TS oder Frischsubstanz), als Kopie einer Komponente oder (später) aus einer
  Futteretikette. Fehlende Werte übernimmt oder schätzt die App, ohne sie als geschätzt auszuweisen.
- **Tierprofil:** gehört zu den Stammdaten, je mit Gewichtsbereich und Aminosäuren-Niveau. Die App zeigt die Profile so
  an, wie sie in den Stammdaten stehen; FiBL kann sie dort ändern und weitere ergänzen. Bisher vorgesehen sind vier
  Standardprofile: Ferkel 8 bis 40 kg, Masttiere 8 bis 120 kg, trächtige Sauen und laktierende Sauen je 80 bis 300 kg.
  Liegt das Lebendgewicht ausserhalb des Bereichs, zeigt die App einen Fehler, und man korrigiert das Gewicht oder wählt
  ein passenderes Profil.
- **Rezept:** Mischung aus Komponenten mit Mengen in kg (der Anteil in % steht daneben), für ein Tierprofil. Der Name
  ist optional; ohne Namen bildet die App ihn laufend aus Tierprofil, Gewicht und Datum der letzten Änderung. Die
  Gesamtmenge ergibt sich aus den kg. Liegt der Anteil einer von Hand eingegebenen Komponente über ihrem Max, das auch
  die Optimierung verwendet, zeigt die App eine Warnung.
- **Min und Max:** Anteile in % je Komponente, welche die Optimierung einhält. Komponenten aus dem Katalog bringen
  Standardwerte aus den Stammdaten mit; eine eigene Komponente übernimmt sie von der Referenz oder von der kopierten
  Komponente, Ergänzungsfutter erhält einen allgemeinen Standard. Nur die Expertenansicht zeigt Min und Max, und nur in
  «Rezept optimieren»; dort geänderte Werte speichert die App mit dem Rezept.
- **Rezept zubereiten:** Dialog, der ein Rezept auf eine Zielmenge in kg umrechnet, z.B. für den Mischwagen. Die
  Zielmenge beginnt mit der Gesamtmenge des Rezepts; ändert man sie, rechnet die App die kg aller Komponenten sofort im
  gleichen Verhältnis um. Die App ändert das Rezept nicht und speichert nichts. Der Dialog öffnet sich auf der
  Startseite, im Rezept und vor dem Drucken.
- **Variante:** Kopie eines Rezepts mit anderen Komponenten oder Mengen.
- **Ergänzungsfutter:** berechnetes Nährstoffprofil, das eine eigene Mischung ergänzt und bei einer Futtermühle bestellt
  wird; kommt nur per Klick in «Eigene Komponenten».
- **«Favorit»:** optionale Markierung einer Komponente; dient als Filter «Nur Favoriten», die App prüft nichts.
- **Stammdaten:** Daten, welche die App mitbringt: Katalog «Komponenten» mit Min und Max je Komponente, Tierprofile,
  Fütterungsempfehlungen. FiBL kann sie ändern; Änderungen kommen mit einer neuen Version der App.
- **Berechnung:** die WebAssembly-Komponente mit den Daten und Formeln aus dem Excel. Die App schickt die Eingaben und
  zeigt die Antwort: Werte, Bewertung, Hinweise.
- **TS:** Trockensubstanz.
- **Frischsubstanz:** das Futter, wie es gemischt und verfüttert wird, mit Wasser. Die App zeigt alle Werte in
  Frischsubstanz; die Expertenansicht zeigt daneben den Wert bei 88 % TS als Referenz.
- **Später:** ans Ende verschoben, grau markiert; siehe Reiter «Später».
- **Warnung:** man kann weiterarbeiten. **Fehler:** muss korrigiert werden.
- **Drucken:** Die App erzeugt keine PDF-Dateien. «Drucken» öffnet einen neuen Tab mit einer schlichten Druckansicht der
  Daten, z.B. das Rezept mit den Mengen für die Zielmenge aus «Rezept zubereiten» oder Profil des Ergänzungsfutters: A4,
  Standardschrift, gut lesbare Typografie. Gedruckt wird über den Browser.

## Abkürzungen (wie im Excel)

- **Rohnährstoffe** (g/kg): **TS** Trockensubstanz · **RA** Rohasche · **RP** Rohprotein · **RL** Rohfett (Rohlipide) ·
  **RF** Rohfaser · **NfE** stickstofffreie Extraktstoffe
- **Rohfaser** ist bei der Laboranalyse mit fünf Rohnährstoffen ein Pflichtfeld. **ADF** (Säure-Detergenzien-Faser) und
  **NDF** (Neutral-Detergenzien-Faser) ersetzen sie nicht; die App unterstützt sie derzeit nicht und sagt das im
  Formular in einer Infobox.
- **Energie und Protein:** **VES** verdauliche Energie Schweine (MJ/kg) · **VPS** (g/kg) vermutlich verdauliches Protein
  Schweine
- **Aminosäuren** (g/kg, brutto): **Lys** Lysin · **Met** Methionin · **Cys** Cystin · **Thr** Threonin · **Trp**
  Tryptophan · **Ile** Isoleucin · **Leu** Leucin · **Phe** Phenylalanin · **Tyr** Tyrosin · **Val** Valin · **Arg**
  Arginin · **His** Histidin · **Met+Cys**, **Phe+Tyr** Summen
- **Verdauliche Aminosäuren:** Vorsilbe **v** (vLys, vMet … vPhe+Tyr); laut Excel limitiert der schlechteste Wert.
- **Fettsäuren und Fettqualität** (g/kg): **SAT** gesättigte Fettsäuren · **MUFA** einfach ungesättigte Fettsäuren ·
  **PUFA** mehrfach ungesättigte Fettsäuren · **PUI** PUFA-Index · **JZI** Jodzahl-Index · **PMI** · PMI, PUI und JZI
  berechnen sich laut Excel aus SAT, MUFA und PUFA.
- **Mineralstoffe** (g/kg): **Ca** Calcium · **P** Phosphor (brutto) · **VDP** vermutlich verdaulicher Phosphor · **Na**
  Natrium
- **Spurenelemente** (mg/kg): **Fe** Eisen · **Cu** Kupfer · **Zn** Zink · **Mn** Mangan · **Se** Selen – je **nat** (in
  den Komponenten enthalten), **zuges** (zugesetzt) und **total** (beides zusammen)
- **Vitamine** (IE/kg, zugesetzt): **Vit. A** · **Vit. D3** · **Vit. E**
- **Einheiten:** **g/kg**, **mg/kg** · **MJ** Megajoule · **IE** Internationale Einheiten · **CHF/100 kg** Preis pro 100
  kg
