---
name: neues-thema
description: Legt in der Coding Sandbox eine neue Themen-Unterseite an, mit Eintrag in code-pages.json, View nach _VorlageView, Route in main.ts und lauffähigem Beispiel (demo.html, script.js). Fragt fehlende Angaben für den Eintrag vorher ab. Immer verwenden, wenn ein neues Thema, eine neue Unterseite, Themenseite, Detailseite oder ein neuer View für ein Development-Thema (z. B. CSRF, Debouncing, Closures) dazukommen soll, auch wenn nur "mach eine Seite zu X" gesagt wird.
---

# Neues Thema anlegen

Eine Themenseite erklärt Lernenden einen Aspekt der Softwareentwicklung an einem kleinen, bearbeitbaren Beispiel. Alle Texte stehen in `src/data/code-pages.json`. Startseite und Themenseite lesen denselben Eintrag, deshalb gehören keine Texte fest in den View.

## 1. Angaben für die `codePage` einholen

Lies zuerst `src/shared/code-pages.types.ts` und den XSS-Eintrag in `src/data/code-pages.json`. Der Typ sagt dir, welche Felder nötig sind, der Eintrag zeigt Ton und Umfang. Kennt der Typ ein Feld, das hier fehlt, kläre es ebenfalls.

Die fachlichen Inhalte kommen von der Person, du formulierst sie aus. Gleiche die Anfrage mit dieser Liste ab:

| Frage an die Person                                                                       | Füllt                        |
| ----------------------------------------------------------------------------------------- | ---------------------------- |
| Welches **Thema**, und welcher Aspekt davon?                                              | `title`, `short_description` |
| **Problem**: Was geht schief, in welcher Situation?                                       | `description`                |
| **Lösung**: Wie macht man es richtig?                                                     | `description`, `code_note`   |
| **Beispiel**: Was sollen Lernende eingeben oder anklicken, und was sollen sie beobachten? | `instruction`, Beispielcode  |
| **Merksätze**: Was sollen sie mitnehmen (drei bis sechs)?                                 | `learnings`                  |

`nr`, `path`, `created_at` und `updated_at` leitest du selbst ab, danach fragst du nicht.

- **Fehlt etwas**, stelle alle offenen Fragen gesammelt in einer Nachricht und warte auf die Antwort, bevor du Dateien anlegst. Mach zu jeder Frage einen kurzen Vorschlag, den die Person einfach bestätigen kann. Das ist leichter, als bei null anzufangen.
- **Steht alles in der Anfrage**, leg direkt los, ohne nachzufragen. Stichworte genügen: Begründungen zu Merksätzen und kleine Zwischenschritte in der Anleitung ergänzt du selbst und nennst sie am Ende.
- **Sollst du selbst entscheiden**, ergänze die Lücken und nenne am Ende, was von dir stammt.
- **Ist eine Angabe fachlich falsch**, sprich das an, statt sie zu übernehmen.

## 2. Namen festlegen

Ordner, Dateien, Klassen und `path` bekommen englische Namen, auch wenn die Anfrage und der Seitentitel deutsch sind. So bleiben die Namen im Projekt einheitlich. Übersetze das Thema sinngemäß und kurz, statt den Titel zu übernehmen: Aus „Daten aus Supabase abrufen“ wird `supabase-fetch-data`, nicht `supabase-daten-abrufen`. Alle Namen leiten sich vom selben englischen Begriff ab:

| Was            | Schema                             | CSRF                  | Formulare prüfen                |
| -------------- | ---------------------------------- | --------------------- | ------------------------------- |
| `path` im JSON | klein, mit Bindestrichen, ohne `/` | `csrf`                | `form-validation`               |
| Route          | `/` + `path`                       | `/csrf`               | `/form-validation`              |
| Ordner         | PascalCase + `View`                | `src/views/CsrfView/` | `src/views/FormValidationView/` |
| Datei          | PascalCase                         | `Csrf.ts`             | `FormValidation.ts`             |
| Klasse         | PascalCase + `View`                | `CsrfView`            | `FormValidationView`            |

