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
