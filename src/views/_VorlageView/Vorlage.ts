/**
 * Vorlage für ein neues Thema. So legst du eins an:
 * 1. Ordner kopieren, z. B. nach src/views/CsrfView, und Datei + Klasse umbenennen (CsrfView).
 * 2. Platzhalter in [eckigen Klammern] ersetzen, Beispiel in demo.html und script.js schreiben.
 * 3. Route in src/main.ts eintragen und Eintrag mit data-link in src/views/HomeView/Home.ts ergänzen.
 * Diese Vorlage selbst ist nur im Dev-Server unter /_vorlage erreichbar.
 */
import { zeigeBeispiel } from '../../shared/beispiel';
import { initInhaltsverzeichnis } from '../../shared/inhaltsverzeichnis';
import AbstractView from '../AbstractView';

// Diese Dateien laufen als Beispiel und erscheinen bearbeitbar unter „Im Code“.
// Weitere .js- oder .css-Dateien hier importieren und unten an zeigeBeispiel() übergeben.
import html from './demo.html?raw';
import js from './script.js?raw';

export class VorlageView extends AbstractView {
  constructor() {
    super();
    // TODO: Titel der Seite setzen
    this.setTitle('[Titel des Themas] – Coding Sandbox');
  }

  afterRender(): void {
    initInhaltsverzeichnis(this.abort.signal);
    zeigeBeispiel({ 'demo.html': html, 'script.js': js }, this.abort.signal);
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async getHtml(): Promise<string> {
    return /*html*/ `
            <main class="mx-auto w-full max-w-7xl flex-1 px-6 pb-32">
            <!-- Bleibt auf ausreichend großen Bildschirmen beim Scrollen stehen -->
            <div data-kopf class="z-20 border-b border-accent bg-bg pt-12 pb-16 fest:sticky fest:top-20.25 fest:pt-6 fest:pb-8">
                <a href="/" data-link class="group inline-flex min-h-11 items-center gap-3 text-md text-muted transition-colors duration-200 hover:text-ink focus-visible:text-ink">
                    <svg
                        aria-hidden="true"
                        class="size-6 stroke-accent transition-transform duration-300 group-hover:-translate-x-1 group-focus-visible:-translate-x-1 motion-reduce:transition-none"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke-width="1.5"
                    >
                        <path d="M19 12H5M11 6l-6 6 6 6" />
                    </svg>
                    Alle Themen
                </a>

                <div class="mt-12 flex flex-wrap items-end justify-between gap-x-16 gap-y-8 fest:mt-6">
                    <div class="max-w-3xl flex-1 basis-80">
                        <!--TODO: Nr. und Titel eintragen-->
                        <span class="mb-4 block text-lg text-accent tabular-nums">[Nr.]</span>
                        <h1 class="text-4xl leading-none font-light tracking-tighter text-balance md:text-6xl">[Titel des Themas]</h1>
                        <div class="mt-6 flex flex-wrap gap-x-6 text-md text-muted tabular-nums">
                            <!--TODO: "Erstellt am" und "Zuletzt geändert am" anpassen-->
                            <span>Erstellt am [TT.MM.JJJJ]</span>
                            <span>Zuletzt geändert am [TT.MM.JJJJ]</span>
                        </div>
                    </div>
                    <!--TODO: Kurzbeschreibung anpassen-->
                    <p class="basis-80 text-lg text-pretty text-muted">[Ein Satz: Was zeigt diese Seite, und warum ist das im Projekt wichtig?]</p>
                </div>
            </div>

            <div class="grid gap-x-16 gap-y-12 pt-16 fest:pt-12 min-[900px]:grid-cols-[13rem_minmax(0,1fr)]">
                <!-- Bleibt ab 900 px Breite beim Scrollen stehen -->
                <nav aria-label="Auf dieser Seite" data-inhalt-nav class="flex flex-col self-start text-md min-[900px]:sticky min-[900px]:top-8 fest:top-(--anker)">
                    <span class="pb-3 text-lg text-muted">Auf dieser Seite</span>
                    <a href="#thema" class="border-l border-line py-2.5 pl-4 text-muted hover:text-ink aria-[current]:border-accent aria-[current]:text-ink">Worum es geht</a>
                    <a href="#ausprobieren" class="border-l border-line py-2.5 pl-4 font-medium text-muted hover:text-ink aria-[current]:border-accent aria-[current]:text-ink"
                        >Ausprobieren und Beispiel</a
                    >
                    <a href="#code" class="border-l border-line py-2.5 pl-4 text-muted hover:text-ink aria-[current]:border-accent aria-[current]:text-ink">Im Code</a>
                    <a href="#merken" class="border-l border-line py-2.5 pl-4 text-muted hover:text-ink aria-[current]:border-accent aria-[current]:text-ink">Merken</a>
                </nav>

                <div class="flex min-w-0 flex-col gap-24">
                    <section id="thema" class="scroll-mt-(--anker)">
                        <h2 class="mb-6 text-3xl font-medium tracking-tight">Worum es geht</h2>
                        <!--Beschreibung anpassen-->
                        <p class="max-w-2xl text-lg text-pretty">
                            [Das Problem in zwei bis vier Sätzen. Erst die Situation aus dem Projekt, dann was dabei schiefgehen kann. Fachbegriffe beim ersten Auftreten kurz
                            erklären.]
                        </p>
                    </section>

                    <section id="ausprobieren" class="scroll-mt-(--anker)">
                        <h2 class="mb-6 text-3xl font-medium tracking-tight">Ausprobieren und Beispiel</h2>
                        <!--TODO: Kurzanleitung Umsetzung-->
                        <p class="max-w-2xl text-lg text-pretty">[Kurze Anleitung: Was soll man eingeben oder anklicken, und worauf soll man achten?]</p>
                        <!-- Führt demo.html und script.js aus, siehe afterRender() -->
                        <playground-preview project="projekt" class="mt-8 h-60 border border-line bg-surface">
                            <p class="p-10 text-muted">Beispiel wird geladen …</p>
                        </playground-preview>
                    </section>

                    <section id="code" class="scroll-mt-(--anker)">
                        <h2 class="mb-6 text-3xl font-medium tracking-tight">Im Code</h2>
                        <!--TODO: Welche Stelle im Code ist entscheidend?-->
                        <p class="max-w-2xl text-lg text-pretty">[Ein Satz dazu, welche Stelle im Code entscheidend ist.]</p>
                        <!-- Derselbe Code zum Bearbeiten: Änderungen erscheinen oben im Beispiel -->
                        <playground-project id="projekt"></playground-project>
                        <div class="mt-8">
                            <div
                                data-codefenster
                                role="group"
                                aria-label="Codefenster"
                                class="group/code isolate flex flex-col bg-bg data-gross:fixed data-gross:inset-0 data-gross:z-50 data-gross:p-3 md:data-gross:p-8"
                            >
                                <div class="flex min-h-0 flex-auto flex-col border border-line bg-surface">
                                    <div class="flex flex-none items-center justify-between gap-6 border-b border-line pr-6">
                                        <playground-tab-bar project="projekt" editor="editor" class="min-w-0 flex-1"></playground-tab-bar>
                                        <button
                                            type="button"
                                            data-vergroessern
                                            aria-expanded="false"
                                            class="inline-flex min-h-12 shrink-0 cursor-pointer items-center gap-2 text-sm text-muted transition-colors duration-200 hover:text-ink"
                                        >
                                            <svg aria-hidden="true" class="size-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                                                <path class="group-data-gross/code:hidden" d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" />
                                                <path class="hidden group-data-gross/code:block" d="M20 10h-6V4M14 10l6-6M4 14h6v6M10 14l-6 6" />
                                            </svg>
                                            <span class="group-data-gross/code:hidden">Vergrößern</span>
                                            <span class="hidden group-data-gross/code:inline">Verkleinern</span>
                                        </button>
                                    </div>
                                    <playground-file-editor
                                        id="editor"
                                        project="projekt"
                                        line-numbers
                                        class="h-(--editor-hoehe,16rem) group-data-gross/code:h-auto group-data-gross/code:min-h-0 group-data-gross/code:flex-1"
                                    ></playground-file-editor>
                                </div>
                                <div class="mt-4 flex min-h-11 flex-none flex-wrap items-center justify-between gap-x-6 gap-y-3 text-md">
                                    <p data-status aria-live="polite" class="text-muted">Du kannst den Code direkt ändern und in diesem Browser speichern.</p>
                                    <div class="flex flex-wrap gap-3">
                                        <button type="button" data-loeschen hidden class="knopf">
                                            <svg aria-hidden="true" class="size-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                                                <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" />
                                            </svg>
                                            Änderungen löschen
                                        </button>
                                        <button type="button" data-speichern class="knopf knopf-haupt">Speichern</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section id="merken" class="scroll-mt-(--anker)">
                        <h2 class="mb-6 text-3xl font-medium tracking-tight">Merken</h2>
                        <ul class="border-t border-line">
                            <li class="flex flex-wrap gap-x-8 gap-y-1 border-b border-line py-5">
                              <!--TODO: Merksätze und Begründungen anpassen-->
                                <span class="flex-1 basis-56 text-lg">[Merksatz 1]</span>
                                <span class="flex-2 basis-80 text-pretty text-muted">[Kurze Begründung]</span>
                            </li>
                            <li class="flex flex-wrap gap-x-8 gap-y-1 border-b border-line py-5">
                                <span class="flex-1 basis-56 text-lg">[Merksatz 2]</span>
                                <span class="flex-2 basis-80 text-pretty text-muted">[Kurze Begründung]</span>
                            </li>
                            <li class="flex flex-wrap gap-x-8 gap-y-1 border-b border-line py-5">
                                <span class="flex-1 basis-56 text-lg">[Merksatz 3]</span>
                                <span class="flex-2 basis-80 text-pretty text-muted">[Kurze Begründung]</span>
                            </li>
                        </ul>
                    </section>
                </div>
            </div>
        </main>
        `;
  }
}