Das gilt auch für zusätzliche Dateien im Ordner, z. B. `server.js` oder `styles.css`, und für Namen im Beispielcode. Deutsch bleiben alle Texte, die auf der Seite stehen, und die Kommentare im Beispielcode.

Prüfe, ob `path`, Route oder Ordner schon existieren. Vergleiche auch die `title` im JSON. Gibt es das Thema bereits, frage nach, statt etwas zu überschreiben.

## 3. JSON-Eintrag ergänzen

Hänge den Eintrag ans Ende von `src/data/code-pages.json` an. Der Typ steht in `src/shared/code-pages.types.ts`.

- `nr`: höchste vorhandene Nummer + 1, zweistellig (`"03"`)
- `title`: Name des Themas, Abkürzungen ausgeschrieben (`"XSS - Cross-Site Scripting"`)
- `short_description`: ein Satz, steht auf der Startseite und im Seitenkopf
- `created_at`, `updated_at`: heutiges Datum als `TT.MM.JJJJ` (`date +%d.%m.%Y`)
- `description`: zwei bis vier Sätze, erst die Situation, dann was schiefgehen kann
- `instruction`: nummerierte Schritte in einem String, getrennt mit `<br>` (`"1. Gib ... ein <br> 2. ..."`). Erst der harmlose Fall, dann der Problemfall, dann die Lösung, dazwischen Fragen wie „Welche Beobachtung machst du?“. Längeren Code zum Eingeben wie im XSS-Eintrag hervorheben, einfache Wörter nur in Anführungszeichen setzen. Sollen Lernende den Code ändern, nenne die Datei, denn der Editor öffnet zuerst `demo.html`
- `code_note`: ein Satz oder eine Frage, die auf die entscheidende Stelle im Code lenkt
- `learnings`: drei bis sechs Einträge, je ein Merksatz als `title` und eine kurze Begründung als `description`

Schreibe `instruction` und `code_note` erst endgültig, wenn das Beispiel steht, damit sie genau dazu passen.

Die Texte landen ungefiltert per `innerHTML` auf der Seite. Schreibe spitze Klammern und `&` deshalb als `&lt;`, `&gt;` und `&amp;`, sonst wird aus einem erwähnten Tag echtes HTML. Im `title` ganz darauf verzichten, denn er steht auch im Browser-Tab, wo Entities nicht aufgelöst werden.

Texte sind auf Deutsch, duzen und nutzen kurze Sätze. Fachbegriffe beim ersten Auftreten kurz erklären.

## 4. View anlegen

```bash
cp -r src/views/_VorlageView src/views/CsrfView
mv src/views/CsrfView/Vorlage.ts src/views/CsrfView/Csrf.ts
```

Ändere in der neuen Datei:

- den Kommentarblock mit der Anleitung am Dateianfang entfernen
- die Klasse umbenennen
- in `getCodePage('vorlage')` den `path` aus dem JSON-Eintrag einsetzen, z. B. `getCodePage('csrf')`

`afterRender()` und das Markup in `getHtml()` bleiben, wie sie sind: `shared/beispiel.ts`, `shared/codefenster.ts` und `shared/inhaltsverzeichnis.ts` suchen darin nach bestimmten ids und data-Attributen. `_VorlageView` selbst nicht verändern.

## 5. Beispiel schreiben

`demo.html` und `script.js` sind in der Vorlage leer. Du schreibst sie neu. Sie laufen in der Vorschau und sind zugleich der Code, den Lernende lesen und ändern. Als Vorbild für Aufbau und Stil dienen die beiden Dateien in `src/views/XssView/`.

**Problem und Lösung nebeneinander zeigen**, beide mit derselben Eingabe oder Aktion, damit der Unterschied sofort sichtbar ist. Hat das Thema keinen Problemfall, zeige das Konzept so, dass man seine Wirkung sieht. Beschrifte die beiden Ausgaben sichtbar, z. B. „Name“ und „Name (mit Encoding)“.

