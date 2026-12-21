# Adam Coiffeur – Entwurf neue Website

Statische Website (eine `index.html` und der Ordner `img/`), Deutsch, Französisch und Englisch umschaltbar. Auf dem Handy gibt es unten eine Leiste mit «Termin buchen» und «Anrufen».

**Online stellen mit Vercel:** Auf vercel.com «Add New… → Project» wählen, dieses Repository importieren und auf «Deploy» klicken. Es braucht keine Einstellungen, kein Framework und keinen Build-Befehl.

**Hinweise zum Entwurf**
- Die Buchung ist mit Setmore verbunden (Testkonto) und läuft echt. Im Handy-Rahmen wählt man zuerst die Leistung in unserem eigenen Design (Gruppen als Reiter, Haarlänge als Knöpfe), danach öffnet sich Setmore direkt bei Datum und Zeit, in der Sprache der Website. Die Leistungen mit Setmore-IDs stehen im Script unter `SM`; neue Leistungen in Setmore müssen dort ergänzt werden. Die Adresse steht oben im Script unter `SETMORE`. Bleibt sie leer (`''`), zeigt die Seite wieder die Demo mit Beispielzeiten.
- Vor dem Livegang gehört Setmore in die Datenschutzerklärung, weil die Buchung über Setmore läuft.
- Die Note und die Anzahl der Google-Bewertungen sind noch Platzhalter.
- Die Seite ist für Suchmaschinen gesperrt (`noindex`), solange sie ein Entwurf ist.

- Impressum und Datenschutz sind eigene Seiten (`impressum.html`, `datenschutz.html`).
- Die Schriften liegen im Ordner `fonts` (SIL Open Font License), es gibt keine Anfragen an Google Fonts.
- Der Block «Adams Ritual» ist ausgeblendet (`hidden`), bis Angebot und Preise mit Adam geklärt sind.

## Freie Zeiten auf der Startseite
`api/free.js` ist eine Vercel-Funktion (`/api/free`). Sie fragt bei Setmore die nächsten freien Zeiten für einen 30-Minuten-Termin (Cut & Go) ab und gibt bis zu drei Zeiten des nächsten Tages mit freien Terminen zurück, jeweils mindestens eine Stunde auseinander. Die Startseite zeigt sie als «Heute noch frei», «Morgen frei» oder «Am … frei». Die Antwort wird 60 Sekunden zwischengespeichert. Die Funktion nutzt dieselbe Schnittstelle wie Setmores eigene Buchungsseite. Ändert Setmore sie, erscheint automatisch wieder «Rund um die Uhr buchbar».
