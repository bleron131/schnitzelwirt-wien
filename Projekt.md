# Schnitzelwirt · Konzeptstudie von Bleron Mustafa

## 1. Analyse
Auf 390 px rendert das Original mit 980 px Layoutbreite. Der Telefonlink hängt von der Gerätezeit ab, der Öffnungshinweis ignoriert Feiertage. Matterport wird schon vor Interaktion angefragt. Kein eigener Link zu Impressum oder Datenschutz sichtbar. Das ist ein Prüfbedarf. Familiengeschichte, Küchenzeiten und der Wiener Ton bleiben für Gäste und Gruppen erhalten.

## 2. Konzept
Wiener Speisekarte mit Karoborte und Tellermotiv. Adresse und Familienname, danach Küchenzeiten und Reservierung, Familiengeschichte und Anfahrt. Fraunces gibt den Titeln den Schwung alter Wirtshausschilder. DM Sans hält Uhrzeiten lesbar. Paprika auf Rahm erinnert an die Tischwäsche. Stil: herzhaft, familiär, traditionsbewusst.

Farbwerte in der Reihenfolge Text, Grundfläche, Akzent, Text auf Akzent
#321E17 #FFF8E9 #A5261D #FFF8E9

Schriften (Titel und Text) mit Download und Lizenz im Paket
https://fontsource.org/fonts/fraunces
https://fontsource.org/fonts/dm-sans

## 3. Dateien
Zum lokalen Test den ganzen Ordner entpacken und index.html öffnen. Impressum und Datenschutz sind separate Seiten. Die Daten stammen aus der Originalwebsite, nicht bestätigte Angaben stehen in eckigen Klammern. Die Rechtstexte sind Entwürfe für eine mögliche Betriebsseite. Vor einer Veröffentlichung Betreiberangaben, aktuelle Preise, Rechte und tatsächliche Datenflüsse fachlich prüfen lassen.

Netlify liest _headers im Auslieferungsverzeichnis. Auf Apache gilt .htaccess mit mod_headers und erlaubtem AllowOverride FileInfo. HSTS erst bei dauerhaft aktivem HTTPS einsetzen, bei file:// wirken nur die Meta-Regeln.

## 4. Vorher und nachher
- Verkleinerte 980-px-Desktopseite → mobil zuerst gebaut, geprüft bei 375, 768 und 1440 px
- Kein klarer Einstieg → bildschirmfüllender Hero mit einem Satz aus dem Original: „Die größten und besten Wiener.“
- Reservierungsregel nur zur Öffnungszeit sichtbar → immer sichtbar, als klare Liste 1–3 / 4 / 5+
- Telefonnummer nur zur Öffnungszeit klickbar → immer klickbar, auf dem Handy als feste Anrufleiste
- Matterport lädt sofort beim Seitenaufruf (Datenschutz) → Link, der erst nach einem Klick verbindet
- Kein Impressum und keine Datenschutzerklärung → zwei eigene Seiten im gleichen Design
- Texte auf dunklem Holz-Hintergrundbild mit halbtransparenter Box → ruhige Papierfläche, Kontrast 14,9:1

## Überarbeitung 2 (Abgleich mit Originalseite und Masterprompt)
- Hero neu: bildschirmfüllend, transparente Navigation, wird beim Scrollen hell; ein einziger Titel. Kreis-Ausschnitt und „50 Jahre“-Siegel entfernt (Badge).
- Fehlende Originaltexte ergänzt: Slogan „Die größten und besten Wiener!“ auf der Startseite, „Nomen est omen – Schnitzel ist nicht gleich Schnitzel“, das „Schnitzel zum Fürchten“-Zitat im vollen Wortlaut, „Übergabe an die beiden beherzten Töchter … nichts an der Geschäftsstrategie ändern“, „Kultlokal für viele Wiener und noch mehr Touristen“, Betreiber Zeiner & Partner OHG und Fotonachweis in der Fusszeile.
- Erfundene Zuschreibung entfernt („wie die Familie es nennt“).
- KI-Look entfernt: Pill-Buttons, Schatten, schräge Polaroids, Bogen-Bildausschnitte, Deko-Icons. Jetzt eckige Buttons, feine Linien, asymmetrisches 12-Spalten-Raster.
- Animationen ergänzt: Hero-Bild setzt sich, Titel steigt auf, Abschnitte blenden beim Scrollen ein (IntersectionObserver, nur transform/opacity, prefers-reduced-motion, ohne JS sichtbar).
- Karomuster als SVG statt CSS-Verlauf.
- Hero-Bild in 800, 1280 und 1800 px als WebP mit srcset.