- **Klein halten:** je Datei etwa 25 Zeilen, mit Simulation bis etwa 35, nur Code zum Thema, sprechende englische Namen für Variablen, Funktionen (`nameInput`) und ids (`name-output`). Kommentare nur an der entscheidenden Stelle und an Simulationen.
- **Technischer Rahmen:** `demo.html` enthält nur den Inhalt des `<body>`. Gerüst, Grundstile und `script.js` (als Modul) bindet `shared/beispiel.ts` ein. Inline-Handler wie `onclick="..."` sehen Funktionen aus dem Modul nicht, nimm `addEventListener`.
- **Gestaltung:** `label`, `input`, `textarea`, `select`, `button` und `output` sind in `src/shared/beispiel.css` schon gestaltet. Reicht das nicht, lege eine `.css`-Datei mit englischem Namen in den Ordner, importiere sie mit `?raw` und übergib sie in `afterRender()` an `zeigeBeispiel()`. Farben nur über `var(--ink)`, `var(--muted)`, `var(--accent)`, `var(--line)`, `var(--surface)`, `var(--bg)`, damit Hell und Dunkel funktionieren.
- **Ohne Backend:** Server, Datenbank oder fremde Seiten im Skript simulieren und im Kommentar als Simulation kennzeichnen. Die Vorschau ist ein iframe auf fremder Domain, verlass dich dort nicht auf Cookies oder `localStorage`.
- **Ergebnisse auf der Seite zeigen**, nicht über `alert()` oder nur in der Konsole.
- **Sicherheitsthemen:** Der Angriff bleibt harmlos und wirkt nur in der Vorschau, z. B. ein geänderter Text. Per `innerHTML` eingefügte `<script>`-Tags führt der Browser nicht aus, `<img src="x" onerror="...">` schon.

## 6. Route eintragen

In `src/main.ts` den View importieren und die Route ans Ende des Arrays `routes` setzen:

```ts
{
  path: '/csrf',
  kind: 'static',
  view: CsrfView,
},
```

Die erste Route bleibt `/`, denn der Router zeigt sie bei unbekannten Pfaden. Fehlt die neue Route, landet man deshalb ohne Fehlermeldung auf der Startseite. Auf der Startseite ist nichts zu tun, sie verlinkt jeden JSON-Eintrag über `path`.

## 7. Prüfen

Setze in `view` deinen Ordner ein. Änderst du danach noch etwas, prüfe erneut.

```bash
view=src/views/CsrfView
tmp=$(mktemp -d)
(pnpm exec eslint --fix "$view" src/main.ts src/data/code-pages.json >"$tmp/eslint" 2>&1; echo "Exit $?" >>"$tmp/eslint") &
(pnpm exec tsc --noEmit >"$tmp/tsc" 2>&1; echo "Exit $?" >>"$tmp/tsc") &
(pnpm exec vite build --outDir "$tmp/dist" >"$tmp/vite" 2>&1; echo "Exit $?" >>"$tmp/vite") &
wait
tail -n 25 "$tmp/eslint" "$tmp/tsc" "$tmp/vite"
grep -rniE 'TODO|Vorlage' "$view" || echo "Keine Vorlagenreste"
rm -r "$tmp"
```

- Route in `src/main.ts`, `getCodePage()` und `path` im JSON müssen übereinstimmen.
- `eslint` und `vite` müssen mit `Exit 0` enden. Hinweise von Vite zu „externalized“ Modulen und großen Chunks kommen von `playground-elements` und sind normal.
- Bei `tsc` zählen nur Fehler in Dateien, die du angelegt oder geändert hast. Ältere Fehler an anderer Stelle nicht nebenbei beheben, sondern erwähnen, denn `pnpm build` bricht daran ab.
- Gehe `script.js` mit der Eingabe aus `instruction` Schritt für Schritt durch: Zeigt die Seite wirklich, was der Text verspricht?

Nenne zum Schluss kurz die angelegten Dateien, die Adresse der Seite (`/csrf` im Dev-Server), welche Inhalte du ergänzt hast und was du nicht im Browser geprüft hast. Nicht committen, außer es wird verlangt.
