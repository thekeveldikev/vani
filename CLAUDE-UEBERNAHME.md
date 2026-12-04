# VANI 5.2.1 — vollständige Übergabe an Claude

> **Stand:** 21. August 2026, nach Vereinheitlichung von App, Updates und Sync
> **Arbeitsverzeichnis:** `C:\Users\kevin\VANI`
> **Diese Datei zuerst lesen.** Sie ist der Einstiegspunkt in die gesamte Übergabemappe.

## 0. Zweck dieser Übergabe

VANI wurde ursprünglich von Claude aufgebaut. Ab der Nutzeranfrage vom Donnerstag,
20. August 2026, ca. 23:19 Uhr — beginnend mit „Hi! Schau dir bitte die App ganz
genau an …“ — wurde die App von Codex umfassend untersucht, repariert, erweitert,
getestet, als Desktop-App gebaut und öffentlich veröffentlicht.

Der Nutzer möchte die weitere Arbeit nun wieder an Claude übergeben. Diese Datei und
die ergänzenden Dokumente sollen verhindern, dass Claude:

- von einem veralteten GitHub-Stand ausgeht;
- generierte Dateien statt der eigentlichen Quellen bearbeitet;
- Profile mit echten Cloud-Konten verwechselt;
- Passwörter oder Kopplungscodes in den Quelltext schreibt;
- PWA-, Sync-, Daten- oder Update-Kompatibilität versehentlich zerstört;
- bereits gelöste Probleme erneut implementiert;
- den öffentlichen Stand oder die Desktop-App zu stark verspricht;
- Änderungen ohne die vorhandene adversariale Testsuite ausliefert.

## 1. Die wichtigsten Fakten in 90 Sekunden

### Aktueller Produktstand

- App-Version: **5.2.1**
- Letzter Claude-Produktcommit vor der Vereinheitlichung: **`9506fb3` — `VANI 5.2.0: die Anleitung in der App`**
- Persönliche Wortkisten: **`0301606`**
- Großer Codex-Ausbau: **`d4ecb8e`**
- Letzter Stand vor Codex / letzter Claude-basierter Commit: **`af63ec0`**
- Einzige sichtbare Web-App: **https://thekeveldikev.github.io/vani/**
- Unsichtbarer verschlüsselter Sync-Dienst: **https://vani-schreibzuhause.craftkey.chatgpt.site/v1**
- Sites-Projekt-ID: **`appgprj_6a8786eb79448191acff5186595d06ec`**
- Die Sites-Startseite ist keine zweite App mehr; sie führt zur GitHub-App.
- Windows-Setup: `C:\Users\kevin\VANI\release\VANI-5.2.1-x64-Setup.exe`
- Windows Portable: `C:\Users\kevin\VANI\release\VANI-5.2.1-x64-Portable.exe`

### Git-Warnung

GitHub Pages ist die kanonische Web-App und soll bei normalen Claude-/Codex-Änderungen
über `origin/main` aktualisiert werden. Sites wird nur noch bei Änderungen am
Sync-Worker, D1/R2 oder am Rettungsweg deployt. Claude kann damit fast alle normalen
App-Updates ohne Sites-Werkzeug veröffentlichen.

Vor jeder Arbeit trotzdem lokalen HEAD, `origin/main` und vorhandene Änderungen
prüfen. Kein Reset und kein Überschreiben fremder Arbeit.

### Qualitätsstand

- `npm test`: **mindestens 77/77 vor VANI 5.2.1; aktuelle Zahl nach Tests beachten**
- `hosting/npm test`: **2/2 bestanden**
- `hosting/npm run lint`: **sauber**
- Windows-Paket wurde real gestartet und per CDP-Smoke-Test geprüft
- Rich-Text-Autopaginierung: 850 Testwörter → 8 Seiten, kein Textverlust
- Wortkisten: echte UI-, Such-, Daten- und Layoutprüfung bestanden
- Desktopbreite und 390-Pixel-Handybreite: kein ungewollter Seitenüberlauf
- Einzige App-Adresse und Sync-Health werden nach jedem Deployment getrennt geprüft
- Keine ungeklärten Testfehler

## 2. Weitere Übergabedokumente

Diese Dokumente gehören zusammen:

1. `C:\Users\kevin\VANI\CLAUDE-UEBERNAHME.md`
   Produktstand, Regeln, Funktionsüberblick, Grenzen und Einstieg.

2. `C:\Users\kevin\VANI\docs\CODEX-CHANGELOG.md`
   Vollständiges Änderungsprotokoll seit `af63ec0`, nach Bereichen und Dateien.

3. `C:\Users\kevin\VANI\docs\TECHNISCHE-ARCHITEKTUR.md`
   Buildsystem, Datenmodell, Profile, Verschlüsselung, Sync, PWA, Desktop und
   Hostingarchitektur.

4. `C:\Users\kevin\VANI\docs\TEST-BUILD-DEPLOYMENT.md`
   Befehle, Versionierung, Testmatrix, Desktop-Smoke, Release und Sites-Deployment.

5. `C:\Users\kevin\VANI\docs\CLAUDE-STARTPROMPT.md`
   Fertig kopierbarer Prompt, mit dem Claude unmittelbar weiterarbeiten kann.

Bestehende zusätzliche Dokumente:

- `C:\Users\kevin\VANI\README.md`
- `C:\Users\kevin\VANI\BAUPLAN.md` — historischer Grundbauplan; teilweise veraltet
- `C:\Users\kevin\VANI\DESKTOP-SYNC-BAUPLAN.md`
- `C:\Users\kevin\VANI\INSTALLATION-UND-UPDATES.md`
- `C:\Users\kevin\VANI\sync-server\README.md`
- `C:\Users\kevin\VANI\hosting\README.md`

Das historische `BAUPLAN.md` beschreibt noch die frühere Idee „eine Datei, kein npm“.
Das ist als Gestaltungsphilosophie nützlich, technisch aber nicht mehr vollständig:
VANI besitzt inzwischen einen reproduzierbaren Node-Build, Yjs-Abhängigkeiten,
Electron, Tests, einen Sync-Dienst und ein separates Sites-Hostingprojekt.

## 3. Unverhandelbare Produkt- und Sicherheitsregeln

### 3.1 Offline und lokal zuerst

Die App muss ohne Konto und ohne Netz verwendbar bleiben. Inhalte werden zuerst in
IndexedDB gespeichert. Sync ist eine optionale Erweiterung und darf den lokalen Start
nicht blockieren.

### 3.2 Keine persönlichen Inhalte im Repository

Das Repo enthält die leere App, Saatwörter und allgemeine Funken. Persönliche
Nutzerdaten gehören ausschließlich in IndexedDB, Sicherungsdateien oder den
verschlüsselten Sync. Keine echten Notizen, Kopplungscodes oder Nutzerpasswörter
einchecken.

### 3.3 Niemals Nutzerpasswörter hartcodieren

Der Nutzer hat im Chat Namen und gewünschte Passwörter/Codes genannt. Diese Werte
sind absichtlich **nicht** im Quelltext. Der Vertragstest prüft ausdrücklich, dass
Namen wie Sarah/Kevin und angeforderte Passworttabellen nicht in `src/29-profile.js`
auftauchen.

Profile werden vom Menschen auf dem jeweiligen Gerät angelegt. Das Passwort wird
nicht gespeichert; gespeichert werden Salz und ein PBKDF2-Prüfwert. Der abgeleitete
AES-Schlüssel lebt nur im Speicher der laufenden Sitzung.

### 3.4 Profile sind keine zentralen Internetkonten

Die Anmeldung ist eine lokale Tür pro Gerät und trennt lokale IndexedDB-Bestände.
Geräteübergreifende Identität entsteht durch einen getrennten verschlüsselten
Sync-Bereich und dessen Kopplungscode. Nicht als E-Mail-/Cloud-Account darstellen.

### 3.5 Ein Kopplungscode ist ein Hausschlüssel

Wer ihn besitzt, kann den verschlüsselten Bereich auf einem weiteren Gerät öffnen.
Der Server besitzt den Inhaltschlüssel nicht. Ein verlorener Code kann serverseitig
nicht wiederhergestellt werden. Backups bleiben notwendig.

### 3.6 Bestehende Daten niemals still migrieren oder löschen

- Erster lokaler Profilnutzer übernimmt die historische Datenbank `vani`.
- Weitere Profile erhalten getrennte Datenbanken.
- Löschen geht zunächst in den Papierkorb.
- Hierarchische Nachfahren und Beziehungen werden berücksichtigt.
- Bei Wortkisten kann nur die Kiste entfernt werden; Wörter werden dann lose und
  die Zuordnung wird bei „Rückgängig“ korrekt restauriert.
- Vor Schemaänderungen immer Sicherung, Migration und Regressionstest bedenken.

### 3.7 Stabile PWA-Identität bewahren

In `manifest.json` müssen diese Werte stabil bleiben:

```json
{
  "id": "./",
  "start_url": "./",
  "scope": "./"
}
```

Diese Stabilität ermöglicht Updates hinter demselben Home-Bildschirm-Icon. Keine
versionsabhängige Manifest-ID und keine neue URL pro Release einführen.

### 3.8 Quellen statt generierte Dateien bearbeiten

Die eigentlichen Webquellen liegen in `src/`. `index.html`, `artifact.html` und
`hosting/public/index.html` sind Buildprodukte.

Richtiger Ablauf:

1. Dateien in `src/` ändern.
2. Tests ergänzen.
3. `npm run build:web` ausführen.
4. Hosting-Build ausführen, der die Webartefakte nach `hosting/public/` kopiert.

Keine dauerhafte Korrektur ausschließlich in der großen generierten `index.html`
vornehmen.

### 3.9 Jede Fehlerbehebung braucht einen Regressionstest

Die Nutzeranforderung war ausdrücklich adversarial: Grenzwerte, beschädigte Eingaben,
Rennen, Ressourcenerschöpfung, Zustandskorruption und ungültige Annahmen prüfen. Neue
Tests sollen notwendig, nicht redundant und verhaltensorientiert sein.

### 3.10 Öffentliche Änderungen nur bewusst deployen

Die Sites-URL ist Produktion. Lokale Arbeit oder ein Git-Commit ist noch kein
Deployment. Vor öffentlicher Veröffentlichung die Test-/Build-Checkliste in
`docs/TEST-BUILD-DEPLOYMENT.md` abarbeiten und die Nutzerfreigabe beachten.

## 4. Wie VANI heute aufgebaut ist

### 4.1 Produktidee

VANI ist kein steriler Notizmanager. Die App ist ein visuelles Schreibhaus mit
Räumen, Papier, Heften, Schnipseln, Funken, Wörtern, Clustern und Klang. Die
Gestaltung soll warm, ruhig, unkitschtig, taktil und iPad-tauglich bleiben.

### 4.2 Hauptnavigation

Die konfigurierbaren Räume in `src/40-router.js` sind:

- Zuhause
- Schnipsel
- Blätter
- Hefte
- Projekte
- Cluster
- Wörter
- Klang
- Goodnotes — standardmäßig verborgen, erscheint bei Inhalt
- Faden — standardmäßig verborgen, erscheint bei Inhalt

Suche und Feinheiten sind zusätzliche feste Navigationselemente.

### 4.3 Aktuelle Versionierung

Die Appversion steht mindestens in:

- `src/30-core.js` → `APP_VERSION`
- `sw.js` → `VERSION`
- `package.json`
- `package-lock.json` an der Projektwurzel
- `hosting/package.json`
- `hosting/package-lock.json`
- Hosting-Vertragstest mit erwarteter Appversion

Bei einem Versionswechsel müssen diese Werte gemeinsam geändert und anschließend
Web- und Hostingbuild neu erzeugt werden.

## 5. Vollständiger Funktionsstand aus Nutzersicht

### 5.1 Lokale Profile

- Profilgate beim Start.
- Name plus Passwort oder Code.
- Erstes Profil übernimmt vorhandene historische Daten.
- Weitere Profile besitzen getrennte IndexedDB-Datenbanken.
- PBKDF2-SHA-256 mit 350.000 Iterationen.
- Konstanter Vergleich des Prüfwerts.
- Rate-Limit/Verzögerung nach wiederholten Fehlversuchen.
- Passwortänderung ohne Verlust des umhüllten Sync-Geheimnisses.
- Wechsel zwischen Profilen durch Neustart/Reload.
- konfigurierbare automatische Sperre.
- Desktop-Sync-Geheimnisse zusätzlich per Electron `safeStorage` geschützt.

### 5.2 Zuhause, Funke und „Wieder aufgetaucht“

- Eigene Funken können frei eingegeben werden.
- Art und Vibe sind speicherbar.
- Eigene Funken liegen getrennt von generierten Funken in der Funkenkiste.
- Bearbeiten, löschen, suchen und direkt daraus schreiben.
- Generierte Funkenarten: Szene, Wer/Wo/Aber, Frage, Form, Satz.
- „Wieder aufgetaucht“ erkennt mehr als nur einen zufälligen alten Text:
  unfertige Gedanken, Zeitfäden, entfernte Wort-Echos und ältere Funde.
- Funken können Beziehungen zu anderen Dokumenten erhalten.

### 5.3 Schnipsel

- Klassischer chronologischer Faden.
- Neuer freier Modus auf großer Fläche.
- Deterministische freie Positionen, damit Layout nicht bei jedem Start springt.
- Fläche wächst mit der Menge; frei scroll- und durchsuchbar.
- Schnipsel können in Blatt, Heftseite, Szene, Clusterblase oder Wort verwandelt
  beziehungsweise dort eingeklebt werden.
- Original kann beim Einkleben erhalten bleiben.
- Bilder und Text werden berücksichtigt.

### 5.4 Blätter

- Eigenständige Texte mit Sortierung.
- Rich Text und Plain Text.
- Duplizieren.
- An frei gewählter Position als Seite in ein Heft einheften.
- Seite später wieder zu einem freien Blatt machen.
- Alternativ als sichtbare Kopie mit Tesa auf eine Heftseite kleben.
- Beziehungen und Clusterabbilder möglich.

### 5.5 Hefte

- Heftregal mit taktilen Umschlägen.
- 24 kuratierte Farben plus eigene Farben.
- Kombinierbare Vorder-/Zweitfarbe und Bandfarbe.
- Muster: Leinen, diagonal, Punkte, Rahmen, Welle, schlicht.
- Papier: liniert, kariert, blank, Punkte, breit.
- Zwei Ansichten:
  - `seiten`: einzelne Seiten mit Blättern;
  - `rolle`: fortlaufend scrollbar.
- Automatischer Seitenwechsel ist standardmäßig aktiviert.
- Lange Eingaben und große Pastes werden in weitere Seiten aufgeteilt.
- Rich-Text-Teilung benutzt DOM-Range/Struktur und erhält Formatierung soweit
  praktisch möglich.
- Plain-Text-Teilung bevorzugt Wort-/Zeilengrenzen.
- Texte bleiben vollständig erhalten; Smoke-Test prüft 850 Wörter über 8 Seiten.
- Zettel und Fotos können befestigt werden als:
  - Tesa;
  - Reißzwecke;
  - lose aufgelegt.
- Befestigung kann visuell geändert werden.
- Zeichnen/Kritzeln auf Seiten mit Farbe, eigener Farbe, Dicke, Radierer, Undo.
- Hefte können Projekten zugeordnet werden.
- Hefte können als Kapitel/Szenen in ein Projekt kopiert werden; das Originalheft
  bleibt bestehen, Quellenbeziehungen werden angelegt.

### 5.6 Rich Text und Schreiben

- Bold, italic, underline, strike.
- Listen, geordnete Listen, Blockzitat.
- H1, H2, H3.
- Textausrichtung.
- freie Schriftgröße über Slider.
- freie Textfarbe.
- freie Markierfarbe.
- sowohl Schreibraum als auch Heftseiten nutzen den Rich-Editor.
- Sanitizer erlaubt nur definierte Tags und sichere Inline-Stile.
- Ereignisattribute, Script, Bilder und fremde gefährliche Elemente werden entfernt.
- Klartextspiegel bleibt für Suche, Statistik und Sync erhalten.
- Schreibmaschinen-Scrolling, Fokusmodus, Suche/Ersetzen, Stände und Sprints bleiben.

### 5.7 Beziehungen und „Dinge ineinander“

Neue zentrale Datei: `src/39-beziehungen.js`.

Beziehungsarten:

- gehört dazu
- inspiriert
- erklärt
- widerspricht
- spiegelt
- Fortsetzung von
- Figur / Ort

Strukturelle Beziehungen (`parent`, `projekt`, `projektRef`, `quelle`) und sichtbare
`bezug`-Dokumente werden gemeinsam dargestellt. Selbstbeziehungen und Dubletten
werden verhindert.

Unterstützte Aktionen:

- Blatt an eine konkrete Heftposition;
- Schnipsel/Blatt auf Heftseite kleben;
- Dokument auf Clusterbrett spiegeln;
- Heft Projekt zuordnen oder lösen;
- Heft als Kapitel/Szenen in Projekt kopieren;
- beliebige sichtbare Dokumente semantisch verbinden;
- Beziehungen wieder lösen.

### 5.8 Projekte und Cluster

- Projekte besitzen Kapitel und Szenen.
- Hefte können Projektreferenz haben.
- Kopieren eines Hefts erzeugt Kapitel plus Szenen und Quellenbezüge.
- Cluster können Abbilder anderer Dokumente enthalten.
- Kanten und Bezüge werden beim Löschen ihrer Ziele mitbereinigt.
- Geisterverweise (`projektRef`, `quelle`) werden entfernt und bei Undo restauriert.

### 5.9 Persönliche Wortkisten

Seit VANI 5.1:

- `wortkiste` ist ein eigener Dokumenttyp.
- Eigene Kisten mit Titel, Notiz und Farbe.
- Alte Wörter ohne gültige Kiste erscheinen als „Lose Wörter“.
- „Alle Wörter“ zeigt den gesamten Schrank.
- Mehrfachzugabe per Komma, Semikolon oder neuer Zeile.
- Pro Import maximal 500 Einträge; Ausdruck maximal 160 Zeichen.
- Normalisierte Dubletten innerhalb einer Kiste werden vermieden.
- Suche umfasst Wort und Wortnotiz.
- Sortierung A–Z, zuletzt geändert oder älteste zuerst.
- Favoriten werden oben angeheftet.
- Wortzettel besitzen optionale Notiz, z. B. Bedeutung, Beispielsatz oder Synonyme.
- Verschieben oder Kopieren in andere Kisten.
- Schütteln zieht drei unterschiedliche Wörter aus aktueller Kiste oder Gesamtbestand.
- Zufallsgriff ist Fisher-Yates-artig, begrenzt, terminiert bei kaputter Zufallsquelle
  und verändert die Ursprungsliste nicht.
- Löschen nur der Kiste lässt Wörter lose.
- Löschen samt Inhalt verschiebt alles als Bündel in den Papierkorb.
- Undo restauriert auch frühere `parent`-Zuordnungen.
- Wortkisten erscheinen in allgemeiner Suche und Beziehungswähler.
- Wortkisten und Wörter synchronisieren wie alle anderen Dokumente.

### 5.10 Goodnotes

- Eigener stiller Raum, keine Zerlegung in Schnipsel oder Blätter.
- Importiert PDF, Bilder und `.goodnotes`-Originale als Kopie.
- Titel, Stichwörter und Notiz.
- Fingerabdruck gegen Dubletten.
- Eigene Suche nur im Archiv.
- Bewusst nicht in der globalen Suche, damit importierte Archive nicht spammen.
- Metadaten synchronisieren immer; große Originalmedien nur bei aktivierter
  `goodnotesSync`-Option.
- Kein echter Zwei-Wege-Live-Sync mit der Goodnotes-App. VANI ist ein Archivimport.

### 5.11 Faden und Suche

- Verschlüsseltes historisches Fadenpaket `faden.enc` kann per Passwort importiert
  werden.
- Das Passwort gehört nicht in Dokumentation oder Sourcecode.
- Globale Suche besitzt Typfilter, normalisierte Suche und begrenzte Tippfehlernachsicht.
- Treffer im Faden speichern die exakte Nachricht-ID.
- Auch wenn `#/faden` schon geöffnet ist, erzwingt der Treffer ein Neuzeichnen und
  springt exakt zur Nachricht.
- IDs mit Sonderzeichen werden ohne unsichere CSS-Selektorkonstruktion behandelt.
- Wortkisten sind suchbar; Goodnotes bleibt bewusst getrennt.

### 5.12 Klang

- 22 prozedural erzeugte WebAudio-Atmosphären, keine Audiodateien.
- Kategorien: Wetter, Wasser, Feuer, Natur, Nah & warm, Orte.
- 12 fertige Mischszenen.
- Beliebige eigene Mischungen mit Einzelreglern.
- Wahrnehmungsnähere Lautheitskurve statt linearer, zu leiser Regelung.
- Testton und „Klang neu wecken“.
- iOS-Medienbrücke über ein dynamisch erzeugtes kleines WAV/HTML-Audioelement.
- Neuaufbau bei `interrupted`, `suspended`, Hintergrundrückkehr, `pageshow` und
  sichtbarem Stillstand.
- Ausstehende Timer und Audio-Nodes werden bei Stop bereinigt.
- Trotzdem bleibt ein externer WebKit-Plattformfehler möglich: Installierte iOS-PWAs
  können einen „running“-AudioContext melden, der nach Hintergrundbetrieb stumm ist.
  Die App mitigiert das, kann WebKit aber nicht vollständig reparieren.

### 5.13 PWA, Home-Bildschirm und Updates

- stabile Manifest-ID und Start-URL;
- Service Worker Version 5.1.0;
- Navigation network-first mit Offline-Fallback;
- statische Assets Cache-first plus Hintergrundaktualisierung;
- alte Caches werden bei Aktivierung entfernt;
- Updatehinweis mit „Neu laden“;
- expliziter Updateknopf in Feinheiten;
- `registration.update()`, Aktivierung eines wartenden Workers und Reload;
- gleiches Home-Bildschirm-Icon nach Updates;
- Anleitung für blockiertes iPadOS-Löschen in der App/Dokumentation.

### 5.14 Desktop-App

- Electron 43, Windows x64 Setup und Portable.
- App-ID: `de.vani.schreibzuhause`.
- eigenes privilegiertes Protokoll `vani://app/`.
- `nodeIntegration: false`, `contextIsolation: true`, `sandbox: true`.
- Navigation auf fremde Seiten gesperrt/extern geöffnet.
- restriktive Berechtigungsbehandlung.
- Sync-Geheimnisse per Electron `safeStorage`.
- atomic temp-file write für geschützte Konfiguration.
- Deinstallation löscht Appdaten absichtlich nicht.
- Desktopshortcut und Startmenüeintrag.
- `electron-updater` ist vorbereitet.
- Automatischer nativer Updatekanal ist **noch nicht konfiguriert**, da
  `desktop/config.json` keine öffentliche `updateUrl` besitzt und kein fertiger
  signierter Releasekanal vorhanden ist.
- Ein neues Setup kann über die alte Installation ausgeführt werden.

### 5.15 Synchronisation

- Optionaler privater Bereich pro Person.
- Kopplungscode enthält Serveradresse, Vault-ID, Authentifizierung und Inhaltskey in
  begrenztem, prüfbarem Format.
- AES-256-GCM vor Upload.
- Yjs/Y.Text für konfliktarmes paralleles Textschreiben.
- Y-IndexedDB für lokale CRDT-Persistenz.
- lokale Warteschlange `sync-pending` überlebt Offlinezeit und Appende.
- Dokumentmetadaten und Einstellungen werden synchronisiert.
- Medien werden authentifiziert verschlüsselt und blockweise übertragen.
- Server sieht Vault-ID, Hash des Zugriffstokens, Sequenzen, Größen und Geheimtext,
  aber keinen Klartext/Inhaltskey.
- Cloudflare/Sites-Ausgabe: D1 für Metadaten, R2 für verschlüsselte Pakete.
- Unabhängige Node-/SQLite-Ausgabe unter `sync-server/`.
- Deduplizierung, Reihenfolge, Bereichsisolation, Bodylimits und Authfehler getestet.

## 6. Wichtige tatsächlich gefundene und behobene Fehler

Die Arbeit war nicht nur Featurebau. Unter anderem wurden diese Bugs gefunden:

1. **Rich-Toolbar `ReferenceError: title is not defined`**
   Ursache: freier Bezeichner statt `title: titel`. In `src/35-richtext.js` behoben
   und mit Quellvertrag abgesichert.

2. **Klangregler bewegten sich, aber iPad-PWA blieb stumm**
   Lautheitskurve, Benutzer-Geste, Medienbrücke, Neuaufbau und Testton ergänzt.

3. **Faden-Suche sprang auf offener Route nicht neu**
   Exaktes Ziel in `sessionStorage`, erzwungenes Neuzeichnen und sichere ID-Suche.

4. **„Zaehlungen“ statt „Zählungen“**
   sichtbare Texte und weitere ae/ue-Stellen bereinigt.

5. **Große Rich-Text-Pastes konnten Seitenlogik verlieren**
   strukturtreue Rich-Aufteilung und reale 850-Wort-Smoke-Prüfung ergänzt.

6. **Potenzielle CSS-/HTML-Injektion aus Sicherungen**
   zentrale Begrenzung und Sanitizer für Farben, Rich HTML, Positionen, Mischungen,
   Zähler, IDs und bekannte Enumerationen.

7. **Projektlöschung hinterließ Geisterverweise**
   `projektRef` und `quelle` werden im Papierkorbbündel protokolliert, entfernt und
   bei Undo restauriert.

8. **Wortkisten-Löschung hätte bei Undo die Einsortierung verloren**
   `loesche(..., kinderDerWurzelBehalten)` und `parent`-Referenzrestauration ergänzt.

9. **Erster Wortkisten-Zufallsgriff benutzte einen Einzelelement-Zufall wie ein Array**
   Beim neuen UI-Smoke entdeckt; durch robusten `wortZufallsgriff` ersetzt und
   dauerhaft getestet.

10. **Linter lief in generierte Hosting-Pakete und erzeugte Tausende Scheinfunde**
    Build-/Work-Verzeichnisse in `hosting/eslint.config.mjs` ausgeschlossen; echte
    Next-Link-Warnung auf der Fallbackseite behoben.

11. **Service-Worker-/Icon-Updateannahmen waren unklar**
    stabile Identität, Netzwerkstrategie, Updateknopf und klare Nutzeranleitung.

12. **Ressourcen- und Grenzrisiken**
    Importgrößen, Dokumentfelder, Profile, Kisten, Textlängen, Sync-Bodies,
    Audiopegel, Positionen und Serverantworten begrenzt.

## 7. Wo welche Änderung hauptsächlich lebt

| Bereich | Primäre Dateien |
|---|---|
| Design, Responsive, Animation | `src/10-style.css` |
| Kern, IndexedDB, Dokumente, Papierkorb, Sanitizing | `src/30-core.js` |
| lokale Profile | `src/29-profile.js` |
| verschlüsselter Client-Sync | `src/31-sync.js` |
| Rich Text und automatische Rich-Aufteilung | `src/35-richtext.js` |
| Medienhelpers | `src/38-media.js` |
| Beziehungen, Einheften, Einkleben, Projektkopien | `src/39-beziehungen.js` |
| Navigation | `src/40-router.js` |
| Zuhause, Funken, Wieder-Funde | `src/41-zuhause.js` |
| Schnipsel/Freifläche/Verwandlungen | `src/42-schnipsel.js` |
| Blätter | `src/42b-blaetter.js` |
| Faden | `src/42c-faden.js` |
| Goodnotes | `src/42d-goodnotes.js` |
| Hefte, Seiten, Zeichnen, Autopaginierung | `src/43-hefte.js` |
| Projekte | `src/44-projekte.js` |
| Vollbild-Schreibraum | `src/45-schreibraum.js` |
| Cluster | `src/46-cluster.js` |
| Wortkisten und Wörter | `src/47-woerter.js` |
| globale Suche | `src/48-suche.js` |
| Einstellungen, Profile, Sync, Updates, Sicherung | `src/49-feinheiten.js` |
| WebAudio-Engine und Atmosphären | `src/50-audio.js` |
| Klangraum-UI | `src/51-klangraum.js` |
| Start, Migration, SW und Lifecycle | `src/60-boot.js` |
| Webbuild | `werkzeug/build-web.mjs`, `build.sh` |
| Testsandbox | `test/sandkasten.mjs` |
| Edge-/Regressionstests | `test/kern-edge.mjs` |
| bestehende Kernverhalten | `test/lauf.mjs` |
| Verträge/Struktur | `test/vertraege.mjs` |
| Client-/Server-Sync-Tests | `test/sync-client.mjs`, `test/sync-server.mjs` |
| Desktop | `desktop/main.cjs`, `desktop/preload.cjs`, `desktop/config.json` |
| eigenständiger Sync-Server | `sync-server/server.mjs` |
| Sites-Sync-Worker | `hosting/worker/index.ts` |
| Sites-Projekt | `hosting/` |
| Service Worker / Manifest | `sw.js`, `manifest.json` |

## 8. Bewusste Grenzen und ehrliche Nicht-Features

Claude darf diese Punkte nicht als bereits fertig darstellen:

1. **Kein zentrales E-Mail-/Cloudkonto.** Profile sind lokal; Sync koppelt Vaults.
2. **Kein serverseitiges Passwort-Reset.** E2E-Geheimnisse sind nicht recoverbar.
3. **Kein echter Live-Goodnotes-Zweiwegesync.** Es ist ein separater Archivimport.
4. **Kein öffentlicher nativer Desktop-Autoupdater.** Setup-Update ist derzeit nötig.
5. **Windows-Installer ist nicht über die öffentliche VANI-Seite herunterladbar.**
   Die Datei liegt lokal im Releaseordner und muss z. B. per Cloud/USB verteilt werden.
6. **Spotify-Integration ist noch nicht implementiert.** Desktoparchitektur erlaubt
   später zusätzliche Features, aber Spotify ist nur Zukunftsidee.
7. **Keine gebauten macOS-/Linux-Releases.** Targets sind vorbereitet, gebaut wurde
   Windows x64.
8. **WebKit-Audiofehler kann nicht vollständig von Appcode garantiert behoben werden.**
9. **Die öffentliche URL ist öffentlich erreichbar**, aber persönliche Inhalte sind
   lokal beziehungsweise Ende-zu-Ende verschlüsselt. Öffentlich bedeutet nicht, dass
   Nutzerdaten öffentlich sind.
