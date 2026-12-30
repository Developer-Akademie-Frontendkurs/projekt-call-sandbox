# Coding Sandbox

Eine kleine Lernseite der Developer Akademie: Jede Unterseite greift einen Aspekt der Softwareentwicklung auf und zeigt ihn an einem kurzen Beispiel, das man direkt im Browser ausprobieren und umschreiben kann. Das erste Thema ist XSS (Cross-Site Scripting).

Jede Themenseite ist gleich aufgebaut:

- **Worum es geht:** das Problem in wenigen Sätzen
- **Ausprobieren und Beispiel:** Anleitung und lauffähige Vorschau
- **Im Code:** der Code des Beispiels in einem Editor
- **Merken:** die wichtigsten Merksätze

## Projekt aufsetzen

Du brauchst:

- [Node.js](https://nodejs.org) 24 (22 geht ab Version 22.13)
- [pnpm](https://pnpm.io/installation)
- eine Internetverbindung, denn die Vorschau der Beispiele wird über `unpkg.com` geladen

```bash
git clone https://github.com/Developer-Akademie-Frontendkurs/projekt-call-sandbox.git
cd projekt-call-sandbox
pnpm install
pnpm dev
```

Der Dev-Server öffnet die Seite automatisch im Browser, normalerweise unter `http://localhost:5173`.

## Verwenden

1. Wähle auf der Startseite ein Thema.
2. Folge der Anleitung unter „Ausprobieren und Beispiel“.
3. Ändere den Code unter „Im Code“. Die Vorschau aktualisiert sich von selbst.
4. Mit **Speichern** bleiben deine Änderungen erhalten, aber nur in diesem Browser. Mit **Änderungen löschen** kommst du zum Original zurück.

> Du hast ein Beispiel im Projekt geändert, siehst aber noch den alten Stand? Dann ist im Browser eine eigene Version gespeichert. Klicke auf **Änderungen löschen**.

## Befehle

| Befehl               | Wirkung                                         |
| -------------------- | ----------------------------------------------- |
| `pnpm dev`           | startet den Dev-Server                          |
| `pnpm build`         | prüft die Typen und baut die Seite nach `dist/` |
| `pnpm preview`       | zeigt den fertigen Build lokal an               |
| `pnpm exec eslint .` | prüft Code und Formatierung                     |

Die Seite ist eine Single-Page-App. Ein Webserver muss deshalb unbekannte Pfade wie `/xss` an `index.html` weiterleiten.

## Neues Thema anlegen

### Mit Claude Code und dem Skill `neues-thema`

Im Projekt liegt ein Skill für [Claude Code](https://claude.com/claude-code), der eine komplette Themenseite anlegt: Texte, View, Beispiel und Route. Starte Claude Code im Projektordner und gib zum Beispiel ein:

```text
/neues-thema CSRF
```

Ein normaler Satz wie „Mach eine Seite zu Debouncing“ geht auch. Der Skill fragt nach, was für die Seite noch fehlt:

- Welches Thema und welcher Aspekt?
- Was geht schief, und in welcher Situation?
- Wie macht man es richtig?
- Was sollen Lernende ausprobieren und beobachten?
- Welche Merksätze sollen sie mitnehmen?

Je mehr davon schon in deiner Anfrage steht, desto weniger wird gefragt. Sieh dir das Ergebnis danach im Browser an und prüfe es fachlich. Die Anleitung des Skills steht in [`.claude/skills/neues-thema/SKILL.md`](.claude/skills/neues-thema/SKILL.md).

### Von Hand

1. Ergänze einen Eintrag in `src/data/code-pages.json`. Die Startseite verlinkt ihn automatisch.
2. Kopiere `src/views/_VorlageView`, zum Beispiel nach `src/views/CsrfView`, und benenne Datei und Klasse um.
3. Setze im View in `getCodePage()` den `path` aus deinem Eintrag ein, zum Beispiel `getCodePage('csrf')`.
4. Schreibe das Beispiel in `demo.html` und `script.js`.
5. Trage die Route in `src/main.ts` ein, zum Beispiel `/csrf`. Ohne Route landet man auf der Startseite.

Den genauen Code für die Route findest du im Skill.

### Felder in `code-pages.json`

| Feld                       | Inhalt                                                            |
| -------------------------- | ----------------------------------------------------------------- |
| `nr`                       | fortlaufende Nummer, zweistellig                                  |
| `title`                    | Name des Themas                                                   |
| `path`                     | Adresse der Seite ohne `/`, auf Englisch, z. B. `form-validation` |
| `short_description`        | ein Satz für Startseite und Seitenkopf                            |
| `created_at`, `updated_at` | Datum als `TT.MM.JJJJ`                                            |
| `description`              | Text unter „Worum es geht“                                        |
| `instruction`              | Anleitung zum Beispiel, Schritte mit `<br>` getrennt              |
| `code_note`                | Hinweis auf die entscheidende Stelle im Code                      |
| `learnings`                | Merksätze mit `title` und `description`                           |

Die Texte werden als HTML eingefügt. Schreibe `<`, `>` und `&` deshalb als `&lt;`, `&gt;` und `&amp;`, wenn sie sichtbar sein sollen.

## Aufbau des Projekts

```text
src/
├── index.html            Grundgerüst mit Kopf- und Fußzeile
├── main.ts               Einstieg und Routen
├── style.css             Tailwind und Farben
├── data/code-pages.json  alle Texte der Themenseiten
├── router/               kleiner Router für die Single-Page-App
├── shared/               Vorschau, Editor, Theme, Inhaltsverzeichnis
└── views/
    ├── HomeView/         Startseite
    ├── XssView/          Themenseite zu XSS
    └── _VorlageView/     Kopiervorlage für neue Themen
```

Verwendet werden TypeScript, [Vite](https://vite.dev), [Tailwind CSS](https://tailwindcss.com) und [playground-elements](https://github.com/google/playground-elements) für Editor und Vorschau.
