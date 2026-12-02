28.10.2026

1. Das Design vom Rationenplaner darf unabhängig vom FiBL Design/UX sein.

2. Beim Design/UX übernimmt Tegonal den Lead und hat freie Hand. Sprich entscheidet ohne vorgängige Abnahme durch FiBL
   über Design und UX. So kann Tegonal den Step von Screen-Designs und UX-Flows mehrheitlich überspringen und mehr Zeit
   in die Umsetzung investieren. Natürlich zeigt Tegonal trotzdem laufend den aktuellen Stand und Feedback von FiBL ist
   jederzeit willkommen.

12.11.2026

3. de-CH für Sprache und Format der Zahlen/Datum/Zeit

4. Lager ersetzen mit Favoriten (kein Flag mehr ob vorhanden/nicht vorhanden)

5. Tierkategorie ersetzen mit Tierprofilen (damit in Zukunft dann weitere Profile hinzugefügt werden können)

6. TS kann in den Expertenmodus (gibt also nur eine normale Ansicht und Experte und nicht mehr normale / normal + TS /
   Experte)

7. Vorerst Depriorisierung der Implementierung Analyse Futtermitteletikette => Meeting mit Herrn P. Stoll, damit dieser
   die Funktionalität präsentieren kann

8. Depriorisierung (aktuell ganz am Schluss) des Rezepten-Vergleichs => Es genügt, wenn der Bauer das Rezept ausdrucken
   kann. Ebenso kann er zwei Browser-Fenster/-Tabs nebeneinander legen.

9. GEBU-Nummer oder sonst eine Nummer braucht man nicht mehr => Suchen der Komponenten nur über Namen

10. Bei der Optimierung eines Rezepts auf Preview setzen (damit man abbrechen kann)
    => CTRL+Z wäre dann erst etwas für die Zukunft

11. Ergänzungsfutter immer nur per Klick hinzufügen zu eigenen Komponenten und nicht automatisch

12. Es muss die Möglichkeit geben bestehende Komponenten zu kopieren (wird dann eine eigene Komponente), sodass man
    einzelne Werte verändern kann.

13. Name für Rezept ist optional, wird er nicht angegeben, so wird er jeweils dynamisch eruiert -- z.B. über
    ausgewähltes Tierprofil, Gewicht, Datum letzte Änderung -- sprich bei Anpassungen z.B. am Gewicht passt sich der
    Name automatisch an

14. Bei den Nährwertparametern der Komponenten muss nicht ausgewiesen sein, ob Approximation oder aufgrund von
    Laboranalyse

15. Auch bei manueller Kilo-Angaben im Rezept sollen Überschreitungen der Limiten wie sie bei der Optimierung verwendet
    werden angezeigt werden.

16. Im Rezept soll jeweils nebst Kilo auch Prozent angezeigt werden

17. Aminosäure-Niveau soll Teil der Tierprofile sein und nur Experten anzeigen/modifizieren lassen.

17.11.2026[business-decision-records.md](business-decision-records.md)
[obsolete-bdrs.md](obsolete-bdrs.md)

18. Obsolet, siehe [obsolete-bdrs.md -> 18](./obsolete-bdrs.md)
19. Obsolet, siehe [obsolete-bdrs.md -> 19](./obsolete-bdrs.md)

18.11.2026

20. Bei jedem Profil soll ein Maximum an Gewicht hinterlegt sein, gibt der Landwirt eine höhere Zahl ein, erscheint ein
    Validierungsfehler (genaues Maximum muss noch definiert werden). Der Benutzer muss (vorerst) selbstständig dann ein
    passenderes Profil auswählen. Dies als Ersatz der vorgeschlagenen Warnung durch Tegonal (siehe Entscheid 18 und 19)

21. Dem Landwirt soll nebst Nährwerte, PUFA etc. zusätzlich (nicht Teil des Excels) auch angezeigt werden, ob das Futter
    für das ausgewählte Profil und dem Total kg des Rezepts:
    21.1 den Fütterungsempfehlungen nach eine gute VES hat (Expertenmodus beinhaltet min/max.)
    21.2 das Tier unter diesem Profil überhaupt so viel essen kann pro Tag (Expertenmodus beinhaltet min/max)
    Abgrenzungen:
    21.A1: Hierbei handelt es sich um eine neue Funktionalität, die so nicht offeriert wurde. Sprich durch den
    Zusatzaufwand wird das Budget u.U. für was anderes nicht ausreichen.
    21.A2: Die Optimierung basierend auf ausgewählten Komponenten berücksichtigt diese beiden Parameter nicht. Es wird
    weiterhin nur auf die Zusammensetzung optimiert => sprich im schlechtesten Fall (Praxis/Tests werden zeigen ob dies
    jemals zutrifft), könnte die Optimierung ein Resultat vorschlagen, dass schlussendlich nicht verfüttert werden kann
    (wegen 21.2)
    21.A3: die entsprechenden Werte und Regressionen werden von Herrn P. Stoll zur Verfügung gestellt, Liefertermin
    voraussichtlich im Januar 2027. Tegonal rechnet mal damit, dass eine erste Version ohne diese Parameter live gehen
    wird.

02.12.2026

22. Was geschieht, wenn ein Nährwertparameter eines Rezepts eine Empfehlung unter- oder überschreitet? Wird ein Fehler
    ausgegeben, welcher eine Korrektur bedingt oder nur eine Warnung => aktuell nur eine Warnung, die der Landwirt auch
    ignorieren kann. Sprich er kann das Rezept trotzdem abspeichern und ausdrucken.

23. Ob ein Benutzer Experte ist oder nicht wird global definiert und ist nicht pro Seite/View einstellbar. Denkbar wäre,
    dass dies analog zur Sprache irgendwo im Footer/Header auswählbar ist oder aber in einem Bereich Einstellungen,
    diese Entscheidung ist noch offen.

24. Wir stellen keine Möglichkeit zur Verfügung, eine leere eigene Komponente anzulegen. Eine eigene Komponente basiert
    immer auf bestehenden Daten (Laboranalyse, Futtermitteletikette oder bestehende Komponente kopieren). Sprich es gibt
    keine Möglichkeit, dass der Landwirt eine eigene Komponente mit nur einem Namen anlegt und dann die Nährwerte selber
    eingibt.

25. Auch eigene Komponenten sind kopierbar.

26. Der Preis der eingegebenen wird für eine (eigene) Komponente ist global und wird auf Rezept übertragen. Ändert der
    Benutzer danach den Preis der Komponente, so wird der Preis im Rezept nicht automatisch angepasst. Dem Benutzer wird
    eine Funktion zur Verfügung gestellt, um den Preis im Rezept auf den Preis der Komponente zu aktualisieren.

27. Eigene Komponenten sind per Default nach der Erstellung als Favorit markiert (sprich hier opt-out im Gegensatz zu
    opt-in wie bei den vordefinierten Komponenten).

28. Laboranalyse: alle Komponenten mit einer Korrelation unter 90% werden nicht angezeigt (dieser Wert mag zu tief sein,
    Anpassung nach Praxistests).