10. **GitHub ist seit VANI 5.2.0 wieder auf dem lokalen Stand** (Push am 21. August
    2026 nach ausdrücklicher Nutzerfreigabe „veröffentliche"). Damit ist auch die
    GitHub-Pages-Adresse `https://thekeveldikev.github.io/vani/` aktuell — dort hängt
    die ursprüngliche iPad-Installation des Nutzers. Siehe Abschnitt 11.

## 9. Externes Material

Der Nutzer verwies auf:

- `C:\Users\kevin\Desktop\Chat\nachrichten2.txt`
- daneben existiert auch `C:\Users\kevin\Desktop\Chat\nachrichten.pdf`

Die Korrektur des Nutzers war ausdrücklich: Die relevante zweite Datei ist die
TXT-Datei, nicht eine vermeintliche `nachrichten2.pdf`. Sie enthält persönliche
Nachrichten und soll nicht in das Repository kopiert oder breit ausgegeben werden.
Nur lesen, wenn eine konkrete Aufgabe den Inhalt benötigt.

## 10. Empfohlener Übernahmestart für Claude

1. `git status -sb` ausführen.
2. Prüfen, dass HEAD mindestens `0301606` enthält.
3. Diese Datei vollständig lesen.
4. Danach `docs/CODEX-CHANGELOG.md` und `docs/TECHNISCHE-ARCHITEKTUR.md` lesen.
5. Vor Änderungen `npm test` ausführen.
6. Nur `src/` und echte Quell-/Testdateien bearbeiten.
7. Nach Webänderungen `npm run build:web` ausführen.
8. Relevante Regressionstests ergänzen.
9. Vor Desktop- oder Public-Release die vollständige Checkliste abarbeiten.
10. Dem Nutzer auf Deutsch, verständlich und ohne Entwicklerjargon zusammenfassen.

Der kopierfertige Prompt steht in `docs/CLAUDE-STARTPROMPT.md`.

## 11. Stand nach der ersten Claude-Runde (21. August 2026, VANI 5.2.0)

Claude hat die Übernahme vollständig durchgeführt (alle Quellen gelesen, `npm test`
69/69 als Ausgangslage) und danach in zwei Schritten weitergebaut. Commits liegen
auf `main` hinter `a02ce4a`.

### 5.1.1 — vier stille Fehler, klarere Formatleiste

- `THEMEN` in `src/30-core.js` hatte keinen Eintrag `weiss`: das weiße Thema färbte
  die Geräte-Statusleiste beige. Vertrag in `test/vertraege.mjs` prüft jetzt, dass
  jede in den Feinheiten angebotene Stimmung eine Statusleistenfarbe hat.
- Zettel, Fotos und Blasen ohne `pos` (beschädigter Import) stürzten beim Anfassen
  bzw. beim Bauen eines Bretts ab. `sauberesDokument` ergänzt für diese Typen eine
  Position, `positioniere` in `src/43-hefte.js` repariert zur Laufzeit.
- Formatleiste: `justifyRight` fehlte (die Doku versprach es), dazu Überschrift
  (`h2`) und Absatz (`p`); Ausrichtung jetzt mit eigenen Icons (`ausLinks` …).
- `src/48-suche.js`: ein beschädigter Suchverlauf in `localStorage` ließ die Suche
  nicht mehr aufgehen → `leseLetzteSuchen()` mit Schutz.
- `zeigeDeck` schließt die oberste Lage mit Escape; alle `setPointerCapture`-Aufrufe
  sind gegen Zeiger-Rennen abgesichert; Räume kommen mit `raum-kommt`-Animation an.

### 5.2.0 — die Anleitung in der App

- Neue Quelle `src/52-anleitung.js` (Buildreihenfolge: nach `51-klangraum.js`, vor
  `60-boot.js`): Datenmodell `ANLEITUNG` (23 Kapitel, Abschnitte mit Absätzen,
  Schritten, Beispiel, Merke), reine Funktionen `anleitungSuche` und
  `anleitungHervorheben`, Overlay `oeffneAnleitung(kapitelId?)` /
  `schliesseAnleitung()` mit Kapitelnavigation, Live-Suche, „Aufschlagen"-Sprung in
  den jeweiligen Raum und Escape. Einstieg: Karte ganz oben in den Feinheiten plus
  Buch-Symbol im Feinheiten-Kopf. Ton absichtlich in der ersten Person („von mir
  aufgeschrieben"), kein Tutorial-Duktus.
- `test/kern-edge.mjs` prüft Vollständigkeit (jeder Raum aus `ALLE_RAEUME` hat ein
  Kapitel, das zu ihm führt), eindeutige IDs, Suche und Hervorhebung.
  Wer einen Raum hinzufügt, muss ein Kapitel ergänzen — der Test erzwingt es.
- `syncStandardServer()` in `src/31-sync.js` schlägt auf reinen Seiten (GitHub
  Pages, `*.pages.dev`, `file:`) den öffentlichen Dienst `SYNC_STANDARD_DIENST`
  (`https://vani-schreibzuhause.craftkey.chatgpt.site`) vor; auf eigenen
  HTTPS-Hosts weiterhin `location.origin`, lokal `localhost`.

Qualitätsstand: `npm test` 77/77, Hosting 2/2, Lint sauber, paketierter Desktop-Smoke
auf 5.2.0 bestanden, Browser-Verifikation von Anleitung, Formatleiste, Escape und
Weiß-Thema.

### Historischer Veröffentlichungs-Zwischenstand vor VANI 5.2.1

- **GitHub / GitHub Pages:** `origin/main` wurde nach Nutzerfreigabe auf den lokalen
  Stand gepusht. `https://thekeveldikev.github.io/vani/` (Pages, Branch `main`,
  Pfad `/`) liefert damit VANI 5.2.0. **Dort hängt die ursprüngliche iPad-Installation
  des Nutzers** — sie aktualisiert sich hinter demselben Icon.
- **Sites (`https://vani-schreibzuhause.craftkey.chatgpt.site`):** Claude besitzt das
  Sites-Hostingwerkzeug nicht. Diese Adresse zeigt weiterhin VANI 5.1.0, bis Codex
  eine neue Version des bestehenden Projekts `appgprj_6a8786eb79448191acff5186595d06ec`
  speichert und deployt (Ablauf in `docs/TEST-BUILD-DEPLOYMENT.md` §13). Der
  Sync-Dienst (`/v1`) dort läuft unverändert und wird von beiden Adressen benutzt.
- Beide Adressen sind dieselbe App, aber **getrennte Datenbestände** (Browser trennt
  nach Herkunft). Zusammenführen geht über den Sync-Bereich (Kopplungscode).
- Windows: `release/VANI-5.2.0-x64-Setup.exe` und `…-Portable.exe` lokal gebaut,
  nicht öffentlich verteilt.

### Historischer Codex-Auftrag — nach Abschnitt 12 nicht mehr verwenden

    Arbeite in C:\Users\kevin\VANI. Der lokale Stand main = origin/main ist VANI
    5.2.0 und vollständig getestet (npm test 77/77, hosting npm test 2/2, lint sauber,
    Desktop-Smoke bestanden). Bitte nur veröffentlichen, nichts umbauen: npm run
    build:web, in hosting npm test und npm run lint ausführen, dann mit der
    Sites-Hostingfunktion eine neue Version des bestehenden Projekts
    appgprj_6a8786eb79448191acff5186595d06ec
    (https://vani-schreibzuhause.craftkey.chatgpt.site, Konfiguration
    hosting/.openai/hosting.json) speichern und öffentlich deployen. Keine zweite Site,
    keine Bindings ändern. Danach mit Cache-Busting prüfen, dass APP_VERSION 5.2.0
    ausgeliefert wird, und mir die Deploymentversion nennen.

## 12. Verbindlicher Ein-Adress-Stand ab VANI 5.2.1

Dieser Abschnitt ersetzt die Veröffentlichungsannahmen aus Abschnitt 11, soweit sie
sich widersprechen.

### Eine App, ein Icon

Die einzige sichtbare und installierbare Web-App ist:

    https://thekeveldikev.github.io/vani/

Hier hängen iPad, iPhone, Android und Browser-PWA. Web-Updates werden nach Tests auf
origin/main gepusht und kommen über den Service Worker hinter demselben Icon an.
Claude kann diesen normalen Weg vollständig bedienen.

### Sites ist kein zweites VANI mehr

Die Adresse:

    https://vani-schreibzuhause.craftkey.chatgpt.site

ist ausschließlich Infrastruktur:

- /v1 bleibt der Ende-zu-Ende-verschlüsselte Sync-Dienst;
- normale Besuche der Startseite werden zur einzigen GitHub-App geleitet;
- der frühere Sites-Service-Worker wird stillgelegt und seine Caches werden entfernt;
- ein absichtlicher Rettungsmodus kann alte, nur unter dieser Origin vorhandene
  lokale Daten noch öffnen, sichern oder synchronisieren;
- sein genauer Pfad ist
  `https://vani-schreibzuhause.craftkey.chatgpt.site/rettung.html?rettung=1&kein-sw=1`;
- die Rettungsfassung darf nicht neu zum Home-Bildschirm hinzugefügt werden.

Dadurch gibt es für Nutzer keine zweite App, keine zweite Updatequelle und keinen
zweiten normalen lokalen Bestand.

### Profile, Accounts und Mehrgeräte-Sync

- Profile sind weiterhin lokale Passwort-Türen pro Gerät.
- Passwörter werden nicht übertragen und nicht serverseitig gespeichert.
- Beide Personen erhalten getrennte Profile und getrennte private Bereiche.
- Nur Geräte mit demselben Kopplungscode teilen denselben Inhalt.
- GitHub-PWA, Handy und Desktop verwenden alle den Sites-/v1-Tresor im Hintergrund.
- Offlineänderungen warten lokal und werden später konfliktarm zusammengeführt.
- Der Desktop bleibt eine eigene Hülle; sein Programmupdate braucht weiterhin eine
  neue Setup-Datei, seine Inhalte synchronisieren dennoch live.

### Wann Claude Sites braucht

Bei normalen Änderungen an Oberfläche, Schreiben, Heften, Suche, Klang, Anleitung,
Profilclient oder PWA braucht Claude Sites nicht. Bauen, testen und origin/main
pushen genügt.

Nur wenn hosting/worker, das v1-Protokoll, D1/R2, Serverlimits oder der Rettungsweg
verändert werden, muss Codex das bestehende Sites-Projekt neu deployen. Das ist
selten und kein Teil jedes App-Updates.

## 13. Stand nach der zweiten Claude-Runde (21. August 2026, VANI 5.3.0)

### Kritzeln: gezeichnet ist jetzt gleich gezeichnet

Der Nutzer meldete, Striche erscheinen „versetzt, zu dick, komisch“. Zwei echte
Ursachen, beide reproduziert:

1. **Eine `<canvas>` ist ein ersetztes Element.** Mit `position:absolute; inset:0`
   und `width:auto` zeigt sie sich in ihrer **Attributgröße**, nicht gedehnt. Weil
   `canvas.width = breite * dpr` gesetzt wurde, war die Fläche auf einem Retina-iPad
   **doppelt so groß** wie das Papier — jeder Strich saß versetzt und zu dick.
   Fix: `.kritzelflaeche` bekommt `width:100%; height:100%`.
2. **Die Werkzeugleiste floß im Layout mit** (`position:sticky`, in `.inhalt`
   eingehängt). Gemessen wurde 523px, danach war die Seite 508px breit und 134px
   tiefer. Fix: die Leiste hängt an `document.body` und ist `position:fixed`.

Zusätzlich neu aufgebaut: Striche werden als **auf die Breite normierte Punktfolgen**
gespeichert statt nur als Pixel. Daraus folgt ohne Bildspeicher:

- **Rutschfestigkeit:** eine Layoutänderung verschiebt nichts mehr (ResizeObserver).
- **Mehrfaches Zurück und Wiederherstellen** statt eines einzigen Undo-Schritts.
- **Alles löschen** als eigener Eintrag in der Strichliste — auch das ist rückgängig.
- **Abbrechen** neben Fertig; vorher konnte man eine Zeichnung nicht verwerfen.
- Stiftdruck nur noch bei echtem Stift (`pointerType === 'pen'`), Radiererbreite
   hängt an der eingestellten Dicke statt an einem festen Mindestwert.

Verifiziert im Browser: Linie bei y=99,5 statt 100 (reine Kantenglättung),
gespeichertes Bild exakt 523×667 = Papiergröße, Strich überlebt einen Breitenwechsel
von 508 auf 361 Pixel an derselben relativen Stelle.

### Weiterer echter Fund

`blatt.append(skizzenbild, titel, formatleiste, text, werkzeuge)` — bei einer nicht
formatierten Seite ist `formatleiste` `null`, und die native `append`-Methode setzt
dafür den sichtbaren **Text „null“** auf jede schlichte Heftseite. Jetzt mit
`.filter(Boolean)`. Der `el()`-Helfer filtert selbst; native `append`-Aufrufe nicht.

### Faden nicht mehr öffentlich (Nutzerentscheidung „Weg B“)

`faden.enc` (549 KB persönlicher Chat, verschlüsselt) lag öffentlich abrufbar auf
GitHub Pages. Jetzt: aus der Git-Verwaltung genommen, in `.gitignore`, aus dem
Service-Worker-Kern und aus `hosting/scripts/copy-vani.mjs` entfernt.

**Wichtig:** Die Datei aus dem Offline-Kern zu nehmen ist Pflicht — `cache.addAll`
scheitert an einer fehlenden Datei und hätte die gesamte Offline-Installation
zerstört.

Wege zum Faden bleiben: gekoppelter Sync-Bereich, die Desktop-App (bündelt
`faden.enc` weiter über `package.json` → `files`) und `fadenPaketHolen()` mit
Dateiauswahl von Hand. Die Datei bleibt lokal im Arbeitsverzeichnis liegen.

### Privatsphäre im öffentlichen Repo

Echte Vornamen standen in `test/lauf.mjs` (WhatsApp-Beispielzeilen) und in drei
Dokumenten — entgegen Regel 3.3. Entfernt; ein Vertragstest hält ausgelieferten
Code und Testdaten dauerhaft frei davon.

### Warum das Repo öffentlich bleibt

Nicht wegen des Syncs — der Tresor akzeptiert jede Herkunft
(`Access-Control-Allow-Origin: *`) und funktioniert auch aus der Desktop-App ohne
Webadresse. Öffentlich ist allein die Bedingung für kostenlose GitHub Pages. Ein
privates Repo bräuchte GitHub Pro; das wurde dem Nutzer als Weg A angeboten und
vorerst nicht gewählt.

Qualitätsstand: `npm test` 82/82, Hosting 2/2, Lint sauber.

## 14. Stand nach der dritten Claude-Runde (21. August 2026, VANI 5.4.0)

### Einfügen aus fremden Apps (Goodnotes, PDF, Notizen)

Der Nutzer meldete „seltsame Formatierungsdinge“ beim Kopieren aus Goodnotes.
Reproduziert mit echtem Zwischenablage-HTML; vier Ursachen:

1. `sauberesRichHTML` behält `color`, `background-color` und `font-size`. Aus
   `12.0pt` wurde `12px` (winzig), aus `rgb(0,0,0)` schwarzer Text, der auf dem
   dunklen Papier der Themen Tinte und Kerze unlesbar ist, dazu weiße Kästen.
2. Nicht erlaubte Elemente wurden durch ihren `textContent` ersetzt — aus einer
   Tabelle wurde „Zelle AZelle B“, aus `<section><h4>` ein zusammengeklebtes Wort.
3. Ohne `text/html` griff gar kein Filter.
4. `richReinerText` arbeitet auf einem **losgelösten** `div`; dort liefert
   `innerText` keine Zeilenumbrüche. Der Klartextspiegel jeder formatierten Seite
   klebte damit zusammen — sichtbar in Suche, Export und Wortzählung.

Neu in `src/35-richtext.js`: `einfuegeHTML()` und `einfuegeAusText()` bauen fremdes
HTML in ruhige Blöcke um (Absätze, Überschriften h1–h3, Listen, Zitate, b/i/u/s),
trennen Tabellenzellen und Abschnitte und lassen fremde Größen, Farben,
Hintergründe und Ausrichtungen draußen. `richReinerText` setzt Zeilen selbst.

### Dritte Heftansicht „Am Stück“

`heft.ansicht` kennt jetzt `fluss` (Sanitizer erweitert). `zeigeFluss()` rendert
alle Seiten in einem `.fluss-bogen` ohne Seitenkanten, ohne Seitenzahlen und ohne
automatischen Umbruch; Werkzeuge und leere Titelzeilen treten zurück, bis das
Stück den Fokus hat. Gedacht für Lesen und für große Textmengen von außen.

### `textHereinholen()`

Heft-Menü → „Text aus einer anderen App hereinholen“: ein Einfügefeld, das den
Filter benutzt und den Inhalt als Seite ablegt. Notwendig, weil ein verwaltetes
iPad die Dateiauswahl für alles außer Goodnotes-Dateien sperrt — Einsetzen geht
immer.

### Systematischer Dialogfehler

`zeigeDeck(kasten, () => res(null))` löst beim Schließen `null` aus. Wer erst
`zu()` ruft und danach `res(wert)`, verliert sein Ergebnis still. Betroffen war
`eigenerFunkeAnlegen` in `src/41-zuhause.js`: die Funkenkiste frischte nach dem
Anlegen nicht auf, und Zuhause wechselte nicht auf „Meine“. Ein Vertragstest
prüft die Reihenfolge jetzt in allen Dialogdateien.

### Berührung statt Maus

Ein `:hover`-only-Zustand hätte die Seitenwerkzeuge auf dem iPad unerreichbar
gemacht. Regel: nichts, was man braucht, darf nur per Hover erscheinen.
Nachgemessen: alle fünf Werkzeuge sind in allen drei Ansichten bei 375 px und
820 px sichtbar, groß genug und antippbar, ohne seitlichen Überlauf.

### Anleitung

Der Nutzer suchte „Zettel ankleben“ in den drei Punkten der Kopfzeile. Es gibt
zwei Mal drei Punkte: Kopfzeile = Heft-Menü, auf dem Papier = Seiten-Menü. Die
Anleitung nennt die fünf Werkzeuge jetzt einzeln und sagt ausdrücklich, dass sie
auf dem Papier sitzen.

Qualitätsstand: `npm test` 85/85, Hosting 2/2, Lint sauber.

## 15. Handy-Runde (21. August 2026, VANI 5.5.0)

Der Nutzer meldete vom Android-Zweithandy: „Tabs rutschen nach oben, komischer
Platz von unten“, „beim Faden holen kam kein Eingabefeld“, dazu „viele
Layoutfehler“. Alles reproduziert und an der Wurzel behoben.

### Die Seite selbst durfte scrollen

`html`/`body` waren `height: 100%` (großer Viewport), `#app` aber `100dvh`
(sichtbarer Viewport). Differenz = Höhe der Adressleiste → die ganze Seite ließ
sich schieben, die untere Leiste wanderte nach oben, darunter klaffte eine Lücke.
Jetzt: `html`/`body` mit `overflow: hidden`, `#app` an `--vvh` (visualViewport).
Einziger Scrollbereich ist `#raum`.

### Die Tastatur verdeckte die Eingabe

Ohne `interactive-widget=resizes-content` legt Chrome die Tastatur über die Seite,
ohne das Layout zu verkleinern. Ein mittig zentrierter Dialog stand damit hinter
der Tastatur — sichtbar blieb nur die Überschrift, das Feld nicht. Daher „kein
Eingabefeld“ beim Faden. Meta ergänzt; `.schleier`, `.modal` und `.menue` messen
sich zusätzlich an `--vvh`. Nachgemessen mit simulierter Tastatur (492 px):
Passwortfeld bei 227–271, Leiste über der Tastatur.

### Suche und Feinheiten waren unerreichbar

`#leiste` ist ein Grid-Element ohne `min-width: 0` und wuchs auf 582 px bei
375 px Bildschirm. Suche (511) und Feinheiten (574) lagen damit außerhalb; die
Leiste war zwar seitlich scrollbar, das aber sieht niemand. **Das ist die
wahrscheinlichste Ursache für die Nutzermeldung „viele Funktionen fehlen“.**
Jetzt liegen die Räume in `.raumrolle` (scrollt, mit Verlaufmaske), Suche und
Feinheiten stehen fest daneben und sind immer antippbar.

### Weitere Handy-Funde

- Statistik: 14 Tagesbalken passen nicht auf 375 px und wurden abgeschnitten
  (`min-width: auto` verhinderte das Schrumpfen). Auf schmalen Geräten jetzt
  sieben Tage — lieber weniger, die man liest.
- Funkenarten lagen hinter einem unsichtbaren Seitwärtsschub; jetzt umbrechend.
- Klangnamen waren 21 px hohe Schaltflächen; jetzt mindestens 40 px.
- Toasts erschienen hinter der unteren Leiste.

### „Am Stück“: eine Werkzeugreihe statt vieler

Jedes Stück brachte seine eigene Werkzeugreihe mit — in einer durchgehenden
Seite bloß Lärm. `seitenWerkzeuge(ziel, ...)` ist jetzt eine gemeinsame Funktion;
im Fluss hängt sie einmal oben am Bogen und wirkt auf das Stück mit dem Fokus,
sonst auf das letzte.

### Regel für künftige Arbeit

Nach jeder Layoutänderung bei 375 px **und** 820 px nachmessen: kein seitlicher
Überlauf, jedes Bedienelement per `elementFromPoint` wirklich treffbar, nichts nur
per `:hover` erreichbar. Vier Vertragstests halten das fest.

Qualitätsstand: `npm test` 90/90, Hosting 2/2, Lint sauber.

## 16. Welle 1 (21. August 2026, VANI 5.6.0)

Nutzerauftrag: Brainstorm plus sofortige Umsetzung der ersten Welle, Bugfixing,
mehr Looks für Hefte und Zettel, viel mehr Funken. Umgesetzt:

### Funken

`src/34-inhalt.js`: FUNKEN 70→163, WER/WO/ABER je 16→40 (64.000 Kombinationen),
FRAGEN/FORMEN/SÄTZE je 10→40, neu `FUNKE_FIGUREN` (30) und `FUNKE_WENDUNGEN` (25).
`FUNKE_ARTEN` ist die eine Quelle für Zuhause und Wörter. Test prüft Mindestmengen,
Eindeutigkeit und die Grammatik der Wer·Wo·Aber-Teile (Komma-Enden, aber-Anfang).

### Hefte und Zettel

- `heft.papierfarbe` (hell|weiss|creme|kraft|nacht) und `heft.rand` (Randlinie),
  im Atelier wählbar; `papierKlassen(heft, extra)` baut die Klassen für Seite und
  Flussbogen. Sanitizer-Whitelist erweitert.
- `heftInhalt(heft, wohin)`: Seitenliste mit Titel/erster Zeile, Wörtern, Angeklebtem,
  Lesezeichen; Knopf im Heftkopf (Icon `inhalt`). Springt in jeder Ansicht über
  `sessionStorage.zielSeite`, das jetzt zentral über `zielAufnehmen()` genau einmal
  eingelöst wird (vorher folgte die Anzeige einer verschobenen Seite nicht).
- Seiten-Menü: Lesezeichen hierher (öffnet das Heft beim nächsten Mal dort, nur
  wenn in dieser Sitzung noch keine Seite gemerkt ist), Seite nach vorn/hinten,
  Seite verdoppeln (mit Zetteln, ohne Fotos/Kritzelei).
- Zettel: `ZETTELFARBEN` (8), `zettel.schrift` (hand|klar|serif), Form
  (schmal/normal/breit = pos.w 22/30/46), „Gerade rücken“.

### Projekte: Figuren & Orte

Neuer Typ `figur` (parent = Projekt, Felder titel/art/notiz/ord). `baueFigurenUndOrte`
zeigt Chips mit Vorkommenszählung in Szenen; `[[Name]]` springt über
`findeNachTitel` automatisch hin; `oeffneDoc` öffnet das Projekt; Suche hat die
Gruppe „Figuren & Orte“; `docIcon` kennt `figur`. Papierkorb: Figuren hängen am
Projekt und gehen mit ihm in den Korb und zurück (über `_nachfahren`).

### Vorlesen

`vorlesen(text, knopf)` / `vorlesenStopp()` in `src/45-schreibraum.js` über
`speechSynthesis`: deutsche Stimme bevorzugt, lange Texte in ~700-Zeichen-Stücke
(WebKit bricht lange Äußerungen ab), Tempo `D.einst.vorleseTempo`. Knöpfe im
Schreibraum, im Blatt-Menü und in der Leseansicht. Schließen stoppt.

### Suche, Zahlen, Blätter, Boot

- `schlagwortIndex(docs, max)` (30-core): #wort über alles, je Dokument einmal,
  Goodnotes ausgenommen; Wolke im Leerzustand der Suche.
- `jahresRaster(tage, wochen, jetzt)` (30-core): 7×Wochen, Montag-Start, Zukunft
  null, Stufen relativ zum Maximum im Fenster; Rendering in den Feinheiten (53 bzw.
  26 Wochen unter 620px). Der Test fand sofort einen Randfall: `wochen = 0` fiel auf
  53 zurück — behoben.
- Blätter: `gepinnt` (Sanitizer: boolean), oben in jeder Sortierung.
- `startAuftrag(search)` (30-core) + Boot: `manifest.json` bekommt `share_target`
  (GET, ./) und `shortcuts`; id/start_url/scope bleiben `./` (Vertragstest). Geteilter
  Text wird Schnipsel, die Adresse wird per `history.replaceState` wieder sauber.
  iOS unterstützt beides für Web-Apps nicht — die Anleitung sagt das.

Qualitätsstand: `npm test` 97/97, Hosting 2/2, Lint sauber.

### Ideen für spätere Wellen (nicht umgesetzt)

Zeitstrahl-Raum (alles nach Tagen), Zettel-Checklisten, Bilder auf Brettern,
Brett-Export als Bild, Szenen-Wortziele, Projekt-Export als Markdown/ZIP,
Schreibsitzungs-Protokoll, app-weite Schrift- und Akzentwahl, Reime/Wörter-Werkzeug,
Klang-Einschlaftimer, Zufallsfund-Knopf, Zitate-Sammlung, Spotify (Desktop).

## 17. Welle 2 (22. August 2026, VANI 5.7.0)

### Echte Ambiences — und die Lizenzfrage

Der Nutzer wünschte echte Aufnahmen statt gerechneter Klänge und gab die
BBC-Sammlung ausdrücklich frei („bleibt nur lokal“). **Diese Prämisse stimmt
faktisch nicht:** Das Repo ist öffentlich, GitHub Pages liefert jede Datei
weltweit abrufbar aus. Die BBC-Sammlung auf archive.org trägt keine freie Lizenz
(RemArc: privat/Bildung/Forschung, keine Weiterverbreitung).

Entscheidung nach Rücksprache: Die Aufnahmen liegen in `klang/` und werden
mitgeliefert — der Nutzer hat das ausdrücklich freigegeben und trägt die
Entscheidung. **Für künftige Arbeit gilt: keine weiteren geschützten Aufnahmen
hinzufügen, ohne die Lizenzlage erneut zu prüfen.** Der bessere Weg für mehr
Material ist „Eigener Klang“ (siehe unten): Dateien landen in IndexedDB und im
verschlüsselten Sync, nie im Repo.

Beschaffung (`werkzeug`-fremd, nur lokal gelaufen): archive.org-Metadaten
ausgewertet, 26 Atmosphären kuratiert, per `ffmpeg-static` je ein ruhiger
70-Sekunden-Abschnitt geschnitten, leicht normalisiert und als Opus 56 kbit/s
kodiert: **≈450 KB statt 4–15 MB je Aufnahme**.

**Nachtrag (VANI 5.8.0): 39 freie Aufnahmen dazu, Fundus jetzt 65 (26,9 MB).**
Diese stammen aus vier Sammlungen unter **CC0 bzw. Public Domain Mark** —
SSE Library: AMBIENCE, Valentino Sound Effects Library, Nature Sounds /
Sound Therapy, GOLD TAPE: Ambience. Damit ist die Lizenzfrage für den größeren
Teil des Fundus entschärft: Regen, Gewitter, Donner, Meer, Brandung, Sturm auf
See, vier Windstärken, Bach, Wasserfall, Grillen, Dschungel, Sumpf, Kaminfeuer
und rund zwanzig Orte sind frei. Jeder gewebte Klang hat nun eine echte
Entsprechung. Die Herkunft steht je Aufnahme im Katalog und in der App.

Drei Dinge, die beim Beschaffen Zeit kosteten und beim nächsten Mal nicht
wieder kosten müssen:

1. **archive.org liefert ~35 KB/s**, unabhängig von der Zahl paralleler
   Verbindungen — die Bandbreite wird geteilt, mehr Spuren bringen fast nichts.
2. **`fetch` ohne Zeitgrenze hängt unbegrenzt**, wenn die Gegenseite die
   Verbindung offen lässt und nichts mehr schickt. Der Wiederhol-Mechanismus
   greift dann nie, weil der Aufruf gar nicht zurückkommt. Nötig ist ein
   Wächter, der den Datenstrom beobachtet und abbricht, wenn N Sekunden kein
   Byte kam. Ein pauschaler Gesamt-Timeout taugt nicht: bei 35 KB/s braucht
   eine 50-MB-Datei über zwanzig Minuten, und das ist kein Fehler.
3. **Der entscheidende Hebel war `Range:`.** Gebraucht werden je nur 75–80
   Sekunden. WAV ist unkomprimiert und linear, also lassen sich aus dem Kopf
   Byterate und Datenanfang lesen und genau der gewünschte Ausschnitt abrufen;
   aus Kopf + Ausschnitt entsteht wieder eine gültige WAV-Datei. Das halbierte
   die Ladezeit (**12,6 MB statt 31 MB** je Aufnahme). Offsets müssen auf
   `blockAlign` gerundet werden, sonst verrutschen die Kanäle.

Ein Muster darf außerdem nicht nur auf den Dateinamen passen, sondern muss auf
eine **Audio-Endung** prüfen — sonst lädt es Beidateien wie `.afpk`, und ffmpeg
scheitert (genau daran starb „Werkstatt" im ersten Lauf).

### `src/53-ambience.js` — die Maschine

- **Nahtloser Loop ohne geschnittene Loops:** zwei `BufferSource` laufen versetzt,
  ihre Rampen kreuzen sich (`ambienceStimmeBauen`). Der erste Einsatz blendet in
  0,9 s auf, Wiederholungen weich über die eingestellte Zeit — sonst wartet man
  beim Antippen sekundenlang auf Stille (im Browser nachgemessen).
- **Atmen:** Lautstärke und Tiefpass wandern langsam, damit 70 s nicht nach 70 s
  klingen.
- **Lazy + Vorrat:** `ambienceBlob` holt über `fetch` mit Fortschritt, legt in
  `media` unter `ambience:1:<id>` ab. Danach offline. `sw.js` enthält bewusst
  **keine** Opus-Dateien — sonst scheitert `cache.addAll` an einer fehlenden Datei
  und die ganze Offline-Installation wäre hin (Vertragstest).
- **Klangbilder** (`typ: 'klangbild'`): Mischung + Feinheiten + Lautstärke unter
  einem Namen, `orte[]` bindet sie an Szene, Kapitel, Heft oder Projekt.
  `klangbildFuer` erbt nach oben; `klangbildFolgen` legt beim Öffnen auf.
- **Eigene Klänge** (`typ: 'klang'`): jede Audiodatei, gleichberechtigt, reist
  über den Sync mit.
- **Ausklang:** die ersten 60 % fast unverändert, dann Kurve gegen null.

### Weitere Welle-2-Stücke

- **Manuskript-Export** (`manuskriptText`, `projektHinausgeben`): Markdown mit
  sieben Schaltern und Live-Vorschau.
- **Bretter:** `gruppe` (Rahmen, nimmt beim Ziehen am Titel alles mit, was in ihm
  liegt; „eng um den Inhalt“), `brettbild` (Foto, drehbar, skalierbar),
  `brettAlsBild` malt Rahmen, Fäden mit Beschriftung, Bilder und Blasen auf eine
  Leinwand. Beide Typen bekommen im Sanitizer **eigene Grenzen** (bis 6000 px) —
  die Anlagen-Grenze von 2000 hätte große Bretter beschnitten.
- **Kleine Griffe:** Enter schickt Schnipsel/Faden ab (Umschalt+Enter = Zeile),
  Strg+S friert ein, Strg+F sucht, Strg+Enter schließt, Tab rückt ein,
  Menüs per Pfeil/Ziffern, Suchfeld im Blattstapel ab sechs Blättern,
  Lesezeit an Blättern und im Wortzähler, Funken kopieren, Wort kopieren,
  Wörterzahl im Papierkorb.

Qualitätsstand (5.8.0): `npm test` 106/106, im Browser gemessen — 65 Aufnahmen
gelistet, Regen/Donner/Brandung/Bach/Wasserfall/Sturm dekodiert (75–80 s, stereo,
Spitze −4 bis −6 dB, kein Clipping), Suche filtert nach Name und Kategorie,
eine fehlende Datei meldet sauber statt hängenzubleiben.

Früherer Stand: `npm test` 103/103, Hosting 2/2, Lint sauber, im Browser gemessen
(Ton nach 1 s hörbar, zwei Aufnahmen gemischt, Klangbild stellt wieder her,
Gruppe nimmt Blasen mit, Brett als 700×498-PNG).

## 18. Ankommen & Goodnotes (22. August 2026, VANI 5.9.0)

### Der Befund, der alles auslöste

Der dokumentierte Umzugsweg (Alles sichern → `.vani`-Datei → Sicherung
einlesen) war auf dem verwalteten Schul-iPad **tot**: `leseSicherung()` kannte
nur den Datei-Dialog, und genau der ist dort gesperrt (Managed-Open-In — nur
Goodnotes-Dateien sind wählbar). Es gab **keine Brücke ohne Datei**. Dazu die
Falle auf der alten Sites-Adresse: die Umzugsseite leitete nach **fünf
Sekunden** blind weiter — zu schnell für „Alten Bestand retten".

Recherchiert und für die Anleitung festgehalten: iPadOS gibt **jeder
Home-Bildschirm-App ihren eigenen Speicher** — auch zwei Symbole derselben
Adresse teilen nichts. (firt.dev/ios-14, WebKit-Blog zur Storage-Policy.)

### `src/49b-ankommen.js` — alles herein, auch ohne Datei

- **Erkenner (pur, getestet in `test/ankommen.mjs`):** `erkenneEinfuegeInhalt`
  → `leer | kopplungscode | sicherung | kaputt | vanitext | whatsapp |
  gegliedert | text`. Reihenfolge: das Eindeutige zuerst. `whatsappZerlegen`
  (Android- und iPhone-Format, Fortsetzungszeilen, Systemzeilen),
  `markdownZerlegen` (Rauten und Unterstreichungen, Vorspann),
  `vaniTextZerlegen` (der „Nur Texte"-Export, den es seit der ersten Fassung
  gibt — daraus entstehen wieder Projekte, Hefte mit Zetteln, Schnipsel mit
  Datum).
- **Gemeinsame Paket-Logik:** `baueSicherungsPaket({mitMedien})` und
  `sicherungEinspielen(paket, modus)` — Datei und Zwischenablage nehmen
  denselben Weg; `leseSicherung` ruft nur noch `sicherungAnnehmen`.
- **Zwischenablage hinaus:** `textInZwischenablage(promise)` schreibt ein
  `ClipboardItem` mit **Versprechen** — iOS erlaubt das Schreiben nur kurz nach
  einer Berührung, und das Packen dauert. `writeText` nach dem `await` wäre zu
  spät.
- **Zwischenablage herein:** das Feld fängt das `paste`-Ereignis ab und
  verarbeitet den Text sofort, ohne ihn ins Feld zu malen (große Sicherungen
  frieren sonst ein). `readText` als Knopf, mit höflichem Hinweis, wenn das
  Gerät die Zwischenablage nur per Einfügen hergibt.
- **Umzugshelfer** (`umzugsHelfer`): drei Wege, adaptiv (im Rettungsmodus
  aus der Sicht des alten VANI), mit direkt klickbaren Schritten.
- **Ankunfts-Zusammenfassung** (`ankunftZusammenfassen`): „3 Hefte · 41 Seiten
  · 5 Bilder · 12.300 Wörter" statt „Alles wieder da."; Dedupe gegen Vorhandenes.
- Dialog-Reihenfolge beachtet: `fertig = true; zu(); res(...)` — sonst löst
  `beiZu` mit `null` auf (der bekannte Stolperstein aus §16).

### Hosting: Umzugsseite zählt erst nach

`hosting/scripts/copy-vani.mjs` erzeugt eine Umzugsseite, die `indexedDB.open`
auf `vani` und alle `vani-profil-*` macht, `docs` zählt und **nur bei leerem
Bestand** weiterleitet; sonst hebt sie „Alten Bestand retten (N)" hervor. Die
Rettungsfassung ist `index.html` (5.9.0) mit Umzugshelfer. **Deploy der
Sites-Adresse geht nicht von hier** (ChatGPT-Sites-Projekt, `.openai/
hosting.json`) — `hosting/public/` ist aktualisiert, der Hosting-Test
(`hosting/tests/rendered-html.test.mjs`) prüft Version 5.9.0 und das neue
Verhalten; das Ausrollen braucht Codex/Sites.

### Goodnotes: drei Reparaturen beim Einfügen (`src/35-richtext.js`)

Aus den Screenshots der Nutzerin:
1. **`&#x20;` stand wörtlich im Text.** Goodnotes schreibt Leerzeichen am
   Zeilenende als Entität *in den Text* (nicht als HTML). `entitaetenReparieren`
   wandelt Zahlen-Entitäten und die paar benannten zurück — in beiden
   Einfüge-Wegen (Textknoten in `einfuegeHTML`, Zeilen in `einfuegeAusText`).
   Steuerzeichen/Surrogate werden nicht erzeugt; Unbekanntes bleibt stehen.
2. **Lücke mitten im Satz** („geschenkt [ ] hatte"): Goodnotes liefert jede
   umgebrochene Zeile als eigenen Absatz. `verbindeWeicheUmbrueche` verbindet
   zwei `p`, wenn der erste ohne Satzzeichen endet und der zweite klein
   beginnt; Listen, Überschriften, Aufzählungszeichen und Leerzeilen trennen
   hart. Heuristik — bewusst eng.
3. **`_WORT_` soll kursiv sein:** `kurzschriftZuHTML` (`_i_ *b* ~s~`) beim
   Einfügen und `kurzschriftLive` beim Tippen (nur auf `insertText` mit einem
   der drei Zeichen; der Cursor verlässt das Element über ein U+200B, das
   `sauberesRichHTML` und `richReinerText` wieder entfernen).
4. **Absätze zu groß:** `.rich-editor p { margin: 0 }` — Absätze sind Zeilen.

### Rich-Text überall

Neue Szenen (`44-projekte`, `42-schnipsel`, `49b`) und Blätter (`blattAusText`)
entstehen mit `format: 'rich'`. Ältere Texte: „Aa" im Schreibraum-Kopf (war
vorher in den Einstellungen versteckt). Typewriter/Zeilenfokus gelten weiter
nur im schlichten Modus (Spiegel-Div) — Ideen dazu in IDEEN.md.

### Sticker (`src/43b-sticker.js`)

Doc-Typ `sticker` (Anlage: `parent`, `bild`, `verhaeltnis`, `pos`) und
`stickervorlage` (Kiste). `stickerZeichnen` ist ein kleiner Zeichenblock
(Stifte, Dicke, Radierer, Zurück, Alles löschen), `stickerZuschneiden`
beschneidet auf den gezeichneten Inhalt (Alpha > 8, 6 px Rand), das PNG geht
über `speichereKritzelei` in `media` — also in Sicherung und Sync wie Fotos.
`stickerAufkleben` zeigt zuerst die Kiste (antippen klebt, lange drücken nimmt
heraus), sonst den Block. Rendering über `baueSticker` + `anlageGesten`.

`anlageGesten` hat jetzt für **alle** Anlagen einen **Drehgriff** (um die
Mitte, < 2,5° rastet gerade), die Ziehgrenzen reichen über den Rand (x −30…100,
y −14…106), `.papierseite { overflow: visible }`. Seite verdoppeln nimmt
Sticker mit. Neues Icon `IK.sticker`.

**Mitgebrachte Sticker** (`STICKER_MITGEBRACHT`): Bilddateien unter `sticker/`
(erste: `schmu.png`, das rote „SCHMU!" der Nutzerin als transparentes PNG,
von 2172 px auf 1000 px verkleinert, 269 KB). Beim ersten Aufkleben holt
`stickerMitgebrachtBild` die Datei in `media` mit fester Kennung
`sticker:<id>` — so reist sie über Sicherung und Sync wie jedes Bild. Der
Ordner steht in `package.json → build.files` und wird von `copy-vani.mjs`
in den Rettungsraum kopiert; der Sticker-Vertrag prüft beides plus Existenz
und Größe jeder Datei (derselbe Fehler wie einst bei `klang/` soll nicht
wieder passieren).

### Tests

119 grün. Neu: `test/ankommen.mjs` (6), `test/goodnotes.mjs` (3), Verträge
„Ankommen", „Umzug", „Goodnotes", „Sticker". Im Browser geprüft: WhatsApp →
Faden (3, beim zweiten Mal „Nichts Neues"), VANI-Textexport → Heft mit 2 Seiten
und Zettel + Schnipsel, Paste-Ereignis wird abgefangen, Umzugshelfer rendert;
`&#x20;` repariert (HTML und Text), weicher Umbruch verbunden, Kurzschrift beim
Einfügen und live (`Hallo <i>Welt</i> weiter` gespeichert ohne U+200B),
Sticker gerendert mit Drehgriff, Werkzeugknopf da, Absatzabstand 0, Seite
`overflow: visible`.

### Offen / Ideen

Siehe **IDEEN.md** (neu): Goodnotes-Abgleich (Lasso, Formen begradigen,
Audio-Notiz, Gliederung aus Überschriften …) und je Raum.

## 19. Speichern, Kerze, Welle 2 (22. August 2026, VANI 5.10.0 → 5.11.0)

### Der Speicher-Bug (5.10.0)

Befund: Safari (iPad) erzeugt bei execCommand('bold') mit `styleWithCSS`
kein `<b>`, sondern `<span style="font-weight: bold">` — dito kursiv und
unterstrichen. `sauberesRichHTML` warf genau diese Stile weg (es behielt nur
color/background/font-size/text-align). Ergebnis: im Editor sichtbar, nach
„Fertig" und Wiederöffnen fort. Fix in `src/35-richtext.js`:
- span/div/p-Stile font-weight/font-style/text-decoration → echte
  `<b>/<i>/<u>/<s>` um den Inhalt (kein `<b>` im `<b>`, via `closest`).
- `<font color/size>` → span-Stil statt Textknoten; `align`-Attribut →
  text-align.
- `richBefehl`: `styleWithCSS` nur für Farben/Größe/Ausrichtung, sonst false —
  so liefern Chrome und Safari dasselbe.
- Sofort sichern bei `blur` (nur wenn `entprellt.haengt()`), damit „Fertig",
  Seitenwechsel, Raumwechsel nichts verlieren.
Vertrag: „Speicher-Vertrag" in `test/vertraege.mjs`.

### Die Kerze (`src/45b-kerze.js`, 5.10.0)

Canvas 120×270, 30 fps, nur solange sie brennt. Flamme = Profil
`kerzeFlammenBreite(u)` (breit bei ~1/3, weich auslaufend) mit drei
Schwingungen und einer Neigung (Feder) auf `zug`; `puste()` bei jedem
Anschlag. Schein über `kerzeSchein` (Kontext skalieren, damit Verlauf und
Ellipse zusammenfallen — kantenfrei). Wachsbahnen einmal gewürfelt
(`kerzeZufall(saat)`), Tropfen werden dauerhaft, Ruß bei |Neigung| > .45,
Rauchkette nach dem Ausblasen. `kerzeStand(anteil)` 150 → 14 px linear. Die
Kerze meldet ihr Ende selbst (`beiEnde`), kein zweiter Timer. Schreibraum:
`_sr.sprint.kerze`, `.kerze-brennt` auf dem Raum (Hauch warmes Licht).
Techniken nach der Talgkerze aus PAPA OS (recovery.js), neu gebaut.

### Welle 2 aus IDEEN.md (5.11.0)

- **Striche gespeichert** (`seite.striche`, `saubereStriche` ≤ 24 000 Punkte,
  `strichVerdichten`): Grundlage-Bild bei Altseiten als `skizzeBasis` unter
  neuer Kennung, damit das Kompositbild nicht doppelt übereinanderliegt.
  `skizzeBasis` reist in Sicherung (49b) und Sync (31) mit.
- **Lasso** (`stricheImLasso`: > 50 % der Punkte im Polygon, Radierer nie),
  verschieben (`stricheVerschieben`), löschen, umfärben; Rahmen/Schlinge sind
  Anzeige und werden vor dem Speichern entfernt.
- **Form halten** (`formErkennen`): 560 ms ohne Bewegung → Linie (Abstand zur
  Sehne < 9 %), Rechteck (> 82 % der Punkte an den Umrisskanten — VOR der
  Ellipse prüfen, ein Rechteck liegt auch „rund"), Ellipse (Streuung < .12).
- **Tonnotiz** (`src/43d-ton.js`): MediaRecorder, mime-Reihenfolge
  mp4/webm-opus/webm/ogg, Pegel via AnalyserNode, max 300 s, Blob →
  `speichereDateiBlob` → Doc `ton` {datei, dauer, mime}. Kassette mit
  Abspielknopf; Menü „Beschriften". Knopf nur wenn `tonUnterstuetzt()`.
- **Papiervorlagen** cornell/storyboard/dialog (CSS auf `.papierseite`).
- **Reiter** `heft.reiter[{seite,farbe,name}]` (≤ 40), Seitenmenü „Farbigen
  Reiter anheften", Zungen unter dem Kopf, springen per `zielSeite`.
- **Gliederung** `gliederungAusHTML` (Regex, h1–h3), `heftGliederung`
  (springt zu Seite + scrollt zur n-ten Überschrift über
  `zielUeberschrift`), `projektGliederung` (Kapitel → Szenen → Überschriften).
- Neue Icons: lasso, gliederung, mikro.

Tests 131/131 (neu `test/kerze.mjs`, `test/kritzel.mjs`; Verträge Speicher,
Kerze, Welle 2). Im Browser geprüft: Safari-Spans → `<b>/<i>/<u>`; Kerze
brennt, Luftzug, geht mit dem Raum; Strich gezeichnet → Lasso → gelöscht;
gerader Strich + halten → 2 Punkte; gespeichert/geladen; Reiter, Gliederung
(Sprung), Cornell-Klasse, Mikro-Knopf.

## 20. Umschlag und Regal (22. August 2026, VANI 5.12.0)

`src/43e-deckel.js` ersetzt das alte Atelier und die Hefteübersicht; die alten
Einstiege (`heftGestalten`, `RENDER.hefte`) bleiben als Stubs.

- **Deckelmodell** `heft.deckel` = `saubererDeckel({stoff, etikett, schrift,
  ecken, gummi, gummifarbe, abgegriffen, sticker[{bild,pos}]})` — pur, mit
  Vorgaben, ≤ 24 Sticker, Sanitizer in `sauberesDokument`. Farben/Muster/
  Papier bleiben die alten Felder.
- **`baueDeckelElement(h, {gross, interaktiv, seitenzahl, beiSticker})`**:
  Stoffklassen (`stoff-leder|kraft|samt|marmor|glatt|leinen` — CSS mit
  `!important` über den Musterverläufen), `.seitenblock` (Dicke `--dick` aus
  der Seitenzahl), `.abnutzung` (Deckkraft `--abgegriffen`), Metallecken,
  `.gummiband` (`--gummi`), Etikett-Varianten, Sticker-Lage. Derselbe
  Baustein im Regal (klein), im Atelier (gross) und als Mini-Knopf im
  Heftkopf (`.heft-minideckel`, alles außer Deckelfarbe ausgeblendet).
- **Atelier** `heftAtelier`: große Vorschau; Sticker per Pointer ziehen,
  Langdruck-Menü (drehen/größer/kleiner/abmachen); „Sticker aufs Cover" aus
  Mitgebracht + Kiste (`stickerMitgebrachtBild`), „Aufs Cover kritzeln"
  (`stickerZeichnen` ohne Kiste); „Würfeln" (`zufallsLook`). Abbrechen stellt
  den Stand per JSON-Kopie wieder her.
- **Drei Ansichten** (`D.einst.hefteAnsicht`): karten (Grid), regal
  (`.buecherregal` mit zwei Brettern „AUF DEM TISCH"/„IM REGAL",
  `baueRuecken`: Breite 30 + 1,1·Seiten, Höhe variiert mit Titellänge), tisch
  (`.heft-tisch` Holzplatte, `--dreh` je Heft, Archiv als `.heft-stapel`).
- **Animation** per FLIP: `merkeHeftLagen()` vor `zeichne()` (im heftMenue
  bei archiv/zurueck), `spieleHeftLagen()` nach dem Render — Transform vom
  alten zum neuen Ort über .55 s. Antippen: `.zieht` (herausziehen), dann
  öffnen.
- Fallstrick gesehen: Prägungs-Etikett brach „GRAUWALD" mitten im Wort —
  `word-break: normal` für dieses Etikett.

Tests 135/135 (neu `test/deckel.mjs`, Hefte-Vertrag). Im Browser: drei
Ansichten, Stoffe, Gummiband, Cover-Sticker (Schmu), Seitenblock, FLIP beim
Wegstellen (Heft landet auf dem „IM REGAL"-Brett), Atelier mit acht Gruppen,
Würfeln ändert Stoff/Etikett, Minideckel im Heftkopf.

## 21. Ruhe beim Schreiben, Welle 3, Atelier-Fenster (22. August 2026, 5.13.0 → 5.14.0)

### Drei Fehler, eine Wurzel (5.13.0)

`syncUebernehmeAusY` ersetzte bei **jeder** hereinkommenden Änderung (Poll alle
2,5 s) alle Dokumente durch neue Objekte und rief `zeichne()`. Folgen: Heftseite
verliert beim Tippen den Fokus (iPad-Tastatur klappt zu — „schließt sich
ganz"), hinter dem Schreibraum fährt der Raum neu hoch, offene Editoren halten
ein verwaistes Objekt. Jetzt: nur Unterschiede (`syncGleich` per JSON),
`Object.assign` in das vorhandene Objekt, `zeichne()` nur bei `veraendert > 0`
und nie, solange `syncSchreibtGerade()` (Schreibraum offen, aktives
Textfeld, Kritzeln, Dialog) — dann `zeichnenAusstehend` + Nachholen bei
`focusout`/nach 6 s/`hashchange` verwirft.

Schreibraum, formatierter Text: iPad-Safari scrollt das Fenster statt des
Containers → `zentriereZeileRich` (Caret-Rect gegen `.sr-mitte`, Schreibmaschine
bei 42 %, sonst „im Blick halten"), `srFensterZurueck` auf `scroll`.

Hefte, volle Seite mit Cursor mittendrin: Überhang wandert **still** an den
Anfang der nächsten Seite (`autoWeiter({..., still: true})`), Seite/Fokus/
Cursor bleiben; nur am Ende folgt der Cursor dem Text. Für rich (Caret per
Textoffset zurücksetzen) und plain.

### Welle 3 (5.14.0)
- **Karteikarten** (`src/47b-karteikarten.js`): `karteikartenReihenfolge`
  (Verfehlt ×2 − Gewusst + Zeit/20 + Zufall), `karteikartenBilanz`,
  `wortkisteAbfragen(kistenId, titel)` — Karte mit 3D-Flip, Gewusst/Nochmal,
  rückwärts, nur-mit-Notiz, Tastatur (Leer/→/←). Zähler `gewusst/verfehlt/
  abgefragt` am Wort (Sanitizer). Knopf in `.wortkisten-titelzeile` ab 2 Wörtern.
- **Pfeil** in `formErkennen`: Knick im letzten Viertel mit > 105°, Schaft
  gerade (Abstand/Sehne < .1) → Schaft + zwei Flügel (18 % der Sehne, 140°).

### Atelier als Fenster, Tisch einrichten (5.14.0)
- Atelier-DOM wird nach dem Bau umgehängt: `.atelier-raster` mit
  `.atelier-links` (sticky Vorschau 300 px) und `.atelier-felder` (scrollt);
  < 760 px untereinander, Vorschau klein.
- `D.einst.tisch = saubererTisch({platte, groesse, unordnung, sortierung})`;
  `tischEinrichten(danach)` zeigt jede Wahl sofort (danach = zeichne);
  Klassen `platte-*`, `groesse-*`, `ordentlich` auf `.inhalt`; Regalbretter
  folgen der Platte.

Tests 141/141 (neu test/karteikarten.mjs; Ruhe-, Welle-3-, Atelier-Vertrag).

## 22. Der Schreibtisch und der Lesestapel (23. August 2026, VANI 5.15.0)

### Entscheidung zu den Büchern
Die Nutzerin wollte zehn Bücher (King, Tolkien, Funke …) als PDFs „auf den
Schreibtisch legen" und sie im Repo mitliefern, mit der Angabe persönlicher
Erlaubnis. Die Dateinamen im Ordner tragen z-library-Marker. **Nichts davon
liegt im Repo oder im Build** (Vertrag prüft: keine `.pdf` in den Buildlisten,
kein `buecher/`-Ordner). Stattdessen: Bücher sind Dokumente vom Typ `buch` mit
der PDF im Medienvorrat (`datei`), Cover als `bild` — also lokal, und über den
E2E-Bereich auf die eigenen Geräte. Das wurde der Nutzerin so gesagt.

### `src/54-schreibtisch.js` — der Raum
Eigener Raum `schreibtisch` (Leiste, `ALLE_RAEUME` nach Zuhause; Icon
`IK.schreibtisch`; Tür auf dem Zuhause). Szene aus DOM+CSS+zwei Canvases:
`baueSternenhimmel` (Sterne, Mond mit echter Phase `mondphase()`),
`baueLeuchter` (sieben Flammen, Technik aus 45b), Lichtkegel über `--lampe`.
Dinge = Funktionen: Manuskripte (`schreibtischLetzteTexte`), Tinte (neues
Blatt), Tasse (`schreibtischTag`: heute + Serie), Glas (`schreibtischFunke`,
tagesstabil), Brief (`brief`-Docs mit `oeffnen`/`versiegelt`, `briefIstOffen`),
Karten (Abfragen), Lupe, Stummel, Notizbuch (letztes Heft), Schublade
(`schubladeOeffnen`: Funde + Wege + „Metall" = alter Schnipsel), Bücherstapel
(Lesestapel). Fenster hört auf `D.einst.ambience` (`schreibtischWetter`:
gewitter/regen/wind/grillen/still → Klassen `wetter-*`); Knopf schaltet
Grillen+Wind. Einrichten: `saubererSchreibtisch` (holz, lampe, kerzen,
wetterFolgtKlang, unordnung, verse) in `D.einst.schreibtisch`.
Verse: kurze Zeilen aus `wiederFunde` (kuratiert), nie aus allem.

### `src/55-lesestapel.js` — Bücher und Lesemodus
pdf.js 6.2.108 legacy-Build in `vendor/pdf.min.js` + `pdf.worker.min.js`
(**als .js, nicht .mjs** — Dev-Server/andere liefern .mjs als octet-stream,
dann scheitert `import()`); Apache-2.0-Lizenz liegt bei. Lazy `import()` beim
ersten Aufschlagen. `buchAuflegenAusBlob`: Titel/Autor aus Metadaten oder
Dateiname (Tauschbörsen-Klammern raus, „(Nachname, Vorname)" gedreht), Cover
= Seite 1 bei 480 px als JPEG in `media`. Wege: Datei-Picker, Goodnotes-Archiv
(PDF-Docs), Desktop-Bücherordner (`vani:buecher-liste`/`vani:buch-lesen`, nur
aus Dokumente/VANI-Bücher, exe/buecher, userData/buecher; Pfadprüfung).
Lesemodus `buchOeffnen`: Canvas je Seite (dpr ≤ 2.5, Cache 10), Doppelseite
auto (≥ 900 px quer), Blättern mit 3D-Übergang, Tippzonen/Wischen/Tasten,
Schieber, Gliederung (`getOutline` → `getPageIndex`), Lesezeichen (Liste am
Doc), Zitat (`getTextContent` → kopieren mit Quelle / Schnipsel),
Einstellungen im `localStorage('vani-lese')` (Helligkeit, Wärme, Nacht =
invert+hue-rotate, Doppelseite, Zoom, Blättern) — bewusst pro Gerät.
Seite/Lesezeichen/`zuletzt` am Doc (gesynct).

Tests 146/146 (neu `test/schreibtisch.mjs`, Schreibtisch-Vertrag). Browser:
Raum mit allen Dingen, Lampe schaltet, Brief versiegelt, Schublade, Buch
aufgelegt (316 S., Cover, Titel/Autor aus Dateinamen), Lesemodus rendert,
blättert (Doppelseite „2–3"), Lesezeichen, Gliederung, Zitat mit Text, Nacht.

## 23. Der Schreibtisch, gemalt — und der Bücherkoffer (23. August 2026, VANI 5.16.0)

### Malerei (`src/54b-schreibtisch-malerei.js`)
Ein Canvas für die ganze Szene: `schreibtischMaler(canvas, opt)` →
`{start, stopp, setze}`. Unbewegtes (Wand, Platte, Rahmen) einmal in ein
Offscreen-Canvas (`maleStatisch`), dann geblittet; bewegt: Himmel nach
`schreibtischTageslicht(h)` (0 Nacht … .55 grauer Tag, Dämmerung/erstes Grau
dazwischen) mit `schreibtischHimmelFarben`, Sterne, Mond mit Phase und Maren,
Garten in drei Tiefen (Bäume mit Kronen, im Winter Geäst; Büsche; Gras), alles
mit Sinus-Wiegen × Wind, Nebelbänder, `schreibtischJahreszeit`: Sommer
Glühwürmchen (`kerzeSchein`), Herbst fallende Blätter, Winter Schnee + kahle
Bäume + Schneekante, Frühling Blüten; Regen als 180 Tropfen mit eigener Lage
(**keine Kachel** — der CSS-Regen loopte sichtbar), Glas-Tropfen, Wetterleuchten
mit Zufallspause; Licht: Dunkelschleier über der Platte, Lampenkegel (bei
`lampeAn`), Kerzenschein — alles `kerzeSchein` (kantenfrei). Holz: Maserung
(70 Wellen), Astlöcher, Handstelle, Kratzer, Tintenkleckse mit Satelliten,
Wachs, Kaffeering. Saat = `tagKey()` → der Tisch bleibt am Tag gleich.

### Die Dinge (`src/54-schreibtisch.js`)
- **Lampe mit Zugschnur** (`baueLampe`): Knauf per Pointer ziehen, Schnur dehnt
  sich (über Max nur noch 12 %), loslassen → `schnurSchritt` (Feder k=70,
  Dämpfung 7) schwingt zurück; über `SCHWELLE` 46 px schaltet `umschalten()`
  (`lampeAn`, Klasse `lampe-aus`, Maler `setze`, leiser Klick synthetisch).
  Schirm antippen: Stufen .45/.65/.8/1.
- **Leuchter** mit Messingarmen, Tüllen, Wachsläufen; `leuchterStand(wachs)`:
  je Kerze eigenes Tempo; `schreibtischWachsVerbrennen(min)` wird aus
  `beendeSprint` gerufen; nach 20 h „neue aufstecken".
- **Standuhr** (`baueUhr`): Zeiger jede Sekunde, Pendel-Animation, optional
  Ticken (`uhrTickt`) + Glockenschlag zur vollen Stunde; Tipp: Zeit am Tisch
  (sessionStorage `vani-session-start`).
- **Zweiter Stuhl** → Faden. **Papierkorb** (`papierkorbAmTisch`: Bündel aus
  `papierkorb`, `holeZurueck`). **Glas** zeigt ein eigenes Foto
  (`schreibtischFundfoto`, tagesstabil). **Brief** mit Siegelbild (`bild` =
  Sticker/Kiste/gezeichnet).
- Einstellungen neu: `lampeAn`, `uhrTickt`, `wachs`, `kerzenGewechselt`.

### Bücherkoffer
`werkzeug/buecherkoffer.mjs <Ordner> [Passwort]` → `buecher/koffer.json` +
`buch-NN.enc` (Format `VANIBUCH1` + Salz 16 + IV 12 + AES-256-GCM; PBKDF2-SHA-256
200 000). App: `buecherkofferHolen()` → `passwortFragen` → `kofferEntschluesseln`
(WebCrypto) → `buchAuflegenAusBlob`. Falsches Passwort → OperationError →
„Das Passwort passt nicht." Der Vertrag erlaubt im Ordner nur `.enc` +
`koffer.json`, nie eine PDF. **Das Passwort steht nirgends im Repo** — es wurde
der Nutzerin im Gespräch genannt. Plan: Koffer aus dem Repo nehmen, sobald die
Bücher auf ihren Geräten liegen.

### Lesemodus erweitert
Randnotizen (`buchnotiz` {parent, seite, text}), Suche im Buch (Textebene je
Seite, im Leser gecacht), Vorlesen (`vorlesen`), Lesestatistik
(`buch.statistik[tagKey] = Seiten`, 60 Tage), farbige Lesezeichen
(`lesezeichenFarben`), „Weiterlesen" auf dem Zuhause (letzte 14 Tage).

### Leiste
`.raumrolle` scrollt (overflow-y auto, min-height 0), Suche/Feinheiten bleiben.

Tests 149/149. Browser: Szene gemalt (Himmel/Holz-Pixel), alle Dinge, Schnur
zieht 124 px und federt auf 54 zurück, schaltet ab Schwelle, kleiner Zug nicht;
Koffer: 6 Bücher, Entschlüsseln 1,6 MB in 266 ms, falsches Passwort abgewiesen,
Buch aufgelegt; Randnotiz-Punkt, Statistik „2 Seiten heute", Weiterlesen-Karte.

## 24. Lampe frei, Bücherbord, echte Cover (23. August 2026, VANI 5.17.0)

Anlass: Foto vom iPad — nur zwei Bücher sichtbar, Brief/Papierkorb kollidierten,
Cover „doof", Lampe nur senkrecht ziehbar, Szene insgesamt zu matt.

### Lampe
`baueLampe` (54): Schnur als SVG-Pfad (`.schnur-svg`/`.schnur-pfad`/`.schnur-schatten`)
vom Aufhängepunkt P (128,140) zum Knauf; der Knauf folgt dem Finger **frei in 2D**
(bis MAX 130 px, darüber gibt die Schnur nur noch 12 % nach, nicht über die
Aufhängung hinaus), `schnurSchritt` ist jetzt 1D- oder 2D-Feder (k 70, d 7; quer
0,9·k). Schaltschwelle 44 px Zug, Umschalten → `.schaltet` (Schirm zuckt),
`maler.setze({lampeAn})`. CSS komplett neu: Messingfuß+Arm, Bernsteinschirm mit
Birnensaum, weicher Lichtkegel (`.schirm::after`: breite Box, clip-path-Kegel,
Seiten per Gradient, unten per mask ausgeblendet, `mix-blend-mode: screen`),
Wandschein (`.lampe::before`), größere Grifffläche am Knauf (`::before`).
Malerei: Licht schmilzt ein (`lampeJetzt`), Lichtteich unter dem Schirm,
Staubkörner im Kegel, Motte im Sommer bei Nacht, Parallax (`para`).

### Bücherbord statt Stapel
`.desk-ding-halter.buecher` links unter der Lampe; `.bord-buch` je Buch als
eigener Knopf (Cover, Leseband = Fortschritt, Rücken/Glanz via ::before/::after);
`--ueberlapp` wird aus der Bordbreite und der Zahl gerechnet, damit die Reihe
nie über die Manuskripte läuft (8 Bücher breit, 6 unter 1000 px, 5 schmal;
Rest „+N · Lesestapel"). Layout neu geordnet (Manuskripte Mitte, Tinte rechts
davon, Glas links vorn, Brief Mitte-links weg vom Papierkorb), Vignette
(`.desk-szene::after`) und Tischkante (`::before`), schmale Geräte mit
Prozent-Höhen für Tasse/Karten/Lupe/Notizbuch.

### Echte Cover
`isbnZu10`, `isbnAusText`, `isbnAusPdf` (Impressum der ersten 12 Seiten),
`coverVonIsbn` (Amazon-Bildhost per ISBN-10, CORS *, Platzhalter < 5 kB
verworfen; dann Open Library ISBN-13), `buchCoverSetzen`, `buchCoverAusDemNetz`,
`schoeneCoverHolen` (alle ohne `coverNetz`). `koffer.json` trägt jetzt `isbn`,
`name`, `autor` je Buch; `buecherkofferHolen` gibt `titelFest` (Koffer-Name
schlägt PDF-Metadaten), dedupliziert nach ISBN **oder** Titel und repariert
vorhandene Bücher (Titel/Autor aus dem Koffer). `saubererAutor` macht aus
Katalogzeilen („Fowler, Aisling Verfasser", eckige Klammern, Doppelnamen) einen
Namen. Sanitizer: `isbn`, `coverNetz`.

Tests 151/151 (neu: isbn-Helfer, saubererAutor). Browser: Schnur schräg gezogen
→ schaltet, federt zurück; Koffer holt 6 Bücher (Namen aus dem Koffer), alle
Cover aus dem Netz; Bord zeigt alle; 1100×900, 1024×768, 768×1024, 740×1000 geprüft.
Koffer bleibt auf Wunsch vorerst im Repo; das Passwort steht weiter nirgends.

## 25. Der Tisch lebt, EPUB, Spotlight, Stände — und großes Bugfixing (23. August 2026, VANI 5.18.0)

Die Welle „Die nächste große Welle" aus IDEEN.md komplett, plus drei Audit-Durchgänge.

### Neue Dateien
- `src/54c-schreibtisch-leben.js`: pure Helfer `schreibtischAlter(tage)` (Wörter → Ringe 1–6,
  Abnutzung 0–1), `leuchterWoche(tage, jetzt)` (Mo–So: heute/vorbei/zukunft/brennt),
  `teelichterWoche(tage, ziel)`, `leseSerie(buecher)`, `saubereKleckse` (max 40) + Bühne:
  `schreibtischFederTropft`, `federKratzen` (WebAudio-Rauschen), `schreibtischKlangbild`
  (uhr/wind/kamin), `schreibtischKlangName`, `baueWetterglas` (Menü: Tisch bei Nacht /
  Nachtgarten / Klangraum), `baueTeelichter` (nur mit Tagesziel), `baueZweiteTasse`
  (`syncFremdAktiv`), `baueOffenesBuch(b, szene)` (pdf.js-Doppelseite 104 px, Tippen
  links/rechts blättert, Mitte öffnet; EPUB als zugeklapptes Cover; räumt über
  `szene._aufraeumen` auf), `blattEinspannen(szene, e, blattId, fokus)` (Textarea auf dem
  Tisch, `entprellt(…, 500, true)`, `zaehleWorte`, Esc/✕ legt weg → Klecks, `e.blattId`
  merkt das Blatt über Raumwechsel).
- `src/55b-epub.js`: `zipEintraege` (zentrales Verzeichnis), `zipLies` (0/8 via
  DecompressionStream deflate-raw), `istEpub`, `epubLaden` (container → OPF → spine,
  Cover, nav/NCX-TOC), `epubKapitelHTML` (Sanitizer, Bilder als Blob-URLs),
  `buchAuflegenEpub` (art 'epub', seiten 100/seite %, kapitel, anteil, kapitelAnzahl),
  Leser `epubOeffnen` (CSS-Spalten, 2 Spalten > 900 px, Zeile ≤ 720 px, Fortschritt,
  Lesezeichen „k:s", Zitat, Randnotizen je Kapitel, Vorlesen, Schrift/Größe/Zeile/Rand).
- `src/48b-spotlight.js`: ⌘/Strg+K `spotlightOeffnen` (Treffer + Vorschau mit mark,
  ↑↓/Enter, „>" = Befehle), ⌘/Strg+⇧+K große Suche, „?" `kuerzelZeigen`, `TASTENKUERZEL`,
  `spotlightTreffer` pur.

### Geändert
- 54: `saubererSchreibtisch` + kleckse/federKratzt/offenesBuch/blattId; Leuchter mit
  Woche (erloschene Kerze raucht); Tinte-Menü (einspannen/weiter/Schreibraum); Luftzug-
  Klasse beim Betreten; Einrichten: Feder kratzt, offenes Buch, Kleckse wegwischen;
  Lampe zieht jetzt auch skaliert richtig (r.width/240); Klick-AudioContext resume;
  Leuchter/Malerei pausieren unter Schreibraum/Leser/hidden.
- 54b: `opt.alter`/`opt.kleckse` (statisch neu bei Änderung), Kratzer nach Abnutzung,
  Kaffeeringe je 100 000 Wörter, Kleckse gefranst, Spinnennetz im Herbst, Tageslicht
  im Raum + `data-tageszeit` (tag/daemmerung/nacht, CSS-Kanten), Regentropfen mit
  Brechung (drawImage der eigenen Leinwand, gespiegelt 1,6×).
- 55: Leseeinstellung + stimme/rand/epubSchrift/epubGroesse/epubZeile/epubRand;
  `buchStandText`; EPUB-Weiche in `buchAuflegenAusBlob`/`buchOeffnen`; Randspalte
  (`leserRandspalte`, `leserRandAktualisieren`, `.lese-rand`); Vorlesen neu mit Sätzen
  (`leserSaetze`), Markierung über Textstücken (`leserMarkiere`, `c._vp/_dpr/_seite`),
  Stimme wählbar (`leserStimme`), blättert am Seitenende weiter.
- 30: `staendeAutomatisch` in `speichere` (15 min, ≤ 20, auto weichen zuerst; Sanitizer
  behält `auto`); STANDARD_EINST + stickerFarbe/stickerDicke/tisch/schreibtisch (Fix:
  Schreibtisch-Einstellungen gingen beim Neustart verloren!); `entprellt(fn, ms, notfall)`
  — notfall darf Lebensprüfung sein, `g.loesen()`, tote Spüler fliegen raus; Gruppen/
  Brettbilder behalten `pos.h`; Papierkorb löscht Medien nur ohne lebende Referenz.
- 31: `syncFremdAktiv`, Nachzug lokaler Änderungen während der Übernahme (sonst
  verloren/gelöscht), Vergleich ohne interne Felder, Löschen nur für nicht währenddessen
  angefasste Docs.
- 41: „EIN ZITAT" als Fundart, Lese-Serie unter dem Schreibfeuer, Weiterlesen mit
  `buchStandText`. 45: Stimme aus der Leseeinstellung, Stände „· automatisch",
  Titel-Flush beim Schließen. 48: ⌘K → Spotlight, Suche schließt Schreibraum, letzte
  Suchen je Profil. 43: Kritzelleiste räumt bei hashchange auf, „Alles löschen" löscht
  Basis, Bild-Fehler nimmt Verweis nicht weg, Notfall-Flush Titel/Zettel, Sticker min 6.
  43c: y bis 40. 43d: Mikro aus, wenn Dialog schon zu. 43e: Abbrechen stellt fehlende
  Felder wieder her. 44/46/42b/29/45b/49b/55: kleine Fixes (Projekt löschen zeichnet,
  Brettbild zieht kein Brett, Blätter-Filter sichtbar, Neues Profil keine Sackgasse,
  Kerze ohne Listener-Leck, WhatsApp-Systemzeilen, Lesetasten nicht in Feldern,
  Zurück beim Aufschlagen, ISBN-13:, Mehrfachautoren, Wisch+Klick, Flip-Generation,
  Goodnotes-Kopie statt geteilter Datei, dok.destroy in finally).
- Koffer-Werkzeug und Desktop-IPC nehmen `.epub` an (`art` im Manifest).

Tests 155/155 (neu: Alter/Woche/Teelichter/Serie/Kleckse, staendeAutomatisch, ZIP stored+deflate,
istEpub, spotlightTreffer/Kürzel). Browser: Lampe bleibt nach Reload aus/an; Wetterglas,
7 Teelichter, offenes Buch gerendert; Blatt eingespannt → 16 Wörter, weggelegt → Klecks;
Spotlight Treffer+mark, Befehle, Kürzel (20 Zeilen); EPUB (Test-ZIP stored) 2 Kapitel,
6 Seiten, TOC; Randspalte + Notiz; Vorlesen markiert 10 Stücke des ersten Satzes von 27;
Leertaste im Randfeld blättert nicht; Lese-Serie auf dem Zuhause.

## 26. Nachlese 5.18.1: Bücher greifbar, Tastatur-Ausschnitt, Rolle als Textblock (23. August 2026)

- **Bücher links nicht antippbar**: die unsichtbare Box der Lampe (240×320, z 3) lag über
  den ersten Büchern. Fix: `.desk-ding.lampe { pointer-events: none }`, nur `.schirm` und
  `.knauf` sind wieder `auto`. Bord-Schritt mindestens 30 px, `:active` hebt wie Hover.
- **Tastatur auf dem iPad (Projekte/Hefte)**: iOS schiebt den *sichtbaren Ausschnitt* über
  die Seite (visualViewport.offsetTop), das Gerüst blieb oben stehen → unten eine leere
  Fläche. Jetzt setzt Boot `--vvt` (offsetTop, auch bei `scroll`) und `#app`, `.schleier`,
  `.schreibraum`, `.lesemodus` sind `position: fixed; top: var(--vvt)` mit Höhe `--vvh`.
- **Rolle** ist ein durchgehender Textblock: kein Abstand zwischen Seiten, keine
  Seitennummern, leere Überschriften-Felder versteckt, keine Lande-Animation je Seite,
  Mindesthöhe 96 px. Heft-Menü: „Seitengrenzen und Überschriften in der Rolle zeigen"
  (`heft.rollenGrenzen` → `.heftrolle.zeigt-grenzen`).
- **Leser-Fenster** (Notizen/Zitat/Suche/Einstellungen): solange ein Fenster offen ist,
  bleiben Kopf- und Fußleiste des Lesers verborgen (`.lesemodus.deck-offen`).
- IDEEN.md: Abschnitt „Die übernächste Welle" (A–E, mit Reihenfolge-Vorschlag).

### 5.18.2 — Der Tisch bleibt stehen
`zeichne()` fragt einen Raum jetzt zuerst `RENDER[raum].behalten(haupt, arg)`; der
Schreibtisch vergleicht `szene._sig` mit `schreibtischSignatur()` (Holz, Kerzen, Wetter,
Tagesziel, Tasse, Bücher, letzte Texte, Briefe, Notizbuch, Fundfoto, Klangname,
Fremdaktivität, Teelichter, Papierkorb) — Lampe, Wachs, Kleckse und Blatt pflegt die
Szene selbst. Stimmt die Signatur, bleibt das Element (Maler läuft weiter), d. h.
Sync-Übernahmen und Rückwege aus Fenstern bauen den Tisch nicht mehr neu. Auftritt
(`tritt-auf`) und Luftzug nur beim ersten Betreten pro Sitzung (`sessionStorage
vani-desk-gesehen`), sonst `.desk-szene.weich` (kurzes Einblenden). Weglegen des
Blattes malt den Klecks über `szene._maler.setze({kleckse})` ein statt neu zu zeichnen.

## 27. Der Cursor bleibt im Blick (24. August 2026, VANI 5.19.0)

Gemeldet: „man klickt rein, tippt — und es springt woanders hin; man sieht nicht,
wo man schreibt." In allen Bereichen. Zwei Ursachen, beide gefunden und behoben.

### 1. Das Springen: `autogrow`
`autogrow` (30-core) setzte bei **jedem Tastendruck** `height: auto`, um neu zu
messen. In diesem Moment ist ein langes Textfeld nur eine Zeile hoch — der
Browser kappt dabei die Scrollposition **aller Kästen darüber** (`#raum`).
Danach wuchs das Feld zurück, die Sicht blieb gekappt: nach jedem Zeichen stand
man an einer ganz anderen Stelle. Jetzt merkt sich `autogrow` vor dem Messen den
`scrollTop` aller Vorfahren und gibt ihn danach zurück. Im Browser gemessen:
sechs Anschläge in einer langen Rolle → 0 px Versatz (vorher sprang es jedes Mal).

### 2. Man sah nicht, wo man tippt: `src/36-caret.js` (neu)
Safari holt den Cursor über die Tastatur, indem es **die ganze Seite** schiebt.
VANIs Gerüst ist aber auf die sichtbare Höhe (`--vvh`) gebaut — also rutschte es
nach oben weg, und unten klaffte die leere Fläche aus den Screenshots. Der
Versuch aus 5.18.1, das Gerüst per `--vvt` mitzuschieben, war falsch: Safari
scrollte daraufhin erneut (Rückkopplung) — genau das Springen.

Richtig ist beides zusammen:
- Die Seite wird festgehalten: `body { position: fixed; inset: 0 }`, dazu
  `seiteFesthalten()` bei `scroll` und `visualViewport`-Ereignissen. `--vvt`
  ist wieder entfernt (aus `#app`, `.schleier`, `.schreibraum`, `.lesemodus`).
- VANI holt den Cursor selbst ins Bild, überall: `caretKasten(feld)` misst ihn
  (Rich-Text über die Auswahl, Textfelder über einen unsichtbaren Spiegel mit
  denselben Schriftmaßen), `caretHalter(feld)` sucht den nächsten scrollenden
  Kasten, `caretZiel(cursor, halter, raender)` (pur, getestet) sagt, wohin
  gescrollt werden muss (76 px Luft oben, 108 px unten, bei kleinen Kästen
  anteilig). Angehängt an `input`, `keyup` (Pfeile/Enter/Backspace),
  `focusin` (zweimal: sofort und wenn die Tastatur oben ist), `selectionchange`
  für Rich-Text und `visualViewport resize`. Der Schreibraum bleibt außen vor —
  er zentriert mit seiner Schreibmaschinen-Logik selbst.
- Der Cursor ist überall sichtbar gefärbt (`caret-color`, auf Nachtpapier hell).

### Nebenbei: die Rolle ist wirklich ein Blatt
Ohne Seitengrenzen hat die Rolle jetzt einen einzigen Papierschatten statt einen
je Seite, die Formatleiste erscheint nur an der Stelle, an der geschrieben wird,
und die Seitenwerkzeuge zeigen sich erst beim Darüberfahren.

Tests 156/156 (neu: `caretZiel`). Browser (1024×420, wie mit Tastatur): Tippen in
der Rolle bewegt die Sicht nicht mehr, der Cursor bleibt im Bild; weggescrollt +
getippt holt ihn zurück (Scroll 0 → 2598, Cursor bei 280); Rich-Text ebenso;
Schreibraum unverändert; alle elf Räume und ein Fenster ohne Fehler, `scrollY`
bleibt 0.

## 28. Ein Heft ist ein Text, und das Feuer ist gezeichnet (24. August 2026, VANI 5.20.0)

### Rolle und „Am Stück": eine Seite, nicht viele
- Die Werkzeugreihe (Zettel, Foto, Kritzeln, Ton, Schrift, Mehr) stand in der
  Rolle bei **jeder** Seite. Jetzt gibt es sie dort — wie in „Am Stück" — genau
  einmal oben rechts (`klasse: 'fluss-werkzeuge'`, klebt beim Scrollen); sie
  wirkt auf die Seite, in der gerade geschrieben wird, sonst auf die letzte.
  `baueSeite` baut keine eigene Reihe mehr, wenn `optionen.rolle` oder
  `optionen.fluss` gesetzt ist (Vertrag angepasst).
- Die orangenen „Umrahmungen" in „Am Stück" waren Papier je Seitenstück: die
  Randlinie (`.papierseite.mit-rand::after`) fing bei jedem Stück neu an, dazu
  eine Trennlinie zwischen den Stücken und — bei Cornell-Papier — je Stück eine
  eigene Spalte samt Fußlinie. Jetzt trägt der **Bogen** das Papier: Rolle und
  `fluss-bogen` bekommen Papierart, Papierfarbe und `mit-rand` als Klasse, die
  Kinder zeichnen weder Muster noch Randlinie, die Trennlinie ist weg.
- `.heftrolle` ist damit ein durchgehendes Blatt (ein Schatten, eine Randlinie,
  eine Karo-/Punkt-/Cornell-Fläche). Mit „Seitengrenzen zeigen" (Heft-Menü)
  kommt die alte Ansicht zurück.

### Eingefügter Text füllt die Seite
`seitenUmbruch` (30-core) nahm ein Absatzende bis zu **700 Zeichen** oberhalb der
Bruchstelle — dadurch blieb bis zu ein Drittel Seite leer. Neue Ordnung: ein
Absatzende zählt nur noch, wenn es höchstens 200 Zeichen vor dem Ende steht,
sonst ein Satzende (`. ! ? …`) im selben Abstand, sonst die Wortgrenze (140),
sonst ein harter Schnitt. Dabei wichtig: `lastIndexOf` liefert −1, und −1 ist
immer „nahe genug" — ohne Wache (`> 0`) hätte jede Seite hart geschnitten.

### Das Schreibfeuer ist jetzt eine Zeichnung
Statt zweier CSS-Kästchen auf einem Balken (die Flamme saß neben dem Holz) eine
gezeichnete Feuerstelle als SVG: `feuerBild(stufe, {staerke, serie, zielErreicht})`
mit Bodenschein, Aschebett, Scheiten aus einem Holzverlauf, Glutstücken,
dreilagiger Flamme (außen/innen/Kern), Funken und einem Faden Rauch. Sie
reagiert auf alles, worauf es ankommt:
- **Wörter heute** → `feuerStaerke(heute, tagesziel)` skaliert die Flamme in
  Höhe und Breite (ohne eigenes Ziel gemessen an 800 Wörtern),
- **Stufe** (`aus` / `glut` / `brennt` / `lodert`) → kalte Scheite mit Rauch,
  glühendes Bett ohne Flamme, Flamme, hohe Flamme mit Funken,
- **Tage in Folge** → `feuerScheite(serie)`: ein Scheit, ab zwei Tagen zwei, ab
  einer Woche drei,
- **Tagesziel erreicht** → goldene Funken und heller Kern (`.ziel`).
Alles animiert (Flackern, Glutpulsieren, aufsteigende Funken, Rauch) und bei
`prefers-reduced-motion` still. Farbverläufe bekommen je Bild eigene Kennungen.

Tests 158/158 (neu: Seitenfüllung, Feuer-Helfer). Browser geprüft: Rolle und
„Am Stück" mit einer Werkzeugreihe und durchgehendem Papier, Feuer in allen
fünf Zuständen (aus → Glut → klein → voll → lodernd mit drei Scheiten).

## 29. Es wird Tag am Schreibtisch — und Feuerblut hat Seiten (24. August 2026, VANI 5.21.0)

### Drei Fehler
- **Orangene Kästen beim Tippen** (Rolle, Am Stück): Safaris globales `:focus-visible`
  (`outline: 2.5px var(--akzent)`) trifft bei jedem Tipp in ein Textfeld. Jetzt
  `textarea/input/[contenteditable]/.schreibflaeche/.rich-editor:focus-visible { outline: none }`
  — der Cursor zeigt, wo man ist.
- **Feuerblut leer**: die Seiten tragen JPEG-2000-Bilder. pdf.js 6 dekodiert JPX/JBIG2
  per WebAssembly und braucht dafür `wasmUrl` — ohne sie rendert die Seite weiß, obwohl
  Text da ist („Dependent image isn't ready yet"). Jetzt liegen `openjpeg.wasm`,
  `jbig2.wasm`, `qcms_bg.wasm` (+ Fallbacks, Lizenzen) in `vendor/wasm/`, und jedes
  Aufschlagen läuft über `pdfjsDokument(pdfjs, daten)` mit `wasmUrl` (55, 54c).
  Gemessen: Seite 20 vorher 0 dunkle Pixel, mit WASM 6227.
- Hosting-Test liest die Version aus der App (war auf 5.1x festgenagelt).

### Der Himmel lebt (54b)
Pure Helfer: `schreibtischSonnenzeiten(wann)` (Auf-/Untergang übers Jahr, Kosinus um
den 21. Juni), `schreibtischTageszeitInfo(wann, wahl)` → `{stunde, sonne 0..1, u 0..1
(Ost→West), licht, phase, waerme, aufgang, untergang}`; `wahl` kann `morgen/mittag/
golden/abend/nacht` festhalten. `schreibtischHimmelFarben(info, jahreszeit, wetter)`
mischt Nacht → Dämmerung → Horizont → Tag, Winter blasser, Herbst grauer, Regen/Gewitter
wolkig. `schreibtischTageslicht` bleibt als Helligkeit (0..1, jetzt wirklich 1 am Tag).
`maleFenster` neu: Sonne wandert (Position aus `u`, Höhe aus `sonne`), glüht tief
stehend orange, zarte drehende Strahlen; sechs treibende Wolken (weiß/rosig/nachts
hauchzart, dichter bei Regen); Vogelschwärme am Tag (Herbst: Gänse im Keil, Sommer:
schnelle Segler); Baumkronen, Büsche und Gras färben sich nach Jahreszeit (Frühling
hell, Sommer satt, Herbst orange/braun, Winter kahl mit Schnee auf den Ästen) und
dunkeln mit der Nacht; Sonnenseite der Kronen; Schmetterlinge im Sommer; Morgennebel
im Herbst dichter; Eisblumen in den Scheibenecken im Winter bei Dunkelheit; Mond nur,
wenn es dunkel wird. `maleLicht`: Fensterlicht kühl/golden nach `waerme`, ein
Sonnenbalken fällt schräg (nach Sonnenstand) durch beide Fensterhälften auf die
Platte, mit Sprossenschatten und tanzendem Staub; der Raum hellt am Tag ganz auf.
`data-tageszeit` (tag/daemmerung/nacht) + `data-phase` an der Szene.

### Einrichten
`saubererSchreibtisch` + `tageszeit` (`TAGESZEIT_WAHLEN`: echt, morgen, mittag, golden,
abend, nacht, zufall) und `jahreszeit` (`JAHRESZEIT_WAHLEN`: echt, fruehling, sommer,
herbst, winter, zufall); „Überraschung" würfelt beim Betreten und bleibt, solange der
Tisch steht (Signatur trägt nur die Wahl). Zwei Wahlgruppen im Einrichten-Fenster;
`maler.setze({jahreszeitWahl})` malt die statische Schicht neu.

Tests 158/158 (Tageslicht-Tests auf echte Sonne umgestellt, neu: Sonnenzeiten Juni/
Dezember, Info mittag/nacht/golden/morgen, Himmelsfarben Tag/Nacht/Regen/Winter).
Browser: Mittag (blauer Himmel, Sonne, Wolken, Schmetterling, heller Raum), goldene
Stunde im Herbst (orange Kronen, fallende Blätter, warmes Licht), Winternacht (kahle
Bäume, Schnee, Mond, Sterne); Feuerblut im Leser und im aufgeschlagenen Buch.

## 30. Der Salon — die Lieblingswand (24. August 2026, VANI 5.22.0)

Neuer Raum `salon` (`src/56-salon.js`, Icon `rahmen`, in der Leiste nach dem Schreibtisch,
Anleitungs-Kapitel, Spotlight-Befehl über ALLE_RAEUME).

### Daten
`SALON_AUTOREN`: King, Kästner, Funke, Rothfuss — je `id, name, jahre, woher, bild
(autoren/*.jpg), lage (object-position), foto {urheber, lizenz, lizenzUrl, seite}, kurz,
rahmen (nuss/gold/kupfer/dunkel), anrede, zitate [{t, o?, q}], saetze [30+], anfang [12],
kern [[thema, text] × ~29], schluss [10]`. **Zitate sind echt** und tragen ihre Quelle
(bei Übersetzungen das Original in `o`); unsichere stehen als „zugeschrieben". **Rat ist
erfunden** — das steht in der UI unter jedem Rat („erfunden, in … Geist").
`SALON_THEMEN` (11 Themen). Fotos: Wikimedia Commons, Lizenzen in `autoren/quellen.json`
und im Fenster „Über die Bilder"; CC BY-SA verlangt die Nennung — sie steht im Reiter „Über".

### Rat-Generator (pur, getestet)
`salonHash` (FNV), `salonZufall(saat)` (gemischte Saat + LCG + Xorshift-Mischer, unsigned!),
`salonRat(autor, saat, thema)` → `{text, art: 'satz'|'baukasten', thema}`: etwa jeder dritte
ein handgeschriebener Satz, sonst Anfang + Kern (nach Thema gefiltert) + meist Schluss.
`salonRatDesTages(autor, tagKey)` (Saat aus Tag + id). `salonVorrat(autor)` = Sätze +
Anfang×Kern×Schluss (≈ 3 500 je Stimme, 14 162 gesamt). Gleiche Saat → gleicher Rat;
200 Saaten → > 150 verschiedene.

### UI
Wand mit Tapete (Streifen + Ornament), vier Rahmen (Holz/Gold/Kupfer/Ebenholz, Bilderleuchte
mit Lichtkegel, Passepartout, Glasglanz, Messingschild; Auftritt gestaffelt, leichte Neigung,
Hover richtet auf), darunter Kurzsatz und die „Rat des Tages"-Karte. Tipp → `salonSprechen`:
Fenster mit Kopf (Foto, Name), Reiter Rat/Zitate/Über; Rat erscheint Wort für Wort
(Schreibmaschine), Themen-Chips, „Noch einen Rat", „Merken" (Schnipsel), „Damit schreiben"
(Blatt mit dem Satz); Zitate mit Original, Quelle, „Als Schnipsel"/„Kopieren". Eigene Leute:
`neuDoc('mentor', {titel, jahre, woher, notiz, zitate[], rat[], bild, rahmen})`
(Sanitizer in 30-core), Bearbeiten/Abnehmen im Reiter „Über". Zuhause: Karte „Aus dem Salon"
(Tag wählt die Person über `salonHash(tag)`).

### Außerdem
`IDEEN.md` „Das große Brainstorm (nach 5.22)": Salon weitergedacht (Gesprächsrunde,
Schreibaufgaben, Werkregal, Briefe an die Wand, Lesung, mehr Rahmen) und jeder Raum als Ort
(visuell: Diele, Zettelkasten, Papierstapel, Werkstatt, Setzkasten, Musikzimmer …; funktional je
Raum). `CODEX-UEBERGABE.md`: alles seit 5.9 für das Sites-Hosting (Ordner `autoren/`,
`vendor/wasm/` mitkopieren — `copy-vani.mjs` tut es). `package.json build.files` + `autoren/**`.

Tests 159/159 (neu: Salon-Vertrag: 4 Stimmen, ≥ 5 Zitate mit Quelle, ≥ 3000 Vorrat, alle Themen
je Stimme, Wiederholbarkeit, Vielfalt, Themenfilter). Browser: vier Rahmen mit Bildern, Rat des
Tages je Person, Sprechfenster (Kästner: 12 Chips, Dialog-Rat, 14 Zitate mit Quelle).

## 31. Salon, Stufe zwei — und Räume als Orte (24. August 2026, VANI 5.23.0)

### Salon
- **Frag die Wand**: Eingabezeile oben; `salonThemaAusFrage` (Stichwort → Thema, pur) und
  `salonRunde(frage)`: alle sechs Stimmen antworten nacheinander als Sprechblasen mit
  Porträt, Wort für Wort; „Noch eine Runde".
- **Schreibaufgaben** je Hausherr (6), Reiter „Aufgaben" im Fenster und „Schreibaufgabe
  des Tages" auf der Wand; `salonAufgabeAnnehmen` legt ein Blatt mit Kopfzeile an, öffnet
  den Schreibraum und startet `starteSprint(min)`.
- **Werkregal**: Reiter „Werke" mit gezeichneten Buchrücken (Titel, Jahr); Tipp = gelesen
  (`D.einst.salonGelesen[id]`, STANDARD_EINST, reist mit).
- **Lesung**: Knopf am Zitat liest die deutsche Fassung vor (`vorlesen`), das Foto im
  Fensterkopf leuchtet (`.salon-fenster.liest`).
- **Zitate im Original zuerst** (King, Rothfuss, Pratchett: `en: true`): englischer Text,
  „Übersetzung" klappt die deutsche Fassung auf; Kopieren/Schnipsel nehmen beides.
- **Gästezimmer**: Terry Pratchett (CC BY 3.0, Luigi Novi) und Astrid Lindgren (gemeinfrei)
  mit je ≥ 5 Zitaten, ≥ 12 Sätzen, 11 Kernen; `SALON_GAESTE`, `SALON_FEST`.
- Wand: Zierecken an den Rahmen, Licht der Wand folgt der Tageszeit (`data-licht`),
  Sockelleiste, Fragezeile, Aufgabenkarte, Abschnitte „Gästezimmer"/„Deine Wand".
- Daten liegen in `SALON_ZUSATZ` (Werke, Aufgaben, `en`) und werden beim Laden in
  `SALON_AUTOREN` gemischt.

### Räume als Orte (`src/57-orte.js`, Standard **aus**)
- `saubereOrte` (pur): `an` (aus), `tueren` (an), `geraeusche` (aus), je Raum ein Schalter;
  `orteRaumFuer` (heft→hefte, projekt→projekte, brett→cluster); `orteAktiv(raum)`.
- Router ruft nach jedem Zeichnen `orteAnwenden(haupt, raum)`: setzt `data-orte` am
  `html`, `data-raum`/`data-ort` am `#raum`, hängt `orteKulisse(raum)` davor (SVG-Bühnen:
  Diele mit Garderobe/Spiegel/Konsole + Neuigkeiten-Chips, Zettelkasten mit Wochenreitern +
  „Kasten schütteln" (drei zufällige Zettel), Papierstapel mit oberstem Titel, Lesetisch,
  Korkwand mit Nadeln und roter Schnur, Tischtuch mit Steinen, Setzkasten mit gespiegelten
  Lettern aus den letzten Titeln, Musikzimmer mit Plattenspieler (dreht, wenn Klang
  spielt), Telefonbank, Werkzeugkasten) und lässt die Tür aufgehen (`.tuer-auf`, optional
  Klick). Häute per CSS: Karteikarten, Papierstapel mit Eselsohr, angepinnte Karten auf
  Kork, Steine auf Leinen, Bleilettern, Plattenhüllen, Papierstreifen, Schubladenfronten.
- Feinheiten: neuer Abschnitt „Orte" (`orteKarte`): Hauptschalter, Türen, Geräusch, je Raum.

Tests 160/160 (neu: Gäste/Werke/Aufgaben/`en`/Themenfrage, Orte-Vorgaben). Browser: Runde mit
sechs Sprechblasen, King-Zitat im Original + Übersetzung auf Klick, Regal mit Gelesen-Häkchen,
Aufgabe des Tages; Orte an: Diele mit drei Chips, Zettelkasten mit Reitern und Karteikarten,
Kulissen in Projekte/Klang/Wörter/Feinheiten.

## 32. Der gemalte Salon, die Sitzung, das Diktat, der Wort-Vergleich (24. August 2026, VANI 5.24.0)

### Neue Dateien
- `src/56b-salon-malerei.js` — `salonMaler(canvas)`: Leinwand hinter der Wand (Damasttapete mit
  Ranken und Medaillons, Stuckleiste, Holzvertäfelung mit Kassetten, Kamin mit brennendem Feuer
  und Funken, Sessel, Teetisch, zwei Wandleuchter mit je zwei zitternden Flammen und Schein, Staub
  im Licht; Helligkeit folgt `schreibtischTageszeitInfo`; pausiert unter Schreibraum/Leser/hidden).
  In `RENDER.salon` als `.salon-malerei` vor die Galerie gehängt, Stopp per MutationObserver.
  Kopf-Knopf „Salon am Abend" (`salonKlang`: kamin .28 + uhr .14).
- `src/45c-diktat.js` — Diktat über `webkitSpeechRecognition` (iPad ≥ 14.5, Chrome): Knopf im
  Schreibraum-Kopf (nur wenn möglich), `diktatUmschalten` startet eine dauerhafte deutsche
  Erkennung, `diktatSaeubern` (pur, getestet) macht aus „Punkt/Komma/Fragezeichen/neuer Absatz"
  Zeichen und schreibt nach Satzende groß; `diktatEinfuegen` fügt an der Schreibstelle ein
  (Textarea oder contenteditable via execCommand); lange Pause = Absatz; Zwischenanzeige als
  Pille unten; Neustart bei `onend`, Stopp bei Rechtefehlern.
- `src/58-sitzung.js` — **Sitzung beginnen** (`sitzungBeginnen`): Dauer (10/20/45/ohne),
  Wortziel, Woran (neues Blatt oder einer der letzten drei Texte), Klang (still/Tisch/Garten/wie
  gerade), Kerze, Rat von der Wand (Vorschau, „Anderer Rat"); Einstellungen bleiben in
  `D.einst.sitzung`. `sitzungStarten` setzt Klang, legt das Blatt an (Rat als erste Zeile),
  öffnet den Schreibraum und zündet `starteSprint(min)`; ohne Kerze läuft eine eigene Uhr.
  **Bilanz** (`sitzungBilanz`): Wörter, Minuten, Ziel-Prozent, „Ein Satz von heute"
  (`sitzungFundsatz`, pur: längster neuer vollständiger Satz) als Fundstück, ein Lob von der Wand
  (Rat zum Thema ende/routine); wird von `beendeSprint` (45) und von `schliesseSchreibraum`
  (ohne Kerze) gerufen. Einstieg: Tintenfass-Menü am Tisch, Knopf im Schreibfeuer, Spotlight.
  **Wort-Diff** (`wortDiff`, pur, getestet): LCS auf Wörtern (Matrix bis 6000×6000, darüber
  Anfang/Ende-Vergleich), `wortDiffBilanz`, `wortDiffElement` (ins/del), `staendeVergleichen`
  als Lesebogen — im Schreibraum unter „Frühere Stände" → „Mit jetzt vergleichen".
- Orte: `raumklang` (Standard aus) in `saubereOrte`; `orteRaumklang` setzt je Ort einen leisen
  Grundton (Diele: Uhr, Zettelkasten: Café, Papierstapel: Blätter, Lesetisch/Korkwand: Kamin,
  Tischtuch: Wind, Setzkasten: Uhr, Telefonbank: Regendach) — nur, wenn keine eigene laute
  Mischung läuft; volle Raumhintergründe je Ort per CSS.
- `IDEEN.md` „Runde 3 (nach 5.24)": Hören und Stimme, Hand und Körper, Zeit und Gedächtnis,
  Welt und andere, Werkzeug und Tiefe, Schönheit.

Tests 163/163 (neu: Diktat-Säuberung, Wort-Diff inkl. Grenze, Fundsatz, Raumklang-Vorgabe).
Browser: gemalter Salon (Leinwand 879×1293 gefüllt), Klangknopf, Sitzungsfenster mit Rat-Vorschau,
Diktat-Knopf im Schreibraum (Chrome), Raumklang-Schalter in den Feinheiten.

## 33. Das Zimmer, die Ringe, die Lupe — Runde 3 gebaut (24. August 2026, VANI 5.25.0)

### Salon, Stufe drei
- Die Wand ist ein Zimmer: `RENDER.salon` baut nur noch die Rahmen in die gemalte Galerie
  (`.salon-galerie.zimmer`: Reihe „haus" mit vier, Reihe „gaeste" mit Gästen und eigenen
  Leuten, darunter Vertäfelung und Kamin sichtbar); Kurzsätze und Rat des Tages wandern als
  Karten auf die **Konsole** unter der Wand (`.salon-konsole`, Miniporträt je Karte).
- **„Setz dich"**: unsichtbare Fläche über dem Sessel (`.salon-sessel`) startet die Sitzung;
  eine Fläche über dem Kamin schaltet den Salon-Klang. Der **Kamin brennt höher, wenn das
  Kaminknistern spielt** (Painter liest `D.einst.ambience.kamin`).
- **Briefe an die Wand**: `salonBriefSchreiben(an)` legt ein Blatt „Brief an …" an (Anrede
  vorausgefüllt) und merkt sich den Brief in `D.einst.salonBriefe` (`saubereSalonBriefe`, pur).
  `salonBriefeNachsehen` (beim Betreten des Salons) legt nach drei Tagen eine **Antwort** als
  Schnipsel ab — zwei Räte in der Stimme, Thema aus dem Brieftext (`salonThemaAusFrage`), klar
  als erfunden markiert; Karte „Briefe unterwegs" mit Restzeit. Icon `brief` neu im Icon-Satz.
### Orte, Stufe drei
- Setzkasten-Lettern kommen aus den **Wörtern der Wortkisten** (`woerterInKiste('alle','','neu')`),
  die Diele trägt **Jahreszeitendeko** an der Garderobe (Zweig/Blüte/Strohhut/Blatt), im
  Musikzimmer sind die **Platten Klangbilder** (`KLANG_SZENEN` auflegen, „Nadel heben").
### Runde 3
- **Das Jahr in Ringen** (`src/59-jahresringe.js`): `jahresringeDaten(tage, jahr)` (12 Monate,
  Anteil, Jahreszeit), `jahresringeJahre`, `jahresringeSVG` (unrunde Ringe, Kerbe für leere
  Monate, Rinde, Monatsnamen); Fenster `zeigeJahresringe` mit Jahreswahl, Tipp auf einen Ring
  listet die Texte des Monats, „Als SVG kopieren". Knopf in den Feinheiten (Statistik) und
  Spotlight.
- **Textlupe** (`src/45d-textlupe.js`): `textLupe(text)` (pur): Wiederholungen (≥ 3, ≥ 4 Zeichen,
  Stoppwortliste), Füll-/Verstärkerwörter, Satzlängen (Mittel, längster, kürzester, Streuung),
  Absätze; `zeigeTextlupe` mit Rhythmus-Balken, Chips und „Im Text markieren" (gelb/rosa im
  Lesebogen). Im Schreibraum-Menü neben „Stand einfrieren".
- **Klangkarte je Text**: `klangkarteMerken(doc)` beim Speichern (Textarea und Rich-Editor
  über `beiSpeichern`), `doc.klang` (Sanitizer), `klangkarteAnbieten` beim Öffnen („Damals
  lief: … — Wieder an"), wenn gerade nichts spielt.
- **Pause nach 40 Minuten**: `pauseErinnerungStart/Stopp` (Schreibraum auf/zu), Einstellung
  „Pause nach 40 Minuten" im Schreibraum (`D.einst.pausenErinnerung`, Standard an), leise Toasts.
- **Atemminute vor der Sitzung**: Schalter „Eine Minute atmen vorher" (`e.atmen`),
  `sitzungAtmen` — Kreis atmet 4 ein / 6 aus, sechsmal, überspringbar.
- **Heute vor einem Jahr**: `heuteVorEinemJahr(docs, jetzt)` (pur) sucht einen Text vom selben
  Tag und Monat aus einem früheren Jahr; `baueAltesBlatt` legt ihn als vergilbtes Blatt mit
  Datum und Stempel „vor einem Jahr" auf den Tisch (links vorn); Tipp öffnet ihn. In der Signatur.
- Diktat wird beim Schließen des Schreibraums sauber beendet.

Tests 167/167 (neu: Textlupe, Jahresringe-Daten/Jahre/SVG, Heute-vor-einem-Jahr, Salon-Briefe).
Browser: Zimmer mit zwei Rahmenreihen, Sessel- und Kaminfläche, sechs Konsolenkarten, Brief-Fenster,
Jahresringe (12 Ringe, „841 Wörter an 1 Tagen"), Textlupe (6 Zahlen), altes Blatt auf dem Tisch.

## 34. Orte mit Leben, die Schreibmaschine, vier Stimmen mehr (24. August 2026, VANI 5.26.0)

### Orte, Stufe vier (`src/57-orte.js`, neu geschrieben)
- Kulissen sind jetzt 150 px hoch und voller Dinge: **Diele** mit blauem Detektivmantel
  (Kragen, Gürtel, zwei Knopfreihen), Hut, Schal, Jahreszeitendeko, Schuhen, Schirmständer,
  **Schlüsselbrett** mit drei Schlüsseln (einer trägt einen kleinen VW-Bus als Anhänger),
  **Spiegel** mit Goldrahmen und einer Zeile, als hätte jemand mit Edding drübergeschrieben
  (Einstellung `orte.spiegelZeile`, Standard „Heute: ein Satz reicht.", max. 60 Zeichen — keine
  Liedzeile im Code), Konsole mit Briefen, Katze, Wanduhr mit richtigen Zeigern.
  **Zettelkasten** mit stehenden Karten, Messingschild, herausragendem letzten Zettel, Stempel,
  Füller, Büroklammern. **Papierstapel** als Schreibtisch: das oberste Blatt zeigt Titel und
  Anfang des neuesten Blatts auf den Linien, Briefbeschwerer, Bleistift, Tintenfass, ein
  Papierflieger, der ab und zu segelt. **Lesetisch** mit Lampe (tippen schaltet), Bücherstapel,
  Tasse mit Dampf, Brille, Pflanze, Lesezeichenband — und der **Schreibmaschine** in der Mitte.
  **Korkwand** mit Karten, roter Schnur, Polaroid mit Klebeband, Kalenderblatt mit heutigem
  Tag, Post-its mit den drei neuesten Projekten (tippen öffnet), Bleistift an der Schnur.
  **Küchentisch** (statt Karo-Tischtuch): Holz, aufgeschlagenes Heft mit Bleistift-Gedankenkarte,
  zwei Zettel mit Messingnadeln und rotem Faden, Teetasse mit Dampf, Keks, Rosmarin, Späne.
  **Setzkasten** mit Fächern, Farbwalze und Andruckbogen (die neuesten Wörter, richtig herum).
  **Musikzimmer** mit Grammophon-Horn, schwebenden Noten wenn etwas spielt, Metronom, Kerze.
  **Telefonbank** mit Wählscheibe, Notizblock mit Gekritzel, Lampe, Hut, Farn. **Werkzeugkasten**
  mit Lochwand, Hammer, Säge, Zange, Wasserwaage (Libelle wandert beim Tippen), Maßband.
- **Alles reagiert auf Tippen** (`orteTipp`, `orteBeleben`, `ORTE_TUN`): Wackeln, ein Satz als
  Toast (`data-sag`), optional Tick (wenn „leises Geräusch" an), manchmal eine Tat
  (`data-tun`: Schreibmaschine öffnen, Lampe schalten, Spiegel wischen, oberstes Blatt öffnen,
  letzten Zettel öffnen, Projekt öffnen). Tastatur: Enter/Leertaste auf fokussiertem Ding.
- **Kleine Bewegungen** (`orte.bewegung`, Standard an; `html[data-orte-bewegung]`): Dampf, Schal,
  Katzenschwanz, Sekundenzeiger, Schlüsselbund, Papierflieger, Blätter, Pendel, Kerzenflamme,
  Lesezeichenband, Glühbirnenflackern, Noten, eine Taste der Schreibmaschine. Alle Ambient-
  Animationen liegen unter `.ort-kulisse.lebt`; `prefers-reduced-motion` schaltet sie ab.
- **Der Spiegel zeigt dich** (`orte.spiegelKamera`, Standard aus): `orteSpiegelKamera` holt die
  Innenkamera (getUserMedia, facingMode user, 320 px), legt ein `<video>` gespiegelt, unscharf
  und mit Nebel-Vignette genau in die Spiegelfläche (Koordinaten aus der viewBox-Abbildung,
  ResizeObserver), die Edding-Zeile liegt als HTML darüber. Stream stoppt beim Verlassen der
  Diele (`orteKameraStopp` in `orteAnwenden`). Verweigert die Nutzerin, bleibt die Kamera in
  dieser Sitzung aus (Toast). Nichts wird gespeichert oder gesendet. Feinheiten-Karte: Schalter
  „Kleine Bewegungen", Textfeld „Mit Edding auf dem Spiegel", Schalter „Der Spiegel zeigt dich".
- Transform-Attribute liegen nie auf dem wackelnden Element selbst (CSS-transform würde sie
  überschreiben) — deshalb innere `<g transform>`.

### Die Schreibmaschine (`src/57b-schreibmaschine.js`, neu)
- `schreibmaschineOeffnen(startText?)` legt eine Bühne über alles: Kopf (Band: schwarz/rot/
  blau/grün, Papier: weiß/creme/gelb/kariert, „Wie früher" = keine Rücktaste, Ton, „Als Blatt
  ablegen", Schließen), darunter der Bogen in der Walze (das Papier fährt: Spalte → translateX
  in `ch`, Zeile → translateY; die Schreibstelle liegt fest über der Walze), darunter die
  gezeichnete Maschine (SVG: Wagen mit Hebel, Farbband, 30 Typenhebel, vier Tastenreihen QWERTZ,
  Leertaste, Glocke). Eine unsichtbare Textarea fängt die Eingabe; neue Zeichen werden mit
  34 ms Abstand „getippt" (Taste drückt, Typenhebel schlägt, Klack), bei Spalte 52 klingelt die
  Glocke (`schreibmaschineGlocke`), bei Zeile 60 und bei Enter fährt der Wagen zurück. Jede Type
  schlägt ein wenig anders (`schreibmaschineSchlag`: Stärke 0–3, Versatz, Drehung — pur,
  wiederholbar). `schreibmaschineZeilen(text, 60)` bricht wie die Maschine (pur).
  Einstellungen in `D.einst.schreibmaschine` (`saubereSchreibmaschine`, STANDARD_EINST).
  Geräusche synthetisch (`schreibmaschineKlang`: Rauschstöße + kurze Töne). Escape schließt;
  mit ungetipptem Rest fragt sie, ob sie es ablegen soll. Auch im Spotlight („An die
  Schreibmaschine") und als Chip/Ding auf dem Lesetisch der Hefte.

### Salon: vier Stimmen mehr, englischer Rat (`src/56a-salon-stimmen.js`, neu; lädt vor 56)
- **Tolkien, Blyton, Paolini, Twain** als Gäste (`SALON_GAESTE_MEHR`) mit Fotos (`autoren/`:
  Tolkien ca. 1925 PD, Blyton ca. 1923 PD, Paolini 2024 CC0 Library of Congress, Twain 1907
  Bradley PD — `autoren/quellen.json`), echten Zitaten mit Quelle (Original + Übersetzung;
  unsichere als „zugeschrieben"), Werken, Aufgaben, und Rat auf **Englisch** (saetze, anfang,
  kern, schluss) mit der **deutschen Fassung Satz für Satz parallel in `de`** (gleiche Längen,
  gleiche Kern-Themen-Reihenfolge): `salonStimmeDe(autor)` baut die deutsche Stimme, und weil
  `salonRat` nur über Längen und Reihenfolge würfelt, gibt dieselbe Saat denselben Rat in beiden
  Sprachen — `salonRatZweisprachig(autor, saat, thema)` → `{ text, de }`.
- **King, Rothfuss, Pratchett raten jetzt englisch** (`SALON_RAT_EN`, Übersetzungen ihrer
  deutschen Sätze); beim Einmischen in 56-salon.js wandert ihr deutscher Rat nach `de`.
- Überall, wo Rat steht, liegt die Übersetzung dabei: Sprechfenster (Knopf „Übersetzung"
  unter dem Rat), Konsolenkarten (`.st-de`), Runde (`.salon-blase-de`), Sitzung (Vorschau und
  Bilanz), Zuhause-Karte (`.salonkarte-de`), Briefantworten (in Klammern). Anrede im Brief „Dear
  …" bei englischen Stimmen; Blyton „Liebe". Gäste-Reihen zu je fünf (`.salon-reihen-gaeste`).
- `SALON_FEST` hat jetzt zehn Stimmen; Tests angepasst.
- **„Setz dich" liegt auf dem Sessel**: `.salon-sessel { left: calc(50% - min(130px, 18%) -
  118px); bottom: 20px; 100×116 }` deckt den gemalten Sessel (`sx = kx - kb/2 - 110`).
- **Mehr Feuer**: 30 Funken mit Flimmern und Größe, Rauchschwaden über den Flammen, atmende
  Glut auf den Scheiten, sieben Flammen, Hitzeschleier; alles höher, wenn das Kaminknistern
  spielt.

### Wortkisten: der Rand
- `WORTKISTEN_RAENDER` (Holz, Leinen, Goldkante, Schwarz, Papier, eigene Farbe) im Kisten-
  formular (Chips + Farbwähler), gespeichert als `kistenrand` / `kistenrandFarbe` (Sanitizer:
  `[a-z]{1,16}` / `#rrggbb`; **nicht `rand`**, das ist das Ja/Nein der Hefte). Darstellung über
  `.wortkiste-mini.rand-<art>` und `--kistenrand`.

Tests 170/170 (neu `test/stimmen-orte.mjs`: Stimmen parallel, Zweisprachigkeit bei gleicher Saat,
Schreibmaschine pur, Orte-Einstellungen, Umbruch, Kistenrand-Sanitizer).
Browser: alle zehn Kulissen gerendert (Overlay-Probe), Tippen auf Mantel → Toast, Lampe → Licht
aus, Schreibmaschine tippt vier Zeilen mit Glocke, Twain rät englisch mit Übersetzung, „Setz dich"
über dem gemalten Sessel, Blätter als liniertes Papier, Küchentisch mit Zetteln, Kistenformular
mit Randwahl.

## 35. Die Wand liest mit: Einlesung, Kenntnis, Gespräch (23. August 2026, VANI 5.27.0)

### Die Kenntnis (`src/56e-salon-kenntnis.js`)
- `kenntnisSammeln(docs, {statsTage})` gewinnt aus den eigenen Texten auf dem Gerät (Blätter,
  Heftseiten, Szenen, Schnipsel) **Figuren, Schauplätze, Begriffe, Sätze, Werke, Zahlen** —
  ohne Wörterbuch, rein aus Stellung im Satz: Figuren stehen groß, ohne Artikel davor, neben
  Verben („sagte", „nickte" und alles auf -te), begleiten andere Namen, tragen Genitive
  („Vals" zählt zu „Val"); Schauplätze folgen zweimal einem artikellosen „nach/in/aus/durch/
  bei"; Begriffe sind oft, groß und ungewöhnlich. Kleinschreibung an anderer Stelle im Text
  schließt einen Namen aus (`hast/Hast`). Auf 118.776 Wörtern echtem Material dauert das
  ~300 ms und findet die richtigen Leute.
- `kenntnisFrage(k, frage)` liest eine Frage: Absicht (wer/wo/zahl/stelle/erster/werke/wann/
  figuren/begriffe/saetze) und das Wesen, um das es geht; `kenntnisSaetze` trennt Sätze,
  `kenntnisSignatur` merkt den Stand (Cache in `salonKenntnis()`).
- **Nichts davon verlässt das Gerät.**

### Das Gespräch (`src/56f-salon-gespraech.js`)
- `GESPRAECH_STIMMEN` / `GESPRAECH_DE`: je Stimme zwölf Mustergruppen (gruss, figur, figurFrage,
  ort, begriff, satz, zahl, werke, wann, liste, unbekannt, leer, ausEinlesung) — englische
  Stimmen englisch, deutsche Fassung Muster für Muster parallel (gleicher Index).
- `gespraechAntwort(autor, antwort, k, {anrede, saat})` baut daraus die Antwort: Muster + Fakten
  aus den eigenen Texten (Zahl der Nennungen, Werk, erste Nennung, Begleiter, häufigstes Verb)
  + ein Handwerkshinweis aus den Zahlen (redet viel/kaum, immer allein, immer dasselbe Verb,
  wandert durch mehrere Werke) + eine Frage der Stimme + **Belegstellen** aus dem eigenen Text,
  die man antippen kann. Gleiche Saat → gleiche Antwort, in beiden Sprachen dasselbe Muster.

### Die Einlesung (`src/56d-salon-einlesung.js`)
- Festgehalten: **Stand 22. August 2026, „splitternd", 118.776 Wörter, zehn Werke.** Die Wand
  hat gelesen: `EINLESUNG_WERKE` (Form, Ton, Inhalt je Werk), `EINLESUNG_FIGUREN` (≈40 Leute mit
  Kurzporträt und Details), `EINLESUNG_ORTE`, `EINLESUNG_BEGRIFFE`, `EINLESUNG_STELLEN`.
- `EINLESUNG_STIMMEN`: je Stimme **Gruß, sechs bis sieben Beobachtungen, fünf Fragen an die
  Autorin, der Satz, den sie behalten hat (mit Begründung), und acht Figurennotizen** — in ihrer
  Sprache, mit deutscher Fassung bei den englischen Stimmen. Beispiel: King über die Schnürsenkel,
  Kästner über Herrn Reum, Funke über Hope, Rothfuss über Jemmys Handschuhe, Pratchett über
  Bobby Ferran, Lindgren über Theos Schuhe, Tolkien über Reysvard, Blyton über Clark, Paolini
  über Jakes Prämisse, Twain über Mr. Humble.
- `einlesungFigur/Notiz/Ort/Begriff/StimmenZu` und `einlesungFrage(text)` — damit beantwortet die
  Wand auch Fragen zu Figuren, die (noch) nicht auf dem Gerät liegen, ohne Zahlen zu erfinden
  (`ausEinlesung`-Muster je Stimme).

### Im Salon
- Neuer Reiter **„Deine Welten"** im Sprechfenster (`salonWeltenSeite`): Stand der Einlesung,
  Gruß, und fünf Unterreiter — *Was mir auffiel* (Beobachtungen + Lieblingssatz), *Deine Leute*
  (Figurenchips → Einlesungskarte + Notiz der Stimme + „so oft kommt sie in deinen Texten vor" +
  „dazu haben auch … etwas gesagt"), *Deine Werke*, *Fragen an dich* (tippen legt ein Blatt an),
  *Jetzt gerade* (lebendige Kenntnis: Chips für Figuren/Orte/Begriffe/Zahlen/Werke + freies
  Fragefeld).
- Die **Runde** (Frage an die ganze Wand) antwortet aus dem Material, sobald die Frage es berührt.
- Salonklang ist jetzt **standardmäßig aus** und hat einen Schalter im Kopf (`salonTonAn`,
  `D.einst.salonTon`); neuer Knopf „Wie die Wand dich nennt" (`D.einst.salonAnrede`,
  `salonAnrede()` fällt auf den Profilnamen zurück).
- `SALON_UEBER` (56g) hat je Stimme einen vierten Absatz: worauf sie beim Lesen deiner Seiten achtet.

### Die Katze (`src/57c-katze.js`)
- Rotgetigert, gezeichnet mit Ohren, Schnurrhaaren, Pfoten, Schwanz; Zustand aus Uhrzeit und
  Tagespensum (`katzeZustand`). Antippen führt durch blinzeln → schnurren → strecken → putzen →
  miauen → einrollen (`katzeNaechsteTat`, `katzeSatz`), Halten streichelt sie (Herzen, Schnurren,
  Dauer wird gemeldet), wache Augen folgen dem Zeiger, Ohren zucken, Schlaf-z steigen auf.
  **Echte Geräusche**: `klang/katze-miau.wav` (CC0, freemaster2) und `klang/katze-schnurr.wav`
  (CC BY-SA 4.0, Pangea1962), gekürzt und mono gewandelt, Quellen in `klang/quellen.json`;
  abschaltbar (`orte.katzeTon`), Name einstellbar (`orte.katzeName`).

### Diele, Spiegel, Schreibmaschine, Fehler
- **Mantel**: aus dem Uniform-Rechteck ist ein Trenchcoat geworden (Revers, Schulterklappen,
  Sturmpatte, Ärmel, Gürtel mit Schnalle, Taschenpatten, Falten, Saum).
- **Spiegel**: die Edding-Zeile bricht jetzt in bis zu vier Zeilen und wird nie abgeschnitten;
  der Tipp bewegt Rahmen **und** Glas (die Gruppe hat einen eigenen Ursprung) und haucht das Glas
  an — mit wechselnden Zeilen, die aus Anrede, Wörtern des Tages und Wochentag entstehen.
- **Schreibmaschine**: Bühne von z-index 320 auf **90** (Rückfrage und Toasts lagen darunter und
  waren unsichtbar — das war der „Aufhänger"); Eingabe läuft über eine **Warteschlange** statt
  einer Timerkette je Ereignis (kein doppelter Text mehr, Timer wird beim Schließen gelöscht);
  Löschen ist wieder erlaubt (außer „wie früher"); Glocke erst vier Zeichen vor dem Rand; die
  weiße Leiste unten war die Leertaste — jetzt Teil der Maschine; Fokus wird nicht mehr gestohlen
  (kein blur→focus-Kreis), Hinweis „Tipp aufs Papier"; neuer Knopf **„Ablegen & öffnen"**;
  `schliesst`-Sperre wird zurückgesetzt, `_smOffen` heilt sich, wenn die Bühne verschwand.
- Weitere Funde aus dem Audit behoben: Katzenschnurren wurde nie gestoppt; Kerzen-, Tisch- und
  Salonmaler laufen unter der Schreibmaschine nicht weiter; `36-caret.js` misst die unsichtbare
  Maschinen-Textarea nicht mehr; `zeigeDeck` gibt den Fokus zurück; „Los" in der Sitzung hat ein
  Fangnetz; die Dielen-Kamera sperrt nur noch bei echter Verweigerung; `frage` im Salon war von
  einem Eingabefeld verdeckt (umbenannt).
- **Hefte, Projekte, Cluster, Kisten und Bücher öffnen nicht mehr als leeres Blatt** im
  Schreibraum, sondern in ihrem Raum (`oeffneSchreibraum` leitet weiter) — der Text war da,
  nur nicht sichtbar.

Tests 173/173 (neu `test/kenntnis.mjs`: Kenntnis pur, Gespräch je Stimme in beiden Sprachen,
Über-Texte/Themen/Aufgabenkategorien). Browser geprüft: Einlesung in allen Reitern, Fragen zu
Theo/Victorio/Hope/Reysvard/ES IST RICHTIG/splitternd/DREAMER, Schreibmaschine tippen → schließen
→ ablegen → wieder öffnen, Katze mit Ton, Lautsprecher oben links, Spiegelzeile vollständig.

### Nachtrag zu §35: versiegelt, lernfähig, entklemmt

**Die Einlesung liegt nicht im Quelltext.** `src/56d-salon-einlesung.js` enthält nur noch Code:
Umschlag holen (`einlesung/umschlag.json` — Datum und Zahl der Werke, sonst nichts), entsiegeln
(`einlesungEntsiegeln`), im `kv`-Speicher dieses Geräts merken (`einlesungAusSpeicher`,
`einlesungBereit`), vergessen (`einlesungVergessen`) und nachschlagen (`einlesungFigur`,
`einlesungNotiz`, `einlesungOrt`, `einlesungBegriff`, `einlesungStimmenZu`, `einlesungFrage`).
Der Inhalt steht verschlüsselt in `einlesung/einlesung.enc` (AES-256-GCM, PBKDF2-SHA-256,
200 000 Runden, Format `VANIEINL1` + Salz + IV + Chiffrat) — im öffentlichen Repo also Rauschen.
Erzeugt mit `node werkzeug/einlesung-versiegeln.mjs [Passwort]` aus `einlesung/einlesung.json`,
das per `.gitignore` **lokal bleibt**. Im Salon zeigt „Deine Welten" ohne Passwort nur den
Umschlag mit dem Knopf „Umschlag öffnen"; danach ist alles da, auch nach dem Neuladen.

**Dazulernen** (`src/56h-salon-lernen.js`): `lesungStand(k)` macht aus der Kenntnis einen
zählbaren Stand (Wörter, Texte, Werke, Figuren mit Häufigkeit, Orte, Begriffe — kein Text),
`lesungVergleich(alt, neu)` findet neue Werke, neue Namen, neue Orte, neue Begriffe, gewachsene
Texte und Figuren, die lauter geworden sind; `lesungFaellig` sagt, ab wann sich Nachlesen lohnt
(1500 Wörter, ein neues Werk oder zwei neue Namen). `salonNachlesen()` hält den Unterschied als
Dokument vom Typ `lesung` fest (Sanitizer in 30-core) und lässt jede Stimme zwei Sätze dazu sagen
(`lesungNotiz`, englische Stimmen englisch). Im Reiter **Chronik** stehen die große Lesung, alle
Nachlesungen mit dem, was diese Stimme damals gesagt hat, und — wenn etwas dazugekommen ist —
„Jetzt nachlesen lassen". Die Lesungen reisen mit Sicherung und Kopplung mit.

**Behoben:** `.append(null)` schrieb das Wort „null" in die Seite (Rat mit fehlender Übersetzung,
Reiterzeile, Salonwand ohne offene Briefe, Wörterraum). Dafür gibt es jetzt `anfuegen(ziel, …)`
neben `el()` in 30-core, das null und false überspringt. Die Tippflächen für **Sessel und Kamin**
kommen jetzt vom Maler selbst (`salonMaler().flaechen()` rechnet aus, wo die Möbel wirklich
stehen) und werden per ResizeObserver nachgeführt — kein Raten mehr in CSS. Die **19 Themen**
im Rat-Reiter stehen in einer Zeile mit „+ n Themen" zum Aufklappen.

**Nachrecherchiert** (56g): Rothfuss (sieben Jahre schreiben, zwei Jahre Absagen, Wettbewerb),
King (die geretteten Seiten, 2.500 Dollar Vorschuss), Blyton (zwei Zeigefinger, „Kinoleinwand im
Kopf", roter Schal, ein Buch in fünf Tagen), Tolkien (die leere Seite in den Prüfungsarbeiten),
Pratchett (achtzig Kilo Erz, Lehmofen, Donnerkeil-Eisen), Paolini (Abschluss mit fünfzehn, drei
Jahre bis zum Selbstverlag, Hiaasen, Guinness-Rekord).

Tests 177/177 (neu `test/lernen.mjs`: Stand/Vergleich/Fälligkeit, Notizen je Stimme, versiegelte
Einlesung bleibt leer und bricht nichts, `anfuegen` überspringt null).

### 5.27.1 — Reiter, Personenblatt, ein eigener Satz an der Wand

- **Reiterfehler behoben:** `.salon-welten { display: grid }` stand später im Stylesheet als
  `.salon-seite { display: none }` und hat es überschrieben — die Welten-Seite blieb sichtbar,
  auch wenn man auf „Zitate" wechselte. Jetzt setzt nur noch `.salon-seite.salon-welten.an` das
  `display`. Merke: in Umschalt-Systemen nie `display` an einer zweiten Klasse setzen.
- **Aufgaben der englischen Stimmen** waren bei King und Rothfuss noch deutsch (die kamen aus
  SALON_ZUSATZ) — alle zwölf übersetzt. Vertrag im Test: bei `a.en` dürfen weder Aufgaben noch
  Sätze noch Kern-Zeilen deutsche Spuren tragen.
- **Das Personenblatt** (`src/56i-salon-personenblatt.js`): `personenblattDaten(name, k)` sammelt
  alles über eine Figur, einen Ort oder einen Begriff — Nennungen, Werke mit Anteil, Begleiter,
  häufigste Verben, Redeanteil, bis zu vierzig Stellen; `personenblattSatz(d)` fasst es in einem
  Atemzug zusammen. `zeigePersonenblatt(name, autor?)` baut daraus ein Fenster: Einlesungskarte,
  Balken je Werk, Begleiter-Chips (führen zum nächsten Blatt), Verben, alle Stellen zum Antippen,
  die Notizen aller Stimmen dazu, und was die Stimme, mit der man gerade spricht, dazu sagt.
  Zugänge: „Deine Leute" → „Personenblatt öffnen", jede Antwort mit Wesen, Spotlight.
- **Ein eigener Satz an der Wand:** zwischen den Porträts hängt ein gerahmter Satz aus den
  eigenen Texten, mit Schild „von dir" — jeden Tag ein anderer, Tipp öffnet die Stelle.
- **Unauffälliger Aktualisieren-Knopf** oben in den Feinheiten neben „Stimmung", mit Fassungs-
  nummer daneben (`.still-aktualisieren`), damit man zum Aktualisieren nicht mehr scrollen muss.

Tests 178/178.

### 5.27.2 — Der Mantel, der Werke-Schalter, eine Salon-Karte

- **Der blaue Mantel** ist komplett neu gezeichnet. Vorher wirkte er wie eine Uniform: symmetrisch,
  zwei Knopfreihen, Schulterklappen, breiter als lang. Jetzt hängt ein Trenchcoat am **Bügel**,
  schmale Schulter (24 breit), langer Fall bis knapp über den Boden (Saum 34 breit, 68 hoch —
  etwa doppelt so hoch wie breit, sonst sieht es aus wie eine Jacke), **Ärmel liegen innerhalb
  der Silhouette** und sind nur durch Ton und Naht getrennt, Wickelschnitt mit Übertritt statt
  Knopfreihen (zwei versetzte Knöpfe), hochgestellter Kragen mit asymmetrischen Hälften, Revers,
  loser Gürtel mit versetzter Schnalle und zwei verschieden langen Enden, Sturmpatte, zwei
  schräge Taschenpatten, vier dunkle Falten und zwei Lichtkanten, geschwungener Saum mit Schlitz.
- **Der Reiter „Deine Welten" ist abschaltbar und standardmäßig aus** (`D.einst.salonWelten`,
  in STANDARD_EINST): ohne ihn zeigt jede Stimme nur Rat, Zitate, Aufgaben, Werke und Über —
  wie vor 5.27. Mit ihm kommen die sechs Unterreiter dazu (Was mir auffiel, Deine Leute, Deine
  Werke, Fragen an dich, Jetzt gerade, Chronik). Die Einlesung selbst bleibt davon unberührt:
  die Runde und die Fragen an eine Stimme antworten weiter aus dem Material.
- **Neue Karte „Salon" in den Feinheiten** (`salonKarte()` in 56-salon.js, eingehängt in
  49-feinheiten.js hinter „Orte"): „Deine Welten" zeigen, Salonklang, und der Zustand der Einlesung —
  versiegelt mit „Umschlag öffnen" oder offen mit „Wegräumen" (`einlesungVergessen`). Der
  Umschlag wird beim Aufbau nachgeladen (`einlesungBereit`), damit die Zeile stimmt, auch wenn
  man den Salon noch nicht betreten hat.
- Wieder ein `.append(null)` gefunden und auf `anfuegen()` umgestellt (Einlesungszeile in der
  neuen Karte).

Tests 178/178.

**5.27.3:** Der Schalter sitzt am ganzen Reiter „Deine Welten" (`D.einst.salonWelten`, Standard aus); „Deine Werke" und der Chip „Meine Werke" sind wieder immer da.

## Das Sicherheitsnetz (5.28.0)

`src/32-sicherheit.js`. Vier Netze, eines unter dem anderen. Wer hier etwas
aendert, sollte alle vier im Kopf behalten — sie fangen sich gegenseitig auf.

**1 · Hauptspeicher mit Anlaeufen.** `sicherSpeichern(store, wert, key)` ersetzt
ueberall `dbPut(...).catch(() => {})`. Schlaegt das Schreiben fehl, wird es
dreimal versucht (250 ms, 750 ms Pause). Erst danach wird gemeldet — einmal, per
Toast, mit Ausweg, nicht bei jedem Anschlag (`_speicher.gemeldet`). Klappt es
spaeter wieder, heilt der Zustand von selbst. `speichere`, `speichereStill`,
`speichereEinst`, `speichereStats` laufen alle hierueber. **Neue Speicherwege
bitte ebenfalls hier durchleiten, nicht direkt `dbPut`.**

**2 · Rettungskopie.** `rettungSchreiben(docId, titel, text)` legt den gerade
getippten Text zusaetzlich in `localStorage` (`vani-rettung`, max. 400 000
Zeichen) — ein anderer Speicher, den der Browser anders behandelt als
IndexedDB. Der Schreibraum ruft das entprellt alle 3 s beim Tippen auf
(`_sr.rettung`), `sicherheitStarten()` zusaetzlich bei `pagehide` und wenn der
Tab in den Hintergrund geht. Beim Start prueft `rettungPruefen()`, ob dort etwas
liegt, das im Hauptspeicher fehlt; `rettungAnbieten()` zeigt dann das Fenster
"Da war noch etwas." mit drei Wegen (verwerfen, als neues Blatt sichern,
zurueckholen). Beim Zurueckholen wird der alte Stand vorher per
`standEinfrieren` als Version weggelegt — nichts wird ohne Weg zurueck
ueberschrieben.

**3 · Absturzfang.** `absturzfangEinrichten()` haengt sich an `error` und
`unhandledrejection`. Reihenfolge ist Absicht: erst `spueleAlles()` und die
Rettungskopie, dann das Protokoll (`vani-protokoll`, max. 40 Eintraege), dann
hoechstens einmal pro Minute ein ruhiger Toast. Die App laeuft weiter.

**4 · Wochensicherung.** `sicherungAutoPruefen()` legt 6 s nach dem Start still
ein vollstaendiges Paket (`baueSicherungsPaket({ mitMedien: false })`) unter
`kv/sicherung-auto` ab, wenn die letzte laenger als `SICHERUNG_ABSTAND`
(7 Tage) her ist.

**Sichtbar wird das an drei Stellen:** die `speicheranzeige()` im Kopf des
Schreibraums (Punkt + Wort, das nach 2,6 s verblasst), die Karte "Alles sicher"
ganz oben in den Feinheiten und das Fenster `zeigeSicherheit()` mit Zahlen,
Platz, Dauerspeicher-Knopf und dem Protokoll.

Tests: `test/sicherheit.mjs`. Der Sandkasten kann den Hauptspeicher gezielt
zicken lassen (Hilfsfunktion `speicherZicken` im Test: ersetzt die Map eines
Ladens in der Fake-IndexedDB) — so wird ein echter Ausfall geprueft, nicht nur
der schoene Fall.

**5.28.1 - was die Fehlersuche danach zutage brachte.** Sechs Stellen, alle aus
derselben Familie: es wurde etwas weggeraeumt, bevor der Ersatz sicher stand.

- `loesche()` in `src/30-core.js` hat **zuerst geloescht und danach den
  Papierkorb gefuellt**. Ging der Papierkorb-Schreibvorgang schief, war der Text
  aus Speicher *und* Datenbank weg und lag nirgends. Jetzt wird der Papierkorb
  ueber `sicherSpeichern` gefuellt und erst bei Erfolg geloescht; scheitert es,
  werden die Loeschmarker mit `markiereAenderung(d, false)` zurueckgenommen und
  nichts passiert.
- `holeZurueck()` hat den Papierkorb-Eintrag auch dann entfernt, wenn ein
  Dokument gar nicht zurueckgeschrieben werden konnte. Jetzt bleibt er liegen,
  bis wirklich alles wieder da ist.
- Die Rettungskopie kannte nur `doc.text`. Bei **formatierten** Texten steht der
  Inhalt aber in `doc.rich` - Zurueckholen haette im Heft nichts bewirkt. Neu:
  `rettungSchreiben(id, titel, text, html)` legt das HTML mit dazu (Kappung bei
  600 000 Zeichen, bei Platzmangel faellt es weg statt alles zu verlieren), und
  `rettungEinsetzen(doc, rettung)` entscheidet, wohin es gehoert.
- Das Einspielen einer Sicherung (`src/49-feinheiten.js`) hat Dokumente in den
  Bestand gelegt, deren Speichern fehlschlug - sie waren nach dem Neustart weg.
  Jetzt zaehlen nur die, die wirklich liegen.
- `toast()` und `toastMitAktion()` sind ueber ein fehlendes `#toasts`
  gestolpert. Genau in einem Absturz gibt es die Buehne unter Umstaenden nicht -
  dann warf der Hinweis einen zweiten Fehler auf den ersten.
- `speicherAnzeige()` hat sich bei jedem Oeffnen des Schreibraums neu an
  `speicherHorchen` gehaengt und nie abgemeldet. Jetzt loest sie sich, sobald
  sie aus dem Bild ist.

Tests 191/191, `test/sicherheit.mjs` deckt die Papierkorb-Reihenfolge, den
Rueckweg und den formatierten Fall mit ab.

**5.28.2:** Zwei letzte Speicherwege nachgezogen. Der Umzugshelfer
(`src/49b-ankommen.js`) legte Dokumente in den Bestand, deren `dbPut`
fehlschlug - sie standen da und waren nach dem Neustart weg; jetzt zaehlen sie
als uebersprungen. Und die Synchronisation (`src/31-sync.js`) schreibt Texte,
Einstellungen und Zaehler ueber `sicherSpeichern`, statt beim ersten Fehler den
ganzen Abgleich abzubrechen.

## Der Kalender (5.29.0)

`src/61-kalender.js` (Rechenwerk, kein DOM) und `src/61b-kalender-ansicht.js`
(alles Sichtbare). Auf dem Schreibtisch liegt ein aufgeschlagenes Buch; ein
Tippen klappt es auf.

**Er rechnet wirklich.** 2000 bis 2050, echte Monatslaengen, echte Schaltjahre
(`kalSchaltjahr`, auch 2100), Wochentage ueber UTC (nie ueber die lokale Zeit -
sonst verschiebt die Sommerzeit ganze Tage), Kalenderwochen nach ISO 8601
(`kalWoche`, geprueft an 2021-01-01 = KW 53). `test/kalender.mjs` prueft die
Wochentage quer ueber fuenfzig Jahre gegen die eingebaute Datumsrechnung.

**Das Herzstueck ist das Alter.** Wer ein Geburtsdatum hat, wird aelter:
`kalAlter(geburt, stichtag)` gibt Jahre, Monate und Tage. Der Monatsuebertrag
laeuft ueber die richtige Monatslaenge - vom 31. Januar aus ist ein Monat
spaeter der 28./29. Februar, nicht der 3. Maerz. Im Eintragfenster steht
waehrend des Tippens, wie alt jemand an dem Tag ist.

**`kalWidersprueche()`** meldet, was nicht sein kann: jemand tritt vor der
eigenen Geburt auf, nach dem eigenen Tod, hat zwei Geburtsdaten, stirbt vor der
Geburt. Das ist der eigentliche Nutzen eines Kalenders fuer eine Geschichte.

**Frei, nicht verknuepft.** Ein Termin haelt `leute: [{ id, name }]` - `name`
ist freier Text, `id` bleibt leer, solange nichts verknuepft wurde. Wer einen
Namen tippt, der zufaellig eine Figur ist, bekommt die Verknuepfung geschenkt;
noetig ist sie nie. **Das ist Absicht und darf nicht "verbessert" werden:** der
Kalender gehoert dem Kopf, nicht der Textsammlung.

**Ungenaue Daten sind erlaubt.** `'2026'` heisst irgendwann in dem Jahr,
`'2026-08'` irgendwann in dem Monat, `'2026-08-23'` an dem Tag. `kalTeile().genau`
sagt, was gemeint ist; das Alter wird dann als "etwa" ausgegeben.

**Ein Termin ist ein Dokument** (`typ: 'termin'`) und wandert dadurch von selbst
in Sicherung, Papierkorb und Synchronisation. Selbstgezeichnete Zeichen sind
Dokumente vom Typ `'kalicon'` mit `striche: [[[x, y], ...]]` in 0..1.

**Geschwindigkeit:** `kalTeile` und `kalZeit` merken sich ihre Ergebnisse
(Map, bei 6000 Eintraegen geleert), und Geburts-/Todesdaten liegen in einer
WeakMap an der uebergebenen Liste. Ohne das kostete die Jahresansicht bei 400
Terminen 104 ms, mit 20 ms. Wer hier etwas aendert, sollte das nachmessen.

## Die Scrollleiste (5.29.0)

`src/33-scrollleiste.js`. `scrollleiste(bereich, { ziel, marken, fahne })` haengt
rechts einen Griff an einen scrollenden Bereich. Angehaengt ist sie am
Hauptbereich (`#raum`, Ziel `#app`) und im Schreibraum (`.sr-mitte`, Ziel
`.schreibraum`). Sie meldet sich selbst ab, sobald ihr Bereich aus dem Bild ist
- ein zweiter Aufruf am selben Bereich gibt die vorhandene zurueck.

## Zitate auf der Platte (5.29.0)

`src/54d-tischzitate.js`. Vier Weisen ueber `D.einst.schreibtisch.zitatModus`:
gefunden (aus den eigenen Texten, wie bisher), geritzt (selbst eingegeben,
bleibt stehen), beides, nichts. Ein geritztes Zitat ist ein Dokument
(`typ: 'tischzitat'`) mit Platz und Neigung.

Die Verteilung ist zufaellig, aber gemessen: `tischzitatHindernisse(szene)`
liest die Kaesten aller Dinge auf dem Tisch, `tischzitatPlatz` sucht daraus den
Platz mit dem groessten Abstand. Und weil Rechnung und Wirklichkeit
auseinandergehen koennen, prueft `tischzitatRuecken` am Ende **gemessen** nach
(`tischzitatStoert`) und probiert bis zu vierzehn Plaetze durch. Nur diese
Pruefung stimmt wirklich - die gerechnete war zweimal zu optimistisch.

## Der springende Cursor (5.30.0) — bitte nie wieder

Beim Schreiben in formatiertem Text sprang der Cursor mitten in ein Wort
weiter oben. Zwei Ursachen, beide im selben Muster: **beim Messen wurde
geschrieben.**

1. `caretKasten` (36-caret.js) und `zentriereZeileRich` (45-schreibraum.js)
   haben, wenn ein zusammengefallener Bereich kein Rechteck lieferte (Safari:
   am Zeilenende, in leeren Zeilen, an Elementgrenzen), einen unsichtbaren
   Messpunkt **in den Text gesetzt** und danach `normalize()` gerufen.
   `insertNode` spaltet den Textknoten am Cursor, `normalize()` fuegt ihn
   wieder zusammen — und die Auswahl haengt an (Knoten, Position). Danach
   zeigt sie woandershin. Auf iOS kommt dazu, dass die Autokorrektur eigene
   Bereiche im Text haelt, die durch jede DOM-Aenderung ungueltig werden.
   **Neu:** `caretRechteck(sel, feld)` in 36-caret.js misst nur noch. Der
   Bereich wird auf einer KOPIE um ein Zeichen geweitet; eine Kopie beruehrt
   das Dokument nicht. Es gibt im ganzen Quelltext kein `normalize()` mehr.
2. `spiegelBeiAuswahl` hing an `selectionchange` und rief fuer **jeden**
   formatierten Text `zentriereZeile()` — also auch mitten in der Tippgeste,
   mit der man den Cursor setzt. Ein Scroll waehrend einer noch nicht
   abgeschlossenen Tippgeste verschiebt auf iOS den Cursor. **Neu:** beim
   Setzen des Cursors wird nicht mehr gescrollt; nur die Schreibmaschine
   (`D.einst.typewriter`) zieht die Zeile nach, und beim `input` bleibt es
   wie bisher.

**Regel daraus:** In einem contenteditable niemals messen, indem man etwas
einsetzt. Und niemals auf `selectionchange` scrollen, ausser der Nutzer hat
genau das bestellt.

## Kalender: Aussehen und Bedienung (5.30.0)

Vier gemeldete Fehler, alle behoben:

- **Der Tipp-Zustand blieb auf dem iPad kleben** und sah aus wie eine
  Auswahl — deshalb schien immer „Geburt" gewaehlt. Alle Zeigerzustaende des
  Kalenders stehen jetzt in `@media (hover: hover) and (pointer: fine)`, und
  der gewaehlte Zustand (`.kal-artknopf.an`) ist deutlich statt zart.
  **Dasselbe gilt fuer jedes neue Bedienteil: hover nur hinter der Abfrage.**
- **Die Zahlen bei „Wann"** sassen schlecht. Jahr/Monat/Tag sind jetzt ein
  zusammenhaengendes Feld mit eigenen Pfeilen, Serifenziffern und
  `tabular-nums`; die Breiten sind fest (`5.4em / 1fr / 7.4em`).
- **„Es dauert laenger — bis"** war unverstaendlich: heisst jetzt „Zieht sich
  ueber mehrere Tage", und das Datumsfeld erscheint erst, wenn es angehakt ist.
- **„Dazu" neben dem Namensfeld** stiess mit dem Feldnamen „Dazu" zusammen.
  Der Knopf heisst „+ Name", das Notizfeld heisst „Notiz".

Dazu die Ansicht selbst: kein Kachelraster mehr, sondern ein Kassenbuch —
Papierfaser, Falz in der Mitte, Haarlinien statt Kaesten, Wochenenden zart
getoent, und der gewaehlte Tag mit Tinte umkringelt (`.kal-zelle.gewaehlt::after`,
eine unrunde `border-radius`, damit es von Hand aussieht).

**Neu dazu:** Suche ueber alle Felder, Filter nach Art (Tipp auf das Zeichen)
und nach Person, die Ansicht **Chronik** (alles der Reihe nach, nach Jahren),
ein **Personenblatt** (Lebensdaten, Alter heute, alle Tage mit Alter), „Wer an
diesem Tag lebte", Abstand in Tagen zu heute, **Abschreiben** eines Tages,
sechs zusaetzliche Zeichen ohne Art (Anker, Feder, Welle, Fenster, Faden,
Glocke) und Tastatur: Pfeile = Tag/Woche, Bild auf/ab = vier Wochen, `n` = neuer
Tag.

## 5.30.1 — zwei Nachtraege

**Der Kalender waehlte immer „Geburt".** Die Ursache war die Markierung: das
Feld wurde mit `el('label', ...)` gebaut, und darin lag das ganze Gitter aus
sechzehn Knoepfen. iOS-Safari leitet einen Tipp innerhalb eines Labels
zusaetzlich an dessen erstes Bedienelement weiter — also an „Geburt". Am
Schreibtisch mit der Maus faellt das nicht auf, auf dem iPad immer.
`feld()` in 61b baut jetzt ein `<div>`, sobald der Inhalt einen Knopf
enthaelt. **Regel: ein `<label>` gehoert um genau ein Eingabefeld, nie um
Knoepfe.**

**Der springende Cursor, zweiter Anlauf.** Nach 5.30.0 sprang er weiter. Was
in dieser Runde gepruef und ausgeschlossen wurde — mit einem MutationObserver
am lebenden Editor gemessen, nicht vermutet:

- Beim Tippen aendert VANI den Text nicht (nur die drei getippten Zeichen als
  `characterData`).
- Die Auswahl wird nirgends geschrieben ausser in `kurzschriftLive`, und das
  laeuft nur bei `_ * ~`.
- `ersetzeKlug` und `aktualisiereSpiegel` steigen fuer formatierten Text
  sofort aus.
- `.sr-kopf.versunken` aendert nur die Deckkraft, kein Umbruch.
- `.sr-text.rich-editor` hat bereits `overflow: visible`, ist also kein
  eigener Scrollbereich.

Geaendert wurde daraufhin:

- **Nachgefuehrt wird entprellt (130 ms), nicht bei jedem Anschlag**
  (`zentriereSpaeter`). Auf dem iPad laeuft nach jedem Anschlag noch die
  Autokorrektur; ein Scroll mittendrin verschiebt den Cursor.
- **Waehrend einer Eingabehilfe wird gar nicht nachgefuehrt**
  (`compositionstart`/`compositionend`, `_sr.komponiert`) — auch
  `srFensterZurueck` haelt sich dann zurueck.
- **Hart scrollen statt sanft**, mit Totzone von 10 px: eine laufende
  Rollbewegung waehrend des Schreibens ist selbst eine Fehlerquelle.
- **`-webkit-overflow-scrolling: touch` ist ueberall raus** (7 Stellen). Das
  legt in iOS-Safari eine eigene Scroll-Ebene an; ein contenteditable darin
  ist eine bekannte Quelle fuer verrutschende Cursor. Seit iOS 13 ist
  Schwungscrollen ohnehin die Vorgabe, die Eigenschaft also wirkungslos.

**Was noch offen ist:** In Chromium liess sich der Sprung nie nachstellen —
weder am Textende, noch bei scrollendem Bereich, noch ueber fuenf Anschlaege.
Bleibt es bestehen, ist der naechste Verdaechtige die **iOS-Autokorrektur
selbst**: sie setzt den Cursor um, wenn sie ein Wort ersetzen will, und der
gemeldete Screenshot zeigt eine Rechtschreib-Unterkringelung. Zum Pruefen:
im Schreibraum unter dem Zahnrad **„Autokorrektur — Aus"**
(`D.einst.autokorrektur`). Springt es dann nicht mehr, liegt es dort.

## 5.31.0 — Tisch, Diktat, elfte Stimme

**Die Blaetter auf dem Tisch sind waehlbar.** `src/54e-tischblaetter.js`.
`D.einst.schreibtisch.blaetterModus` ist `'vani'` (die drei zuletzt
beschriebenen Texte, wie bisher) oder `'selbst'`; im zweiten Fall stehen bis zu
drei Kennungen in `blaetter`. **Gespeichert werden Kennungen, keine
Abschriften** — deshalb ist die Liste immer aktuell: `tischblaetter(e)` sieht
bei jedem Aufbau frisch nach, ob es das Dokument noch gibt. Geloeschtes faellt
vom Tisch, die Wahl bleibt aber stehen (es kann aus dem Papierkorb
zurueckkommen). `tischblattWaehlbar()` liest live aus `D.docs`.

**Zitate einritzen hat endlich einen Ort.** `tischzitatEinstellung()` steht in
"Schreibtisch einrichten" direkt unter den Blaettern: die vier Weisen, die
Liste der eigenen Saetze mit Wegwerfen, und ein Feld zum Hineinschreiben. Das
winzige Messer am rechten Rand der Platte bleibt, war aber allein nicht zu
finden.

Drei Fehler kamen dabei heraus, alle aus derselben Ecke:

1. **Der Kasten nahm die Wahl beim Schliessen zurueck.**
   `schreibtischEinrichten` setzt beim Zugehen `D.einst.schreibtisch = alt`,
   solange nicht "So bleibt es" gedrueckt wurde. Die beiden neuen Abschnitte
   legen aber sofort fest — sie schreiben ihr Ergebnis deshalb auch nach `alt`.
2. **Ein neuer geritzter Satz baute den Tisch nicht neu.** Die Signatur
   (`schreibtischSignatur`) kannte die Saetze nicht; jetzt schon.
3. **Die Klinge lief nie, wenn das Fenster im Hintergrund lag.** Der
   Nachbereitungslauf in `tischzitateBauen` hing an `requestAnimationFrame` —
   und der steht bei verstecktem Fenster still. Dann wurde weder gerueckt noch
   geritzt, und weil `.tz-z` mit `opacity: 0` startet, waere der Satz
   **unsichtbar** geblieben. Jetzt: `setTimeout` statt Bildfolge, und
   `tischzitatEinritzen` zeigt bei `document.hidden` oder
   `prefers-reduced-motion` sofort alles an. Dazu eine Notbremse, die nach der
   erwarteten Laufzeit alles sichtbar macht. **Merksatz: Messen und Aufraeumen
   nie an requestAnimationFrame haengen.**

**Das Diktat.** iOS beachtet `continuous` nicht und liefert mit
`continuous = true` bei jedem Ergebnis den ganzen bisherigen Text noch einmal —
dann stand alles doppelt im Blatt. Neu: `diktatIstApfel()` erkennt das Geraet,
dort laufen kurze Sitzungen, die VANI selbst wieder anwirft; verbrauchte
Ergebnisse werden je Sitzung mitgezaehlt (keine Dopplung); `onend` zaehlt
Neustarts und gibt nach sechs erfolglosen in Folge ehrlich auf; `diktatStopp`
haengt erst die Rueckrufe ab, sonst wirft `onend` das Diktat wieder an. Der
Knopf bleibt jetzt auch dann sichtbar, wenn der Browser keine Spracherkennung
kennt, und erklaert dann, dass das Mikrofon der Bildschirmtastatur es kann.

**John Green** ist die elfte Stimme im Salon — vollstaendig: Eintrag in
`56a` (Zitate zweisprachig, 18 Saetze, Kern zu allen 19 Themen, deutsche
Fassung parallel, Werke, Aufgaben), Gespraechsstimme in `56f` (englisch und
deutsch), langer Text, Kern und Aufgaben in `56g`, Lesungssatz in `56h`.
Das Foto stammt von Gage Skidmore (CC BY-SA 3.0) und ist wie alle anderen in
`autoren/quellen.json` belegt.

## Das Album (5.32.0)

Ein eigener Raum (`album`). Darin liegt ein dickes Buch; ein Tippen, und es
klappt auf. **Eine Doppelseite je Figur.** Drei Module: `62-album.js` ist das
Rechenwerk ohne DOM, `62b` das Buch, `62c` das Blatt zum Eintragen.

**Das Gesetz des Albums: nichts muss.** Jedes Feld darf leer bleiben. Was leer
ist, steht nicht auf der Seite — und man sieht ihm auch nicht an, dass es
fehlt. `albumStuecke(f)` liefert nur Gefuelltes, in der Reihenfolge von
`ALBUM_FELDER`. **Wer ein Feld ergaenzt, ergaenzt es dort — die Reihenfolge auf
der Seite folgt immer dieser Liste, nie der Eingabereihenfolge.**

**Feste Formen.** Jede Kategorie hat eine `form` und sieht damit auf jeder
Seite gleich aus: `etikett` (Schildchen), `zeile` (mit der Hand geschrieben),
`karte`, `liste`, `wolke` (Woerter), `spruch` (Serifen, gross), `band`,
`notizfeld`. Ohne das waere das Buch nach zwanzig Figuren unlesbar.

**Links und rechts liegen fest** (`ALB_LINKS` / `ALB_RECHTS`): links wer sie ist
und wie sie aussieht, rechts Wesen, Leben, Stimme, Welt, Rand. Nicht aendern —
das Wiederfinden haengt daran.

**Gelebt, nicht gewuerfelt.** Jede Schraege kommt aus `albumDreh(figurId,
feldId)`, also aus einem Hash. Dieselbe Figur sieht bei jedem Aufschlagen
**genau gleich** aus. Mit `Math.random()` waere es ein zappelndes Buch.

**Blaettern.** `albumBlaettern` baut ein Blatt mit Vorder- und Rueckseite und
dreht es um den Falz (`rotateY`); waehrend es oben liegt, wird darunter schon
die neue Seite gebaut. Aufgeraeumt wird per `setTimeout`, **nicht** per
`requestAnimationFrame` — der steht bei verstecktem Fenster still, und dann
laege das Blatt fuer immer quer im Buch. Unter 900 px liegt nur eine Seite
offen; dort wird ohne Dreh gewechselt.

**Alphabetisch, immer.** `albumVergleich` sortiert ueber `localeCompare` mit
`sensitivity: 'base'` (Aerger steht bei A), Namenlose zuletzt. Wer zuerst ein
C anlegt und danach ein A, findet das A trotzdem vorn.

**Der Kalender haengt mit dran.** Geburts- und Todesdatum aus dem Album legen
einen Termin an, der ueber `ausAlbum: 'album:<figurId>:<art>'` mit der Figur
verbunden bleibt: Datum aendern aendert den Termin, Datum loeschen raeumt ihn
in den Papierkorb. **Nie einen zweiten Termin anlegen — immer ueber diese
Marke suchen.**

**Verweise.** Bei Familie, „Steht nahe", „Bewundert", „Verachtet" gilt
„Rolle — Name" (`albumVerweisRolle` / `albumVerweisName`). Steht der Name im
Album, wird verlinkt. `albumBeziehungen()` gibt den ganzen Graphen zurueck —
Grundlage fuer einen Stammbaum spaeter.

**Der Wortschatz**: 400 Woerter in 16 Gruppen, alle eindeutig (ein Test wacht
darueber). Eigene Woerter liegen in `D.einst.albumWorte` und gelten fuer alle
Figuren.

Beschaedigte Daten duerfen die Seite nicht zerlegen: `albumStuecke` und
`albumZettel` pruefen jeden Eintrag einzeln, statt blind zu iterieren.

## Album, zweite Ausbaustufe (5.33.0)

**Aussehen.** Halbfranzband: Leder auf Ruecken und Ecken, drei erhabene
Buende, Goldpraegung, Messingecken, Schliesse, Lesebaendchen. Innen Buetten
mit Kett- und Rippenlinien, ein doppelter Rahmen um den Satzspiegel, Fleurons
in den vier Ecken, Laufkopf oben, Seitenzahl unten.

**Beide Seiten sind immer gleich gross** (`min-height: 58vh`, gleiche Breite).
Eine halb leere Seite in einem kostbaren Buch ist keine Luecke, sondern Raum —
dafuer traegt jede Seite ihren Schmuck, auch die leere.

**Der Seitenfuss braucht ein eigenes, deckendes Band.** Die Seite scrollt; ein
absolut gesetzter Fuss bleibt am sichtbaren Rand stehen, und der Inhalt liefe
sonst darunter durch (genau das passierte: die Seitenzahl stand mitten im
Zitat). Nicht wieder entfernen.

**Das Bildnis ist standardmaessig AUS** (`D.einst.albumBildnis`, Schalter in
der Feinheiten-Karte „Album"). Kevins Begruendung, die zaehlt: ein Gesicht
festzulegen nimmt einem etwas weg — solange keins dasteht, darf die Figur
aussehen, wie sie im Kopf gerade aussieht. **Nicht ohne Anlass umstellen.**
Ist es an, zeigt `albumBildplatte` ein Foto (`figur.bild`, Medienablage), eine
Zeichnung (`figur.striche`, 0..1) oder ein Monogramm.

**Statt eines Bildnisses fuellt eine Initiale die Seite** (`.alb-initiale`):
gross, blass, hinter allem, ausserhalb des Flusses. Ein Buchstabe legt kein
Gesicht fest — genau deshalb steht er dort.

**Der Seitenfuss steht IM FLUSS**, nicht als aufgelegtes Band: `.alb-seite` ist
eine Flex-Spalte aus `.alb-seiteninhalt` (waechst) und `.alb-seitenfuss`. Ein
absolut gesetzter Fuss in einem scrollenden Bereich bleibt am sichtbaren Rand
stehen, und der Text laeuft darunter durch — die Seitenzahl stand mitten im
Zitat. Ein deckendes Band davor war die falsche Antwort und sah beim Scrollen
aus wie ein Fehler.

**Zitate:** ein Steg an der linken Seite, grosse haengende Anfuehrung, kein
Feldname unter jedem Satz. Zier quer ueber die Gruppe war falsch — sie sieht
beim Scrollen aus wie ein Riss im Papier.

**Zitate stehen fuer sich.** Unter jedem Satz noch einmal „Sagt" zu schreiben,
war Beiwerk; die Anfuehrungszeichen sagen es bereits. Nur wo der Feldname etwas
hinzufuegt (die erste Zeile), steht er einmal ueber der Gruppe. Statt
Beschriftungen: eine feine Zier ueber und unter der Gruppe.

**Neue Felder** aus der Recherche zu Story Bibles: offene Faeden (Versprechen
an den Leser, mit Haken zum Einloesen — `albumFadenErledigt` / `albumFadenSetzen`,
ein Haken vorn heisst eingeloest), der Bogen (Am Anfang / Am Ende), Status,
schuldet noch, traeumt von, Leitsatz.

**Was das Buch selbst weiss:** `albumZeitleiste(f)` holt die Kalendertermine
dieser Figur (links, mit dem Alter von damals); `albumErwaehnungen(f)` sucht
den Namen in den eigenen Texten. **Diese Suche kommt ohne regulaeren Ausdruck
aus** (`albumFundstelle` / `albumIstWortzeichen`): Namen koennen Punkte,
Klammern oder Apostrophe enthalten, die sonst alle entschaerft werden muessten.
Ein Buchstabe wird daran erkannt, dass er in Gross und Klein verschieden
aussieht. `albumWidersprueche(f)` meldet Alter gegen Geburtsdatum, „lebt" trotz
Todesdatum, Verweise auf sich selbst.

**Die Uebersicht** (`albumRegal`): alle Figuren als Karten mit Bildnis und
Fuellstand, dazu alle offenen Faeden des Albums und alle genannten Namen, die
noch nicht darin wohnen (`albumFehlendeFiguren`).

**Animationen:** Aufschlagen dreht den Deckel um den Ruecken; die Stuecke setzen
sich gestaffelt wie Tinte (`.setzt-sich`, `--n`); beim Blaettern wandert ein
Glanz ueber das Blatt. Alles haengt an `setTimeout`, nicht an
`requestAnimationFrame` — sonst laege das Blatt bei verstecktem Fenster fuer
immer quer im Buch.

## 5.48.0 — Zoom, der sich ziehen laesst; und das Piepsen

**Das Zoomen war stufig, weil eine Annahme falsch war.** Im Helfer
`zweiFingerZoom` (30-core.js) stand: „Ein SVG laesst sich ueber `width` und
`height` verlustfrei groesser machen — der Browser skaliert es selbst." Das
stimmt fuer das Ergebnis, nicht fuer den Weg dorthin: eine Aenderung an
`width`/`height` aendert die Layoutbox und zwingt den Browser, **den ganzen
SVG-Baum neu zu setzen und neu zu rastern** — bei jedem einzelnen Bild. Bei
einem Stadtplan oder einem Wandteppich sind das drei Bilder in der Sekunde.

Neu: waehrend der Bewegung wird **nur `transform`** gesetzt (`translate` +
`scale`, `transform-origin` auf den Punkt unter den Fingern, `will-change:
transform`). Das ist eine reine Sache der Grafikkarte — kein Umbruch, keine
Neurasterung. Erst wenn die Finger weg sind, wird einmal richtig gezeichnet;
danach wird die festgehaltene Stelle **gemessen** wieder unter die Finger
geholt, statt sie auszurechnen.

Dasselbe fuer **Strg + Rad** (Trackpad): frueher lief bei jedem einzelnen
Radereignis ein voller Neuaufbau. Jetzt wird verzerrt und erst 170 ms nach dem
letzten Ereignis gezeichnet.

**`zoomSanft(flaeche, holeBild, von, nach, fertig)`** ist neu dazu: ein
Zoomschritt, der sich bewegt statt zu springen — fuer die Plus-/Minus-Knoepfe
und die Tasten. Die Schritte sind ausserdem **multiplikativ** (×1,25) statt
additiv: von 30 % aus waren 0,2 ein Sprung, von 300 % aus ein Nichts.
Abgeschlossen wird ueber einen Zeitgeber, nicht ueber `transitionend` — der
bleibt aus, wenn das Fenster verdeckt ist, und die Karte stuende fuer immer
verzerrt da.

**Das Piepsen am Schreibtisch.** `schreibtischKlick('tick')` war ein
Rechteckton bei 1900 Hz — das ist kein Ticken, das ist ein Piepsen, und es
kam jede Sekunde. Schlimmer: es baute sich einen eigenen AudioContext und
haengte sich an `destination`, **am Hauptregler vorbei** — es war also auch
dann zu hoeren, wenn alles stumm sein sollte. Jetzt ist es ein echter
Anschlag (kurzes Rauschen durch ein schmales Band, darunter ein tiefer
Holzkoerper) und haengt wie jeder andere Klang an `holeAudio().master`.

## 5.49.0 — Das Bildnis blieb leer

`waehleBild()` liefert **`{ id, breite, hoehe }`**, nicht die Kennung allein.
Alle Stellen im Haus nehmen `bild.id` — nur `albumBildWaehlen` in
`62c-album-blatt.js` trug das **ganze Objekt** als `figur.bild` ein. Danach
suchte die Medienablage nach einem Objekt statt nach einer Kennung und fand
nie etwas: das Bildnis blieb leer, obwohl das Foto ordentlich gespeichert war.
Beim naechsten Laden machte `sauberesDokument` daraus `"[object Object]"` —
und damit war der Verweis endgueltig verloren.

Zwei Aenderungen:

1. Der Aufruf nimmt jetzt `.id` (und nur eine Zeichenkette).
2. `sauberesDokument` **heilt** solche Verweise beim Laden: ist in `bild`,
   `skizze`, `datei`, `parent` … ein Objekt mit `id` gelandet, wird die
   Kennung herausgeholt; steht dort bereits `"[object Object]"`, faellt der
   Verweis weg — dann steht wieder das Monogramm da statt einer leeren Platte.

**Merksatz:** `waehleBild` gibt ein Objekt zurueck. Wer es als Kennung
einsetzt, baut sich einen Fehler, der erst beim Anschauen auffaellt.

Beim Suchen kam heraus, dass sich der Fehler mit einem gestellten Waehler
NICHT zeigt — nur wenn der Ersatz sich verhaelt wie das Original (also ein
Objekt liefert). Das gehoert zu jeder Nachstellung dazu.

> **Luecke:** Die Abschnitte fuer 5.50 bis 5.61.2 fehlen hier. Was dort geschah,
> steht in der Commit-Geschichte (`git log`) und in `03-VERSIONSCHRONIK.md` der
> Uebergabemappe vom 22.11.2026.

## 5.62.0 — Rückmelde-Videos (22. November 2026, erste Runde mit Claude 5.5)

Von der iPad-Nutzerin kamen drei Rückmelde-Videos. Gesprochenes per Whisper (large-v3, GPU)
abgeschrieben, Szenen als Standbilder angesehen. Fuenf Fehler, alle behoben,
Tests in `test/video-korrekturen.mjs`.

**1 · Kabinett: Kneifen stotterte, der Baum sprang.** Die Flaechen
(`.tep-flaeche`, `.kt-flaeche`, `.sh-flaeche`) duerfen nativ rollen
(`touch-action: pan-x pan-y`). Wandert die Mitte zwischen zwei Fingern auch nur
etwas — bei jedem echten Kneifen —, faengt Safari an zu rollen und bricht die
Zeiger-Ereignisse mit `pointercancel` ab. `zweiFingerZoom` (30-core.js) schrieb
dann mitten in der Geste fest, webte neu, und Safari rollte allein weiter.
Jetzt fuehren auf Touch-Geraeten **Touch-Ereignisse** das Kneifen
(`touchmove` mit `passive: false` + `preventDefault`, solange zwei Finger
liegen; ein Finger rollt weiter nativ), Zeiger-Ereignisse vom Typ `touch`
werden dort ignoriert, `gesturestart/-change` (Safaris Seitenzoom) ebenso.
Am Rechner bleibt alles wie es war. **Nicht auf dem iPad geprueft** — im
Browser mit gestellten Touch-Ereignissen: Geste wird uebernommen, Zoom 1,6
festgeschrieben, ein Finger bleibt beim Browser.

**2 · Suche.** Gesucht wurde ein Figurenname („Zander“): im Umfeld war „und“ markiert, und die
Liste war voller „ähnlicher“ Treffer. Drei Ursachen:
- Die Fundstelle wurde in der normalisierten Fassung gezaehlt (ß → ss) und im
  Originaltext markiert: jedes ß davor schob die Marke ein Zeichen weiter.
  Jetzt `suchFundstellen()` mit der Karte aus 48c (`suchKarte`).
- „Zander“ ist dank Nachsicht (`fastGleich`, ein Zeichen Abweichung) „ähnlich“
  zu „ ander“ in jedem „anderen“. Diese Treffer standen gleichrangig neben den
  echten, sortiert nach Datum, sechs Plaetze je Gruppe. Jetzt
  `suchErgebnisse()` (rein, testbar): erst alle genauen Funde, die Nachsicht
  nur, wenn es insgesamt weniger als drei gibt; Titel vor Text, mehr
  Fundstellen vor weniger; „Alle N zeigen …“ statt stillem Abschneiden;
  Zaehler je Gruppe und „(3-mal)“ am Eintrag.
- Album, Wandteppiche, Stadtplaene, Sternhimmel und Kalender wurden gar nicht
  durchsucht. Neu in `SUCH_GRUPPEN`, Inhalt ueber `suchTextFuer()`, Oeffnen in
  `oeffneDoc()`. Chips dafuer erscheinen nur, wenn es dort etwas gibt.
- Tempo: normalisierte Fassung je Dokument gemerkt (`suchNorm`, bis zur
  naechsten Aenderung), `suchKarte` mit ASCII-Schnellweg.
- Spotlight (48b): Vorschau zeigt jetzt den Ausschnitt UM die Fundstelle (vorher
  immer die ersten 1400 Zeichen), Marke ueber `suchStelle`.

**3 · Ein eigenes Klangbild blieb still.**
Im Browser spielt ein so gemerktes Klangbild einwandfrei. Wahrscheinlichste
Ursache: Es wurde gemerkt, als auf dem iPad der Nutzerin die Aufnahmen noch nicht
dekodiert werden konnten (vor 5.59) — gescheiterte Klaenge fallen aus
`D.einst.ambience`, gemerkt wurde eine leere Mischung. Jetzt:
`klangbildHatKlang()`; „Klangbild merken“ und „Mit dem Jetzigen
überschreiben“ verweigern, wenn nichts laeuft; ein leeres Klangbild ist
gestrichelt (`.ohneklang`) und sagt beim Antippen, was zu tun ist;
`klangbildAnwenden` laedt notfalls erst den Fundus (`ambienceKatalogSicher`),
meldet Fehler per Toast und setzt keine gemerkte Lautstaerke 0.
**Abhilfe:** Klaenge einstellen, das Klangbild lange druecken → „Mit dem
Jetzigen überschreiben“.

**4 · Album: Text rutschte beim Tippen weg.** Mit offener Tastatur fuellten Kopf,
Farben, Fuellstand, Reiter, „Noch offen“ und vier Fussknoepfe den Platz ueber
der Tastatur, das Feld lag unsichtbar dazwischen. Jetzt unter
`.tastatur-offen` (setzt `tastaturZaehmen` in 30-core.js) nur Name, Reiter,
Felder und „Fertig“; das Blatt richtet sich nach `--vvh` bzw. `--sichthoehe`.
Nur auf dem iPad wirklich pruefbar.

**5 · Weisser Nebel oben.** Unter der Statusleiste lag ein heller Schleier ueber
der dunklen Kulisse („Orte“). iPadOS 26 toent den Rand unter der Statusleiste
in der Farbe der Seite — `theme-color` und der helle Seitengrund. Jetzt
`orteStatusFarbe()` (57-orte.js): solange eine Kulisse oben steht (Intersection
Observer auf die obersten 5 %), bekommen `theme-color` und ein festes Band
`#statusband` (so hoch wie `env(safe-area-inset-top)`, am Rechner 0) die
Wandfarbe der Kulisse; rollt sie weg, der Papierton. **Nicht auf dem iPad
geprueft**; falls der Nebel bleibt, ist es der Systemeffekt selbst.

**Tempo im Schreibraum.** Bei einem langen Text (50 000 Woerter) kostete jeder
Anschlag ~11 ms VANI-Arbeit plus ~10 ms Schreibmaschinen-Nachfuehrung (am
Rechner). `zentriereZeile` mass bei jedem Zeichen den ganzen Text bis zum
Cursor; jetzt wird die Hoehe der fertigen Absaetze gemerkt und nur der
aktuelle gemessen (9,6 → 0,45 ms). Der Wortzaehler im Kopf zaehlt erst nach
250 ms Ruhe. Uebrig bleiben ~12 ms, die der Browser selbst fuer das Setzen
des riesigen Textfelds braucht.

**Bugjagd (Album, Wandteppich, Kalender, Hefte).**
- **Kritisch: Geloeschtes kam zurueck.** „Aus dem Album nehmen“ und
  „Abhängen“ (Teppich) riefen nach `loesche()` beim Schliessen noch einmal
  `sichern.sofort()` — `entprellt.sofort` laeuft immer, auch ohne Anstehendes.
  Das schrieb das Dokument zurueck in die Datenbank und meldete es dem Sync
  als „nicht geloescht“. Neu in 30-core.js: `_weggeraeumt` +
  `istWeggeraeumt(d)` (in dieser Sitzung geloescht UND nicht mehr in
  `D.docs`). `markiereAenderung` (ausser beim Loeschen selbst),
  `sicherSpeichern('docs', …)`, das Album-Blatt und die Teppich-Schreiber
  lassen solche Dokumente in Ruhe. Zurueckholen/Rueckgaengig legen vorher
  wieder in `D.docs` und duerfen danach normal speichern.
- Der Kalenderabgleich des Albums legte bei jedem Speichern einen frischen
  Termin ueber den vorhandenen — Notiz, Ort, Zeichen waren weg. Jetzt nur
  Datum/Art/Titel/Leute, und nur bei Aenderung. Herausgenommene Figuren
  nehmen ihre `ausAlbum`-Termine mit in den Papierkorb.
- Kalender, Ansicht „Leben“: Tod vor Geburt → `kalLebensalter` = null →
  Absturz der ganzen Ansicht. Abgefangen; „alt alt“ ebenfalls.
- Album: × schloss nach Faden-Abhaken / Geschichten-Wahl nicht mehr (leere
  Schliess-Funktion). „Anna-Lena“ wurde als Rolle „Anna“ + Name „Lena“
  zerlegt — ein einfacher Bindestrich trennt nur noch mit Leerzeichen.
- Hefte/Kritzeln: das alte Grundbild wurde geloescht, bevor neues Bild und
  Seite sicher lagen. Jetzt danach — und bei Fehlschlag bleibt es.
- Suchfelder in Kalender/Album/Teppich: `entprellt(…, true)` in bei jedem
  Neuzeichnen neu gebauten Leisten wuchs im Spueler-Verzeichnis endlos →
  `() => suchfeld.isConnected`.
- Suche liess sich doppelt oeffnen; im Album-Umfeld stand der Text klein
  geschrieben doppelt. Grammatik: „ein Eintrag“, „in einem deiner Texte“,
  „wurde ein Jahr alt“, „heißen“.

**Offen aus der Bugjagd (nicht angefasst):** unscharfe Daten („April 1783“)
erzeugen falsche Widersprueche im Kalender (`61-kalender.js` ~440–455);
Faeden mit unbekannter Fadenart werden beim Speichern verworfen
(`63-stammbaum.js` ~328); Vorschlagsliste in Verweisfeldern fehlt nach dem
ersten „+“ (`62c` ~260); „x “ am Anfang eines offenen Fadens gilt als
erledigt (`62-album.js` ~379); Geburtsdatum 1970-01-01 in `62d` ~42;
Register bei Akzent-Initialen (`62-album.js` ~349); `schwaeche` in
`ALBUM_AEHNLICH_FELDER` gibt es nicht; Randzellen im Kalender → „vor NaN
Tagen“ (`61b` ~476); Eichhoernchen im Teppich laeuft nie (`63b` ~1824).

Tests 445/445.

## 5.63.0 — Die offenen Funde und Gestaltung v2 (23. November 2026)

**Offene Funde aus 5.62 erledigt:** unscharfe Kalenderdaten sind Spannen
(`kalSpanne`, `kalAmText`: „im April 1783“, kein falscher Widerspruch mehr);
„X markiert die Stelle“ ist ein offener Faden (nur ✓/✔ zaehlen als Haken);
Register: Akzente fallen weg (Éowyn unter E); Geburtsdatum 1970-01-01 zaehlt;
`schwaeche` → `angst` in der Aehnlichkeit (Texte: „Ängste“);
Vorschlagsliste haengt an jedem neuen Verweisfeld (eigene ID je Feld);
Kalender-Randzellen tun nichts statt „vor NaN Tagen“; das Eichhoernchen im
Teppich laeuft auf der Oberkante eines Astes.
**Bewusst NICHT geaendert:** Faeden mit unbekannter Fadenart fallen beim
Speichern weiter weg — `test/stammbaum.mjs` legt das ausdruecklich fest
(„was nicht sein kann, kommt nicht herein“). Wenn das anders sein soll, ist
es eine Entscheidung, keine Reparatur.

**Gestaltung v2.** Eine eigene Schicht am Ende von `src/10-style.css`
(Block „GESTALTUNG v2“), jede Regel hinter `html[data-v2="an"]`.
Schalter: Feinheiten → Stimmung → „Gestaltung v2“ (`D.einst.v2`, Standard an)
und „Bewegung in den Verzierungen“ (`D.einst.v2Bewegung`, Standard an;
ruht ausserdem bei „Bewegung reduzieren“). `setzeGestaltung()` in 30-core.js
setzt beide Attribute, aufgerufen aus `setzeThema`.
- Papierlicht im Hintergrund; Leiste als Buchruecken mit Goldkante, das „V“
  als Siegel (am Handy ausgeblendet wie bisher).
- Karten: doppelter Rahmen (Linie, Papierband, Goldring per Box-Shadow — keine
  Pseudo-Elemente, keine Positionierung), Eckranken als SVG-Hintergrund.
  Ueber `:where()` mit niedriger Spezifitaet: Sonderkarten (rote „hakt“-Karte,
  Holzkarten der Orte) behalten ihre eigenen Farben.
- Abschnittskoepfe in Kapitaelchen mit Raute und auslaufender Goldlinie;
  Raumkoepfe mit kursivem Untertitel und kleiner Ranke; leere Raeume mit Fleuron.
- Zuhause: gezeichnete **Tagesvignette** neben dem Gruss (`grussVignette`,
  41-zuhause.js: Morgendunst, Mittagssonne mit drehenden Strahlen, Abendrot mit
  Voegeln, Mondnacht mit funkelnden Sternen) und eine Ranke unter dem Gruss,
  die sich einzeichnet. Karten tauchen gestaffelt auf.
- Knoepfe mit Licht und Tiefe; graue Rollbalken (Funken-Chips u. a.) weg.
- Alle Kulissen („Orte“): Stuck oben, schraeger Lichtstrahl mit Staub darin,
  Vignette — nachts Mondlicht, abends Abendrot (`zeit-…` an der Kulisse).
- Diele (Zuhause-Kulisse): zweite Malschicht `orteV2DieleUnten/Oben`
  (57-orte.js): Damasttapete, Vertaefelung mit Stuhlleiste, Lichtfleck,
  Kontaktschatten, ein Glanz, der ueber den Spiegel wandert. Alles mit
  `pointer-events="none"`.
- Geprueft im Browser bei 1024×768, 768×1024 und 375 px, hell und „Tinte“.
  **Nicht auf dem iPad.** Tests: `test/video-korrekturen.mjs` (v2-Vertrag:
  keine Regel ohne Schalter, keine Animation ohne Bewegungsschalter).

Tests 451/451.

## 5.64.0 — Gestaltung v2 in allen Räumen (23. November 2026)

Alles an die beiden Schalter aus 5.63 gebunden (`html[data-v2]`,
`html[data-v2bewegung]`), Standard an.

- **Schreibtisch, nasse Scheibe** (54b, `maleNasseScheibe`): bei Regen und
  Gewitter haften Perlen am Glas; grosse Tropfen haengen, laufen dann fast
  gerade mit kleinen Rucken ab (um eine feste Mitte `l.mitte` — aufaddierte
  Seitenbewegung machte Kometenschweife) und ziehen eine nasse Spur, schlucken
  Perlen auf ihrem Weg. Tropfen: dunkler oberer Rand, Glanzpunkt, Lichtsichel
  unten, das Bild dahinter kopfueber (wie die alten Glastropfen). Glas unten
  beschlagen, Spritzer auf dem Brett. **Gewitter:** verzweigter Blitzstrahl
  (`maleBlitzStrahl`), das Licht erhellt den ganzen Raum. **Winter:**
  Eisblumen aus den Ecken, Schnee in den unteren Scheibenecken
  (`maleEisUndSchnee`). Ohne v2 die alten 18 Glastropfen.
- **Alle Kulissen** bekommen eine deckungsgleiche Zierschicht (57-orte,
  `orteV2Zier(r)`; zweites SVG 800 × 150 „slice“, `pointer-events="none"`,
  Klasse `.ort-v2-zier`): Zettel, der ueber den Zettelkasten segelt;
  zweiter Papierflieger, Funkeln im Briefbeschwerer; Lichthof und Staub im
  Kegel der Bankerlampe; Schimmer entlang des roten Fadens und blitzende
  Nadeln; wandernde Blattschatten und Dampf am Kuechentisch; Metallglanz
  ueber dem Setzkasten; Schallwellen aus dem Grammophon (nur wenn etwas
  spielt), flackernder Kerzenschein; Staub im Lampenkegel der Telefonbank;
  Werkzeugglanz. Bausteine: `orteV2Funkeln`, `orteV2Hof`, `orteV2Staub`,
  `orteV2Glanzband`.
- **Salon:** Glas vor den Bildnissen (Spiegelung), Goldglanz laeuft zeitversetzt
  ueber die Rahmen (`--n`), Bilderleuchten atmen. **Album:** Goldglanz ueber
  dem Deckel, das Lesebaendchen schwingt, der Titel leuchtet. **Kabinett:**
  Goldschilder glaenzen nacheinander, Faecher mit Lichtkante.
- **Ueberall:** Dialogfenster (`.modal`, ueber `:where()`), Suche und Spotlight
  mit Goldrahmen und Eckranken; Gruppentitel der Suche mit Raute und
  Goldlinie; Fundstellen goldene Unterstreichung; Toasts mit Goldkante;
  Schieberegler als Rille mit Messingknauf (Groesse unveraendert).
- Geprueft im Browser bei 1024×768 (Schreibtisch auch 800×600 ohne
  Verkleinerung). **Nicht auf dem iPad**, auch nicht, wie viel Leistung die
  nasse Scheibe dort kostet.

Tests 453/453.

## 5.65.0 — Neu ausgemalt (23. November 2026)

5.64 wurde nicht einzeln veroeffentlicht; 5.65 enthaelt beides.

- **Schallplatte (Klang):** Die Platte ist eine Ellipse (schraeg von oben).
  Frueher drehte sich die ganze Gruppe — eine gedrehte Ellipse kippt wie ein
  Propeller. Jetzt stehen Umriss, Rillen und Lichtboegen still, nur die Marke
  auf dem Etikett laeuft um (`.ort-plattenmarke`, `@keyframes ort-dreht` als
  Ellipsenbahn, 1,8 s je Umdrehung). Gilt auch ohne v2 (war ein Fehler).
- **Teetasse (Cluster):** neu gemalt in Dreiviertelansicht — Porzellan mit
  Licht- und Schattenseite, Goldrand, Tee mit Spiegelung, Henkel mit Volumen,
  Untertasse mit Mulde, Schlagschatten. Auch ohne v2.
- **Neu ausgemalt (nur mit v2):** `orteV2Malerei(r, 'unten'|'oben')` in
  57-orte.js. „unten“ wird in jedes Buehnenbild direkt nach dem Hintergrund
  eingehaengt (Schlagschatten, Maserung, Licht an der Wand), „oben“ liegt
  zuunterst in der Zierschicht (Rundung, Glanz, Kanten, Goldlinien,
  Bakelitglanz, Stahl, Messing, Polsterknoepfe …). Alle neun Kulissen plus
  die Diele (oben). Gemeinsame Bausteine: Verlaeufe `v2mRund`, `v2mOben`,
  `holz()`-Maserung, `kugel()`.
- **Salon:** feine Damasttapete, Stuckschatten und Vignette ueber der
  gemalten Wand (`.salon-galerie.gemalt::after`, unter den Rahmen).
  **Album:** genarbtes Leder auf dem Deckel. **Kabinett:** Messinggriffe mit
  Rundung und Glanzlicht.
- **Lesbarkeit (nur mit v2):** `--blass` je Thema dunkler bzw. heller (mehr
  Kontrast), Seitenleiste 11 px, Kartenkoepfe 11,5 px, Funken-Chips 12,5 px,
  Kulissen-Chips als Papieretiketten, leise Fusszeilen-Knoepfe als Pillen,
  Buehnenkante unter dem Kulissenbild. Die Licht- und Staubschichten der
  Kulisse sind auf die 150 px Bildhoehe begrenzt (graute sonst die Chips aus).
- **Realistisch neu gemalt (immer, nicht nur mit v2):** Diele: Filzhut mit
  Kniff, Ripsband und Krempe; Strickschal mit Rippen, Streifen und Fransen
  (`.ort-schal` jetzt auf einer Gruppe); Lederschuhe mit Sohle, Absatz,
  Schnuerung; Messing-Schirmstaender mit geschlossenem Schirm (las sich vorher
  wie eine Lampe). Hefte: Steingutbecher. Blaetter: Papierflieger mit nahem
  und fernem Fluegel und Kiel. Cluster: Rosmarin im Terrakottatopf.
  Klang: Trichterhorn mit Kelch (Ellipse `rotate(25 478 36)`), Schallwellen
  auf `484px 40px` nachgezogen, Umriss in der Malschicht ebenso.
- **Falle:** Eine SVG-`path`-Kurve ohne `fill="none"` wird schwarz gefuellt,
  auch wenn sie nur als Linie gedacht ist (passierte bei den Schal-Rippen).
- **Falle beim Pruefen:** Der lokale Server liefert die Seite aus dem
  Browser-Zwischenspeicher, auch mit `?kein-sw`. Nach jedem Bau eine neue
  Adresse nehmen (`?kein-sw&neu=N`).
- Schreibtisch auf Wunsch nicht neu gemalt (nur die Scheibe aus 5.64).
- Geprueft im Browser bei 800×600 und 1024×768. **Nicht auf dem iPad.**

Tests 457/457.


## 5.66.0 — Alle Dinge neu gemalt, eigene Tipp-Bewegungen (23. November 2026)

- **Neue Datei `src/57d-orte-dinge.js`** (in `build.sh`, `werkzeug/build-web.mjs`
  und `test/sandkasten.mjs` nach `57c-katze.js` eingetragen). Darin die Maler
  `od…()` fuer die Dinge der Kulissen, `odGlanz(art)`, die Teilchen
  `orteFunken(ding)` und die Klaenge `orteTon(name)`.
- **Neu gemalt (immer, nicht nur mit v2):** Schreibmaschine (Wagen mit Walze,
  Papier, Zeilenhebel, Farbbandspulen, Typenkorb, Tasten mit Chromring),
  Hut am Haken (Faden), Tintenfass aus geschliffenem Glas mit Schreibfeder,
  Farbwalze mit Buegel und Holzgriff, Grammophonschrank (Furnier, Kurbel),
  Metronom, Stumpenkerze in Messingschale, die ganze Werkzeugwand (Hammer,
  Feinsaege, Kombizange, Schraubendreher, Wasserwaage mit drei Libellen,
  Massband, Bleistiftstummel, Schrauben, Werkzeugkiste), Stempel mit
  gedrechseltem Griff, Briefe mit Marke, Poststempel und Siegel, Messinguhr
  mit Glas, Jahreszeit am Haken (Tannenzweig, Kirschblueten, Strohhut,
  Ahornblatt), Farn im Terrakottatopf, Polsterbank mit Knopfheftung und
  Rollarmlehnen. Astloecher statt Blattumrissen auf dem Kuechentisch.
- **Fehler behoben — Glanz blieb stehen:** Die obere Malschicht (eigene SVG
  ueber dem Buehnenbild) malte Glanz auf antippbare Dinge. Beim Antippen
  wackelte das Ding, der Glanz blieb stehen; nach dem Neumalen lagen alte
  Glanzformen ueber den neuen Dingen (Becher, Hut, Kraeutertopf). Jetzt haengt
  der Glanz am Ding (`odGlanz`, nur mit v2), oben bleibt nur Raumlicht.
  Faustregel: **Nichts in `orteV2Malerei(r, 'oben')`, was zu einem Ding mit
  `T(...)` gehoert.**
- **Fehler behoben — Reiter im Zettelkasten wirkten durchscheinend:** Der
  Kastenglanz lag ueber den Reitern. Neue Ebene `orteV2Malerei('schnipsel',
  'mitte')` zwischen Karten und Reitern.
- **Fehler behoben — Dielenuhr stand still:** Stunden- und Minutenzeiger
  wurden einmal gemalt. `orteUhrLaufen(wrap)` stellt sie alle 20 s nach (und
  den Satz beim Antippen), der Zeitgeber raeumt sich weg, wenn die Diele weg ist.
- **Fehler behoben — Spiegel mit Kamera:** Das Videobild liegt als HTML ueber
  dem Glas und kann nicht mitwackeln; mit Kamera wackelt der Spiegel nicht.
- **Fehler behoben — zweimal schnell tippen:** Der alte Zeitgeber nahm
  `tippt` mitten in der zweiten Bewegung weg (`ding._tippZeit`).
- **Antippen:** Jedes Ding hat eine eigene Bewegung (`@keyframes ot-…`, CSS am
  Ende des v2-Blocks, nur mit v2 + Bewegung, nie bei „Bewegung reduzieren“;
  sonst das alte Wackeln): Hut hebt sich, Mantel pendelt, Schuhe huepfen,
  Uhr und Telefon klingeln, Hammer holt aus und schlaegt (Funken), Saege saegt
  (Spaene), Zange oeffnet sich, Massband schnappt ein, Libelle wandert,
  Schreibmaschinenwagen faehrt, Lettern drehen sich lesbar herum, Papier-
  flieger fliegt einen Looping, Kerzenflamme lodert, Metronom tickt schneller,
  Kurbel dreht sich, Bank federt. Dazu Teilchen (`ORTE_FUNKEN`: Dampf, Tinte,
  Kruemel, Spaene, Noten, Klingelwellen, Herzen, Blaetter, Blueten, Schnee,
  Regen, Staub, Buchstaben, Wind; Obergrenze 48 gleichzeitig) und, wenn die
  Kulissen Geraeusche machen duerfen, kleine Klaenge (`ORTE_TIPPKLANG`:
  Glocke, Klingel, Klimpern, Tock, Zupfen, Ton, Hauch; sonst das alte Tick).
- **Falle:** `ORTE_KLANG` gibt es schon (Ambience je Ort). Neue globale Namen
  vorher mit `grep -h "const NAME\b" src/*.js` pruefen — esbuild bricht sonst ab.
- **Falle beim Pruefen im Browser:** Das Vorschaufenster hat zeitweise doppelte
  Pixeldichte; dann zeigt ein Screenshot nur das linke obere Viertel. Fuer
  Detailbilder die Kulisse als Klon in ein festes 400er-Fenster legen.
- Geprueft im Browser bei 800×600 (alle zehn Kulissen, Tipp-Bewegungen als
  Standbilder mitten in der Bewegung). **Nicht auf dem iPad**, Klaenge nicht
  angehoert.

Tests 463/463.


## 5.67.0 — Grosse Bugjagd ueber die ganze App (23. November 2026)

Zwei Pruefer haben je eine Haelfte der Module gelesen (Kern/Daten/Sync/Editor
und alle Raeume), jeder Fund wurde vor dem Fix am Code bestaetigt. Dazu
Messungen im Browser (Renderzeit 1–6 ms je Raum, keine Schleifen im
Hintergrund, kein DOM-Leck) und eine Bedienpruefung bei 1024×768.

**Kritisch, behoben:**
- **Einstellungen gingen bei jedem Neustart verloren:** `v2`, `v2Bewegung`,
  `albumMarke`, `albumBildnis`, `albumWorte`, `fadenBibliothek` fehlten in
  `STANDARD_EINST`; `uebernehmeEinstellungen` laesst nur bekannte Schluessel
  durch. Ein Test prueft jetzt jeden gesetzten `D.einst.x` gegen die Standards.
- **Kritzeln im Heft:** Raumwechsel (hashchange) raeumte auf, ohne zu sichern —
  alles Gezeichnete war weg. Jetzt `kritzelSichern()` beim Weggehen und bei
  `visibilitychange: hidden`; Zeichenflaeche hoechstens ~16 MP (iOS-Grenze).
- **Schreibmaschine:** Escape/Danebentippen bei der Ablage-Frage verwarf den
  Text. Jetzt verwirft nur ein ausdrueckliches „Verwerfen“. Das zweite
  „Als Blatt ablegen“ schreibt auch `rich` (vorher nur `text`, der Editor las
  den alten Stand).
- **Bild-/Kritzelspeichern hing ewig** bei einem Speicherfehler (await ohne
  try im toBlob-Callback). Jetzt kommt `null`, der Aufrufer meldet es.
- **Import und Sync:** eingespielte Texte meldeten sich nicht beim Sync an und
  wurden beim naechsten Abgleich lokal geloescht. „Ersetzen“ legt vorher eine
  Rettung unter `kv/vorImport` ab.

**Mittel, behoben:**
- Sync ueberschreibt einen gerade offenen Text nicht mehr unter den Haenden
  (Fassung vom anderen Geraet wird als Stand eingefroren, Hinweis).
- Vom Sync geloeschte Texte gehen in den Papierkorb (`herkunft: 'sync'`).
- IndexedDB: tote Verbindung (iOS) wird einmal neu geoeffnet (`dbTu` →
  `dbTuEinmal`, `onversionchange`, `onclose`).
- Raumwechsel: Leseposition bleibt beim Neuzeichnen desselben Raums; wirft ein
  Raum beim Aufbau, erscheint eine Karte statt einer leeren Seite.
- Auto-Sperre rechnet beim Zurueckkommen nach (iOS friert Zeitgeber ein).
- Blosses Oeffnen/Schliessen eines Textes aendert ihn nicht mehr (Speichern
  ueberspringt Unveraendertes) — er springt nicht mehr in „zuletzt“ nach oben.
- Rettungskopie: kein grundloses „Da war noch etwas“ mehr bei Rich-Text;
  der Rettungs-Spueler wird beim Schliessen ausgetragen.
- Fehlertolerante Suche: Vorfilter (eine Haelfte muss genau stimmen) statt
  Millionen Teilstuecke bei langen Texten. `wortDiff`-Matrix hoechstens ~25 MB.
- Suchen & Ersetzen im Schreibraum zaehlt entprellt.
- Klang: Einschlaf-Ausklang ueberschreibt die gespeicherte Lautstaerke nicht
  mehr; `audioFreigeben` laeuft nie doppelt; das Klangpult liest die Mischung
  erst nach der Freigabe (zwei Regler schalten sich nicht mehr gegenseitig aus);
  zu lange eigene Aufnahmen werden mit Hinweis abgelehnt statt den Speicher zu
  sprengen (und nicht weggeworfen).
- Cluster-Bildexport bleibt unter dem iOS-Leinwandlimit.
- Schnipsel verwandeln: lange Schnipsel werden nicht still auf 60 Zeichen
  gekuerzt, Bilder gehen nicht still verloren.
- Karteikarten: Enter auf einem Knopf drueckt den Knopf (bewertete vorher die
  Karte). Wortziel versteht „80.000“ (`zielZahl`).
- Standuhr laeutet je Stunde genau einmal. PDF-Leser entprellt Groessenwechsel.
  Malschleifen von Schreibtisch und Salon enden selbst, wenn ihre Leinwand weg ist.
- Bedienung: Raumleiste bei wenig Hoehe kompakter, weicher Rand zeigt weitere
  Raeume, der aktive Raum liegt immer im Sichtbaren (iPad quer: Woerter/Klang
  lagen unter dem Rand). Auf Touch-Geraeten groessere Tippflaechen
  (Formatknoepfe, Funken-Chips, Ort-Chips, Knoepfe, Schieberegler).

**Offen (bewusst nicht in dieser Runde, mit Grund):**
- Strg+Z nach „Loeschen“ stellt Verweise nicht wieder her und laesst das
  Papierkorb-Buendel liegen (30-core.js `schrittMerken`/`putzen`) — braucht
  eigene Runde mit Tests.
- Sync-Verkehr: `stats.letzte`, `rich` und `staende` werden bei jedem Speichern
  ganz uebertragen bzw. serialisiert (31-sync.js) — Umbau des Sync-Formats,
  nur mit Desktop-Gegenstueck.
- PBKDF2 wird beim Anmelden zweimal abgeleitet (29-profile.js) — Sicherheitscode,
  nur mit eigenem Pruefplan anfassen.
- EPUB-Saeuberung laesst SVG-`xlink:href` durch (55b-epub.js) — nur fuer fremde Buecher.
- Drei visualViewport-Listener mit zwei CSS-Variablen fuer dasselbe; Esc schliesst
  den Schreibraum auch waehrend einer IME-Eingabe; Tageswoerter zaehlen Umschreiben doppelt.
- Tonnotiz: AudioContext erst nach getUserMedia; Doppeltipp auf Abspielen.
- Goodnotes-Leser ohne Escape; Kalender-Grenzfaelle (29. Februar, ungenaues Todesjahr).

Geprueft: Tests 472/472, Browser 1024×768 (Raumleiste, Einstellungen ueber
Neustart, Kritzeln → Raumwechsel → Striche in der Datenbank). **Nicht auf dem iPad.**

**5.67.1:** gleicher Stand wie 5.67.0. Das Desktop-Release zu 5.67.0 scheiterte,
weil ein neuer Test einen Zeilenumbruch als festes `\n` suchte; der Windows-Runner
checkt mit CRLF aus. **Falle:** In Tests nie ein festes `\n` in `indexOf` — eine
Regex mit `\s*` nehmen. Vor dem Push pruefen: Kopie mit CRLF anlegen und
`node --test` darin laufen lassen. Der Workflow startet nur bei einer Aenderung an
`package.json` — ein gescheitertes Release braucht darum eine neue Versionsnummer.

## 5.68.0 — Sicherung nach draussen, Manuskript, Randnotizen, Etiketten, Synonyme, Auftritte (23. November 2026)

Aus `BRAINSTORM-5.67.md` gebaut, dazu das, was 5.67 offen liess. Danach eine
Pruefrunde (ein Pruefer liest alles, jeder Fund am Code bestaetigt) und eine
Browserpruefung bei 1024×768 und 768×1024.

**Was 5.67 offen liess — erledigt:**
- **Strg+Z nach dem Loeschen** holt jetzt auch die Verweise zurueck (`quelle`,
  `projektRef`, `parent`): `loesche` merkt den Schritt NACH `putzen`, mit allen
  betroffenen Dokumenten. Der Schritt kennt sein Papierkorb-Buendel
  (`schritt.korb`): Zuruecknehmen nimmt es aus dem Korb, Wiederholen legt es mit
  dem JETZIGEN Stand wieder hinein (zwischendurch Geschriebenes geht nicht verloren).
- **Speichern und Sync schlanker:** Staende (bis 20 Volltexte) liegen im eigenen
  Store `staende` (IndexedDB Version 5). `sicherSpeichern('docs')` schreibt das
  Dokument ohne sie (interner Name `docs-roh`) und die Staende nur, wenn sich
  ihre Kennung (Anzahl + Summe aus Zeit und Laenge) aendert. `ladeAlles` liest
  Schluessel und Werte in EINER Transaktion; scheitert das Lesen, werden die
  Staende in der Sitzung nicht ueberschrieben (`_staendeLesefehler`). Der Sync
  serialisiert unveraenderte Staende nicht neu (`_syncStaendeKennung`), die
  Statistik geht hoechstens alle 45 s hinaus (Drossel, nicht nur Entprellung).
  Faellt das Schreiben der Staende aus, wird der Text trotzdem gesichert.
- **Passwort einmal abgeleitet:** `profilLeiteAb` macht einmal PBKDF2 (256 Bit),
  daraus der AES-Schluessel (importKey raw) und der Pruefwert
  `v2_` + SHA-256(Bits + Etikett). **Sicherheitsfund:** Der alte Pruefwert war
  das Schluesselmaterial selbst (im localStorage lesbar). Alte Profile werden beim
  Anmelden umgestellt; geprueft wird gegen beide Formen. Folge: Ein umgestelltes
  Profil laesst sich mit einer Fassung VOR 5.68 nicht mehr oeffnen.
- Kleinigkeiten: Escape waehrend IME-Eingabe, Tonnotiz (AudioContext/Doppeltipp),
  EPUB-SVG (`animate`, `set`, `use`, `javascript:`), Goodnotes-Leser mit Escape,
  Lesestapel-Cover-Fehler, `teileDatei` (charset nur fuer Text; Binaeres nie in
  die Zwischenablage).

**Neu:**
- **Sicherung nach draussen:** Ampel unten auf Zuhause (gruen ≤ 7 Tage, gelb ≤ 14,
  rot) mit „Jetzt sichern“ und dem Speicherstand ab 70 %. Alle 7 Tage einmal
  eine Erinnerung mit Teilen-Knopf (`sicherungErinnern`, nicht im Schreibraum),
  ab 80 % Speicher eine Warnung pro Tag (`speicherWarnen`). „Alles sicher“ zeigt
  „Ausser Haus gesichert“.
- **Manuskript** (`src/44c-manuskript.js`, ohne Bibliothek): Word (.docx),
  PDF in Normseiten (Courier 12, 60 Anschlaege × 30 Zeilen, Kopfzeile, Seitenzahl,
  Kapitel auf rechten Seiten, Titelblatt mit Wort- und Seitenzahl) und EPUB 3.
  Im Hinausgeben-Dialog des Projekts; die Leseansicht hat „Als E-Book“ und
  „Als PDF“. Name aufs Manuskript: `D.einst.manuskriptName`.
- **Randnotizen** (`src/35b-randnotizen.js`): Stelle markieren → „Notiz“ in der
  Formatleiste. Im Text nur `<span data-notiz="n…">` (die einzige Kennung, die die
  Saeuberung durchlaesst, streng geprueft), die Notiz in `doc.randnotizen`. Breit:
  Notizen am Rand neben der Stelle; schmal: Punkt + Antippen. Exporte lassen sie
  weg (Markdown auf Wunsch). Doppelte Kennungen nach Kopieren und Markierungen
  ohne Notiz werden aufgeloest.
- **Etiketten** in allen Raeumen (Szenen, Blaetter, Schnipsel, Hefte): Menue
  „Etiketten …“, Chips an den Karten, Suche mit `#Etikett` (Anfang genuegt,
  Leerzeichen zaehlen nicht, unbekanntes `#` bleibt Suchtext).
- **Synonyme offline** (`src/35c-synonyme.js`, Daten `synonyme/openthesaurus.txt`,
  OpenThesaurus, LGPL 2.1, Lizenz und Quelle in `synonyme/LIZENZ.txt`): Ein Wort
  markieren (iPad: lange druecken) → kleiner Knopf UNTER der Markierung (oben liegt
  das iOS-Menue) → Gruppen, Antippen ersetzt (mit Strg+Z zuruecknehmbar). Die 4 MB
  werden erst beim ersten Nachschlagen geholt und in `kv/synonyme` behalten,
  der Service Worker legt sie nicht zusaetzlich ab. Abschaltbar im Schreibraum.
  **Der Ordner muss ueberall freigegeben sein:** `server.js`, `sync-server/server.mjs`,
  `desktop/main.cjs` (`OEFFENTLICHE_ORDNER`), `package.json` files, `copy-vani.mjs`.
- **Figuren-Auftritte** (Album, Knopf „Auftritte“ am Figurenblatt): in welchen
  Szenen und Blaettern die Figur vorkommt (Name, Vorname ohne Anrede/Artikel,
  Spitznamen aus „Nennung“), Reihenfolge der Geschichte, „zuletzt in der
  Geschichte“ und „zuletzt darueber geschrieben“.

**Pruefrunde, behoben:** Synonym-Ordner war in Desktop und lokalem Server
gesperrt (403); `force-cache` hielt einen alten Fehler fest; Synonym-Knopf lag
hinter dem Schreibraum (z-index); Randnotiz-Rand erzeugte eine waagrechte
Laufleiste (Laufleiste des Behaelters nicht abgezogen); PDF-Kopfzeile brach bei
langem Titel mit Klammer den Inhaltsstrom (erst escapen, dann kuerzen); ein
geloeschtes Dokument konnte nach dem Warten auf die Staende zurueckkommen;
„Mira Stern“ zaehlte doppelt; Etiketten mit Leerzeichen waren nicht auffindbar;
Notiz in Notiz moeglich; DOCX liess Kapitel 1 auf Seite 3 beginnen; PDF-Titel
in den Eigenschaften jetzt UTF-16; ungueltige XML-Zeichen; gueltige EPUB-UUID.

**Bewusst offen:** Sync-Format `rich` als Y.Text (braucht das Desktop-Gegenstueck);
PDF kennt nur WinAnsi (ł, č, Emoji werden „?“); Thesaurus-Index kostet beim
ersten Nachschlagen ~0,2 s.

Geprueft: Tests 481/481 (9 neue in `test/video-korrekturen.mjs`), Hosting-Tests,
Browser: Profil-Umstellung, Staende-Store ueber Neuladen, Loeschen/Zurueck/
Wiederholen mit Verweis und Korb, Synonyme (Laden, Knopf, Ersetzen, gespeichert),
Randnotizen (setzen, Rand, schmal + Antippen, loesen), Etiketten-Suche,
Auftritte-Fenster, Manuskript: PDF mit pdf.js gerendert, DOCX/EPUB-XML wohlgeformt.
**Nicht geprueft:** DOCX in Word/Pages, EPUB in Apple Books/epubcheck, alles auf
dem iPad (Lange-Druecken-Menue, Tastatur, Knopfposition), Desktop-App selbst.

**5.68.1 (Sarahs Video vom 23.11.):** (1) Die Etiketten auf den Heftdeckeln waren rund,
Titel passten nicht, Klebestreifen lagen daneben — die neuen Schlagwort-Chips hiessen
`.etikett` wie das Deckelschild. Chips heissen jetzt `.stichwort`. **Falle:** vor einer neuen
CSS-Klasse im alten Stylesheet nach dem Namen suchen. (2) Die Formatleiste im Schreibraum
brach auf dem iPad um (groessere Tippflaechen + Notiz-Knopf); die zweite Zeile klebte ueber
dem Text, mit Tastatur blieb eine Zeile. Im Schreibraum ist sie jetzt einzeilig, darf breiter
als die Textspalte sein (bis Fensterbreite, mittig) und wischt seitlich, wenn es nicht reicht;
„Notiz“ ist nur noch ein Symbol. (3) Der Groesse-Regler war auf Touch ein Kasten: 5.67 gab dem
Regler `height: 32px`, aber die Hoehe IST die Schiene. Jetzt 4px Rille, 28px Knopf, Luft per margin.
Geprueft bei 1180×820 und 820×1180 mit Touch-Groessen.

**5.68.2 (Weisser Nebel oben, Punkt 5 aus 5.67 — die echte Ursache):** `apple-mobile-web-app-status-bar-style`
stand auf `black-translucent`: die Seite liegt dann UNTER der Statusleiste, und iPadOS 26 legt dort einen
milchigen Systemschleier darueber. `theme-color`, ein festes Band (`#statusband`), farbiger Kopf oder
`html`-Grund helfen nicht (an einem iPad in einem anderen Projekt nachgewiesen). Jetzt `content="default"`
(helle Leiste, dunkle Schrift, passt zum Papierton) in `src/00-head.html` und `hosting/public/rettung.html`;
die Seite beginnt unter der Leiste, `env(safe-area-inset-top)` wird 0. `#statusband`/`orteStatusFarbe()`
bleiben vorerst (Hoehe 0, schaden nicht). **Falle:** iPadOS liest die Einstellung nur beim Anlegen des
Symbols — Symbol vom Home-Bildschirm loeschen, in Safari oeffnen, „Teilen → Zum Home-Bildschirm“ neu.
Vorher die Daten sichern/syncen (neues Symbol = evtl. neuer Speicher). Auf Sarahs iPad noch ungeprueft.

**5.68.2 außerdem (Sarahs Videos vom 23.11. abends):** (1) Marke auf dem Stadtplan zog stotternd:
jeder Schritt verschob sie IM grossen SVG (Tausende Haeuser, gedreht, Schattenfilter) → Safari malte das
Blatt neu; dazu konnte Safari den Finger als Rollen deuten (touch-action an SVG-Teilen unzuverlaessig).
Jetzt schwebt ein Doppelgaenger (`.kt-markengeist`) im `.kt-rahmen` und wird per translate3d bewegt;
`touchstart` auf der Marke mit preventDefault; neu gezeichnet erst beim Loslassen; Reste raeumt
`planMarkenAuftragen` weg. (2) Mit Tastatur nur 2,5 Zeilen: Schreibzeile sass bei 42 % und die klebende
Formatleiste nahm davon ihren Teil. Jetzt wird die Leiste abgezogen, mit `.tastatur-offen` sitzt die
Zeile bei 70 %; beim Ein-/Ausfahren der Tastatur rueckt sie nach (30-core `messen`). (3) Groesse-Knopf
wieder orange (`--akzent`, wie der Cursor im Schreibraum) — Sarah meinte mit „der Punkt“ den Cursor.
(4) Synonyme-Knopf in der Formatleiste (`synAusLeiste`): nimmt die Markierung oder das Wort unter dem
Cursor — das iPad-Menue verdeckte die Pille. (5) Synonyme uebernehmen die Endung bei Adjektiven
(`synEndung`/`synBeugen`: gewöhnlicher → alltäglicher, müden → schläfrigen); Nomen und Wendungen nicht.
Auf dem iPad selbst ungeprueft.

**5.68.3 (Rückmeldungen vom 4.12., sechs Punkte):** (1) *Weißer Rand oben* — kein neuer Code: die Ursache ist die in 5.68.2 behobene (`status-bar-style: default` statt `black-translucent`); iPadOS liest die Einstellung nur beim Anlegen des Symbols, ein altes Symbol zeigt sie weiter. Neu anlegen (vorher sichern/syncen; zum Testen zuerst ein zweites Symbol aus Safari). (2) *Album lud neu*: das Würfeln der Frage (↻) tauscht nur noch den Frageblock aus (`albumFrageBlock` per `replaceWith`); `albumZeichne` setzt dieselbe Doppelseite ohne Tinten-Animation und mit erhaltenem Scrollstand neu (`_alb.gezeichnet`). (3) *Figuren, die nicht altern*: `altertNicht` hängt oben an der Figur (nicht in `felder`); Schalter im Alter-Feld; `albumWidersprueche` und `albumAlterText` überspringen die Rechnung; `saubereAlbumFigur`, Sichern und `albumAbschrift` tragen es mit. (4) *Eigene Wesenswörter*: im Wortschatz-Fenster steht beim Tippen ein Knopf „… als eigenes Wort dazunehmen“; Enter tut dasselbe (vorher nur Enter, ohne Hinweis). (5) *Nachlesen*: `kenntnisSignatur` zählt jetzt Titel (Szene und Heft/Projekt), `lesungStand` hält `kapitel`, `lesungVergleich` meldet `neueKapitel`/`weggefalleneKapitel`; Nachlesen rechnet frisch (`_salonKenntnis = null`), „Trotzdem nachlesen“ auch ohne Neues, Reiter „Deine Werke“ zeigt zusätzlich den heutigen Stand mit Überschriften. **Grenze:** die handgeschriebenen Anmerkungen („Was mir auffiel“) stammen aus der versiegelten Einlesung und ändern sich nicht — Nachlesen hält Neues in der Chronik fest. (6) *Eigener Satz im Salon*: statt der 20 bestbewerteten Sätze zieht `salonEigenerSatz()` bei jedem Betreten aus einem Vorrat aller Sätze (40–170 Zeichen) aller Texte (`salonEigeneSaetze`, je Signatur gerechnet). Tests: `test/fixes-dezember.mjs`; Gesamt 489.
