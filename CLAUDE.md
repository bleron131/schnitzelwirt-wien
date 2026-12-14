# Kunden-Website

Dieses Projekt ist die Website für einen externen Kunden, nicht für BMWeb selbst.

## Bevor du etwas baust

Wenn noch kein Abschnitt „Kunde“ unten ausgefüllt ist, frag zuerst nach:
- Name des Kunden bzw. der Firma
- Was das Unternehmen macht und wer die Zielgruppe ist
- Welche Seiten die Website braucht (z. B. Start, Leistungen, Über uns, Kontakt)
- Vorhandenes Logo, Farben oder Schriften
- Sprache(n) der Website

Trag die Antworten dann unten unter „Kunde“ ein, damit spätere Chats sie kennen.

## Werkzeuge

- **UI/UX Pro Max** (Skill in `.claude/skills/ui-ux-pro-max`): für Design-Entscheidungen
  wie Farben, Schriften, Layout und Barrierefreiheit verwenden.
- **21st** (MCP-Server in `.mcp.json`): für fertige UI-Bausteine verwenden.
  Der API-Schlüssel wird von der Cloud-Umgebung **BMWeb** mitgeschickt,
  er gehört nie in dieses Repository.
- **find-skills** (Skill in `.claude/skills/find-skills`): **immer zuerst verwenden**, bevor
  du eine neue Aufgabe angehst (z. B. „wie mache ich X“, neue Funktion, neues Werkzeug,
  Deployment, Tests, SEO, Formulare). Prüfe damit, ob es einen passenden, gut bewerteten
  Skill gibt, und schlag ihn dem Nutzer vor, statt alles von Grund auf selbst zu bauen.

## Kunde

- **Name:** Schnitzelwirt (Betreiber laut Originalseite: Zeiner & Partner OHG)
- **Adresse:** Neubaugasse 52, 1070 Wien, Österreich · Telefon +43 1 523 37 71
- **Originalseite:** https://www.schnitzelwirt.co.at/ · Facebook: https://www.facebook.com/Schnitzelwirt1/
- **Was:** Traditionelles Wiener Wirtshaus, bekannt für sehr grosse Wiener Schnitzel. Vor über 50 Jahren
  von Günther und Helene Schmidt gegründet, heute von den beiden Töchtern geführt.
- **Zielgruppe:** Wiener Stammgäste und Touristen; Gruppen ab 5 Personen reservieren telefonisch.
- **Küchenzeiten:** Di – Sa 10:45 – 21:30 Uhr; So, Mo und Feiertage geschlossen.
- **Ziel der Seite:** anrufen (Reservierung ab 5 Personen) oder vorbeikommen.
- **Seiten:** Start, Familie/Geschichte, Rundgang (Matterport-Link), Fotos, Anfahrt, Reservierung, Impressum, Datenschutz.
- **Design:** Farben #321E17 (Text), #FFF8E9 (Papier), #A5261D (Paprika-Rot); Schriften Fraunces (Titel)
  und DM Sans (Text), lokal in `fonts/`; Stil: herzhaft, familiär, traditionsbewusst; Karomuster der Tischwäsche.
- **Sprache:** Deutsch (Österreich, mit ß).
- **Art des Projekts:** Demo-Entwurf von Bleron Mustafa fürs Portfolio, NICHT die offizielle Website.
  Regeln des Masterprompts gelten (reines HTML/CSS/JS, strenge CSP, keine externen Anfragen, noindex).
- **Offen:** Vorbild-Recherche (Schritt 3), Bildrechte der Originalfotos, Pflichtangaben im Impressum.
  Details in `Projekt.md`.