## Offen
- Vorbild-Recherche (Schritt 3, mind. 5 Websites mit Links) wurde in diesem Durchgang nicht gemacht.
- Bildrechte der Originalfotos und des Wirtshausschilds klären, bevor die Demo jemandem gezeigt wird.
- E-Mail-Adresse, Firmenbuchnummer, UID und Angaben nach Mediengesetz fehlen auf der Originalseite und stehen als Platzhalter im Impressum.

## 5. Quellen

https://www.schnitzelwirt.co.at/

hero-800.webp, hero-1280.webp, hero-1800.webp — Wiener Schnitzel 2012 · Holger.Ellgaard · CC BY-SA 3.0 · skaliert, Ausschnitt und WebP unter derselben Lizenz https://commons.wikimedia.org/wiki/File:Wiener_Schnitzel_2012.jpg https://creativecommons.org/licenses/by-sa/3.0/
Prüfgrundlagen
https://www.w3.org/TR/WCAG22/
https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy
https://www.ris.bka.gv.at/NormDokument.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20001703&Paragraf=5
https://www.ris.bka.gv.at/NormDokument.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10000719&Paragraf=25
https://eur-lex.europa.eu/eli/reg/2016/679/oj
 
Foto Weinwurm, Helmut Jakich und Privat laut Schnitzelwirt. Das Wirtshausschild stammt ebenfalls von der Originalseite.
https://my.matterport.com/show/?m=BaNFhZ9jynN
https://www.facebook.com/Schnitzelwirt1/
sommer.webp — https://www.schnitzelwirt.co.at/sommer.jpg
chefs.webp — https://www.schnitzelwirt.co.at/chefs.jpg
enjoy.webp — https://www.schnitzelwirt.co.at/enjoy.jpg
kummon.webp — https://www.schnitzelwirt.co.at/kummon.jpg
2powerwoman.webp — https://www.schnitzelwirt.co.at/2powerwoman.jpg
g50jahre.webp — https://www.schnitzelwirt.co.at/g50jahre.jpg
schild.webp — https://www.schnitzelwirt.co.at/Schnitzelwirt.png
Nur zur internen Ansicht. Keine freie Lizenz für die Betriebsbilder nachgewiesen. Bild- und Persönlichkeitsrechte vor externer Verwendung klären.

## 6. Checkliste
✅ Handy 375 px, Tablet 768 px, Desktop 1440 px (Chromium/Playwright über lokalen Server, kein horizontales Scrollen)
✅ Hero und Navigation beim Scrollen (transparent → hell)
✅ Handy-Menü inkl. Escape, Anrufleiste auf dem Handy
✅ Formulare: keine vorhanden (Reservierung nur telefonisch, wie im Original)
✅ Animationen dezent, reduced-motion beachtet, Inhalte ohne JS sichtbar
✅ Alle internen Links führen zu vorhandenen Dateien, externe Links mit rel="noopener noreferrer", nur https
✅ Keine externen Anfragen beim Laden, Schriften lokal
✅ CSP-Meta auf allen Seiten, kein Inline-CSS/-JS, kein innerHTML; _headers und .htaccess vorhanden
✅ Impressum und Datenschutz (Platzhalter für fehlende Pflichtangaben)
✅ Kontrast: Text 14,9:1, Paprika-Rot 6,9:1, Hero-Titel auf abgedunkeltem Bild
✅ Alt-Texte, ein H1 pro Seite, lang="de-AT"
✅ Kein KI-Look: keine Karten, Schatten, Verläufe, Badges, Pill-Buttons
✅ Skills: ui-ux-pro-max (Design-Prüfung), Playwright-Browsertest
❌ Vorbild-Recherche mit Links noch offen
❌ Kein Test auf echtem iPhone/Android und kein Test direkt über file://
