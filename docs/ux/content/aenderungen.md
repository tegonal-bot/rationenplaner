# Änderungen

Was sich seit dem Kick-off vom 11.11.2026 an den Abläufen geändert hat, neueste zuerst. Die Nummern verweisen auf die Entscheide in docs/requirements/business-decision-records.md (18 und 19 in obsolete-bdrs.md).

## 01.12.2026: Expertenansicht, 88 % TS, Rohfaser, Rezept zubereiten, Min und Max, Futteretikette
- **Futteretikette** (später): neben den deklarierten Nährwerten optional die Zusatzstoffe wie im Excel, Vitamin A, D3 und E (IE/kg) sowie Eisen, Kupfer, Zink, Mangan und Selen (mg/kg).
- **Min und Max der Optimierung** sind Anteile in % statt kg. Jede Komponente bringt Standardwerte mit: aus den Stammdaten, bei eigenen Komponenten von der Referenz. Nur die Expertenansicht zeigt und ändert sie, in «Rezept optimieren»; geänderte Werte speichert die App mit dem Rezept. Die Warnung im Rezept vergleicht den Anteil mit dem Max (Entscheid 15).
- **Rezept zubereiten:** neuer Ablauf mit einem Dialog, auf der Startseite, im Rezept und vor dem Drucken. Er rechnet ein Rezept auf eine Zielmenge in kg um, ohne es zu ändern oder etwas zu speichern. Die «gewünschte Gesamtmenge» im Rezept entfällt; sie änderte die kg des Rezepts.
- **Rohfaser** ist bei der Laboranalyse ein Pflichtfeld. Eine Infobox im Formular sagt, dass die App ADF und NDF derzeit nicht unterstützt; manche Laboranalysen enthalten nur einen dieser Werte statt Rohfaser.
- **Expertenansicht** ist eine globale Einstellung, ein oder aus, und gilt für alle Anzeigen; der Schalter pro Anzeige entfällt. Wo die Einstellung liegt, ist noch offen, vermutlich auf einer Seite «Einstellungen» in einem Dialog.
- **88 % TS** ist kein Schalter mehr. Die Expertenansicht zeigt neben jedem Wert in Frischsubstanz den Wert bei 88 % TS als Referenz (Entscheid 6).
- **Frischsubstanz:** Definition ohne den Hinweis auf die Berechnung im Hintergrund; die App zeigt alle Werte in Frischsubstanz.

## 25.11.2026: Entscheide und Rückmeldungen vom 16. bis 25.11.
- **Rezepte vergleichen** entfällt (Entscheid 8): Ablauf, Link in der Übersicht und Boxen im Datenmodell entfernt. Wer vergleichen will, öffnet Rezepte in zwei Tabs oder druckt sie aus; siehe «Später», «Nicht mehr im Umfang».
- **Tierprofile in den Stammdaten:** Tierprofile mit Gewichtsbereich und Aminosäuren-Niveau gehören zu den Stammdaten; FiBL kann sie dort ändern und weitere ergänzen. Die vier Profile im Ablauf sind die bisher vorgesehenen Standardprofile: Ferkel 8 bis 40 kg, Masttiere 8 bis 120 kg, trächtige Sauen und laktierende Sauen je 80 bis 300 kg. Vorher galten Ferkel 0 bis 25 kg und Masttiere 20 bis 110 kg wie im Excel, Sauen ohne Gewicht. Ausserhalb des Bereichs zeigt die App einen Fehler; man korrigiert das Gewicht oder wählt ein passenderes Profil (Entscheid 20).
- **Aminosäuren-Niveau** kommt aus dem Tierprofil und ist nur in der Expertenansicht sichtbar und änderbar (Entscheid 17); vorher stand es für alle auf 100 %.
- **Rezeptname:** ohne Namen bildet die App ihn laufend aus Tierprofil, Gewicht und Datum der letzten Änderung (Entscheid 13).
- **Limiten im Rezept:** Liegt eine von Hand eingegebene Komponente über der Limite, die auch die Optimierung verwendet, zeigt die App eine Warnung (Entscheid 15).
- **Höchstgehalt bei eigenen Komponenten:** Warnung «Wert über dem Höchstgehalt (toxisch)» entfernt; sie beruhte auf einer Fehldeutung, gemeint war Entscheid 15.
- **Gewünschte Gesamtmenge:** neu im Rezept, optional. Die App rechnet alle kg im gleichen Verhältnis um, damit die Mischliste genaue Mengen für den Mischwagen zeigt (Rückmeldung FiBL vom 17.11.).
- **Laboranalyse:** neu zwei Wege. Nur Trockensubstanz: die übrigen Werte kommen aus einer gewählten Komponente, umgerechnet auf diese TS. Oder fünf Rohnährstoffe wie bisher. Bezug neu «Trockensubstanz oder Frischsubstanz».
- **Begriff «Frischsubstanz»** statt «Originalsubstanz» (Rückmeldung FiBL vom 24.11.), in den Definitionen erklärt; neu erklärt sind auch «Stammdaten». Eckdaten: neu «Zweck».
- **Offene Fragen:** neuer Reiter (bisher «Fragen an FiBL») mit vier Punkten: Bezug der Laboranalyse (100 % oder 88 % TS) und Einheit nach der Wahl; Entscheid 21 mit Warnung zur maximalen Futteraufnahme, VES-Bereich im Tierprofil und Grenzen der Optimierung.
- **Später:** Futteretikette mit Begründung ergänzt; neu vorgemerkt: harte und weiche Limiten, Anzahl Tiere im Rezept, Plausibilisierung der Energie, Update-Prüfung für heruntergeladene Seiten.
- Neuer Reiter «Änderungen» (diese Seite).

## 12.11.2026: Rückmeldungen aus dem Kick-off
- **«An Lager» heisst neu «Favorit»**, mit Filter «Nur Favoriten»; der Ablauf heisst «Komponenten und Favoriten».
- **«Tierkategorie» heisst neu «Tierprofil»**; weitere Profile sind später möglich.
- **Suche** nach dem Namen der Komponente; die GEBU-Nummer entfällt.
- **88 % TS** nur noch als Schalter in der Expertenansicht.
- **Anteil in %** neben den kg: Rezept, Optimieren, Mischliste.
- **Komponente kopieren:** jede Komponente lässt sich in «Eigene Komponenten» kopieren und anpassen.
- **Eigene Komponente:** Werte prüfen oder ändern; die App weist nicht aus, ob ein Wert geschätzt ist.
- **Rezeptname** optional.
- **Ergänzungsfutter** kommt nur per Klick in «Eigene Komponenten» («Zu eigenen Komponenten hinzufügen»), nie automatisch.
- **Futteretikette** und **Rezepte vergleichen** ans Ende verschoben, grau markiert; neuer Reiter «Später» mit weiteren Wünschen für später.
- **Definitionen:** Formate mit Zeit und Anteilen in %; VPS und VDP als «vermutlich» erklärt. Die Fragen aus dem Kick-off sind beantwortet und entfernt.
