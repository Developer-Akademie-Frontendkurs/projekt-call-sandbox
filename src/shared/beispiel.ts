/** Verbindet das lauffähige Beispiel einer Themenseite mit seinem bearbeitbaren Code. */
import { PlaygroundFileEditor } from 'playground-elements/playground-file-editor.js';
import { PlaygroundPreview } from 'playground-elements/playground-preview.js';
import { PlaygroundProject } from 'playground-elements/playground-project.js';
import 'playground-elements/playground-tab-bar.js';
import type { ProjectConfig } from 'playground-elements/shared/worker-api.js';
import geist from '@fontsource-variable/geist/files/geist-latin-wght-normal.woff2?inline';
import grundstile from './beispiel.css?raw';
import { initCodefenster } from './codefenster';

/** Dateiname → Inhalt. `demo.html` ist Pflicht, weitere .js- und .css-Dateien werden automatisch eingebunden. */
export type Dateien = Record<string, string> & { 'demo.html': string };

const FARBEN = ['--bg', '--surface', '--ink', '--muted', '--line', '--accent'];

/**
 * Das Beispiel läuft in einem iframe auf einer fremden Domain und kennt unsere Farben nicht.
 * Deshalb reichen wir sie beim Laden und bei jedem Theme-Wechsel weiter.
 */
function farben(): string {
    const root = document.documentElement;
    const style = getComputedStyle(root);
    const scheme = root.classList.contains('dark') ? 'dark' : 'light';
    return [`color-scheme:${scheme}`, ...FARBEN.map((name) => `${name}:${style.getPropertyValue(name).trim()}`)].join(';');
}

/** Läuft im iframe: übernimmt unsere Farben und meldet die Höhe des Inhalts. */
const BRUECKE = [
    "addEventListener('message', (e) => { if (e.source === parent && e.data?.farben) document.documentElement.style.cssText = e.data.farben });",
    "new ResizeObserver(() => parent.postMessage({ beispielHoehe: document.documentElement.offsetHeight }, '*')).observe(document.documentElement);",
].join('');

const HIDE = '<!-- playground-hide -->';
const HIDE_END = '<!-- playground-hide-end -->';

/**
 * Ergänzt demo.html um das Seitengerüst. Alles zwischen HIDE und HIDE_END läuft mit, ist im Editor
 * aber nicht zu sehen. Ohne Zeilenumbrüche, damit die Zeilennummern im Editor stimmen.
 */
function mitGeruest(html: string, weitereDateien: string[]): string {
    const css = weitereDateien.filter((name) => name.endsWith('.css')).map((name) => `<link rel="stylesheet" href="./${name}">`);
    const js = weitereDateien.filter((name) => name.endsWith('.js')).map((name) => `<script type="module" src="./${name}"></script>`);
    const head = `<meta charset="utf-8"><link rel="stylesheet" href="./beispiel.css">${css.join('')}<script>${BRUECKE}</script>`;
    const start = `<!doctype html><html lang="de" style="${farben()}"><head>${head}</head><body>`;
    const end = `${js.join('')}</body></html>`;
    return `${HIDE}${start}${HIDE_END}${html}${HIDE}${end}${HIDE_END}`;
}

const START = new RegExp(`${HIDE}<!doctype html>[^]*?${HIDE_END}`);
const END = new RegExp(`${HIDE}(<script type="module" src="[^"]*"></script>)*</body></html>${HIDE_END}`);

/** Gegenstück zu mitGeruest(), egal ob vor, in oder hinter dem sichtbaren Teil getippt wurde. */
function ohneGeruest(html: string): string {
    return html.replace(START, '').replace(END, '');
}

/** Gespeichert wird pro Seite und nur in diesem Browser. Erst beim Aufruf berechnet, weil die SPA den Pfad wechselt. */
const storageKey = (): string => `sandbox:${location.pathname}`;

function istVollstaendig(value: unknown, namen: string[]): value is Dateien {
    if (typeof value !== 'object' || value === null) return false;
    const dateien = value as Record<string, unknown>;
    return namen.every((name) => typeof dateien[name] === 'string');
}

function ladeStand(namen: string[]): Dateien | null {
    try {
        const stand: unknown = JSON.parse(localStorage.getItem(storageKey()) ?? 'null');
        return istVollstaendig(stand, namen) ? stand : null;
    } catch {
        return null;
    }
}

function speichereStand(stand: Dateien): boolean {
    try {
        localStorage.setItem(storageKey(), JSON.stringify(stand));
        return true;
    } catch {
        return false;
    }
}

function loescheStand(): void {
    try {
        localStorage.removeItem(storageKey());
    } catch {
        // Ohne Speicher gibt es auch nichts zu löschen
    }
}

function finde<T extends Element>(selector: string, type: new () => T): T {
    const element = document.querySelector(selector);
    if (!(element instanceof type)) throw new Error(`Auf der Seite fehlt das Element ${selector}`);
    return element;
}

export function zeigeBeispiel(dateien: Dateien, signal?: AbortSignal): void {
    const projekt = finde('playground-project', PlaygroundProject);
    const vorschau = finde('playground-preview', PlaygroundPreview);
    const editor = finde('playground-file-editor', PlaygroundFileEditor);
    const speichern = finde('[data-speichern]', HTMLButtonElement);
    const loeschen = finde('[data-loeschen]', HTMLButtonElement);
    const status = finde('[data-status]', HTMLElement);

    const namen = Object.keys(dateien);
    const weitere = namen.filter((name) => name !== 'demo.html');
    const original: Dateien = { ...dateien };
    for (const name of namen) original[name] = original[name]?.trim() ?? '';

    const istGleich = (a: Dateien, b: Dateien): boolean => namen.every((name) => a[name] === b[name]);

    const zeigeCode = (stand: Dateien): void => {
        const files: NonNullable<ProjectConfig['files']> = {
            'index.html': { content: mitGeruest(stand['demo.html'], weitere), label: 'demo.html', selected: true },
        };
        for (const name of weitere) files[name] = { content: stand[name] ?? '' };
        // Als Letztes, denn der Editor öffnet die erste Datei
        files['beispiel.css'] = {
            content: `@font-face{font-family:Geist;font-weight:100 900;src:url(${geist}) format("woff2")}\n${grundstile}`,
            hidden: true,
        };
        projekt.config = { files };
    };

    const leseEditor = (): Dateien | null => {
        const files = projekt.config?.files;
        const html = files?.['index.html'];
        if (!files || !html) return null;
        const stand: Dateien = { 'demo.html': ohneGeruest(html.content) };
        for (const name of weitere) stand[name] = files[name]?.content ?? '';
        return stand;
    };

    const zeigeStatus = (): void => {
        const stand = leseEditor();
        if (!stand) return;
        const gespeichert = ladeStand(namen);
        const istOffen = !istGleich(stand, gespeichert ?? original);
        loeschen.hidden = !gespeichert && !istOffen;
        if (istOffen) status.textContent = 'Du hast Änderungen, die noch nicht gespeichert sind.';
        else if (gespeichert) status.textContent = 'Deine Änderungen sind in diesem Browser gespeichert.';
        else status.textContent = 'Du kannst den Code direkt ändern und in diesem Browser speichern.';
    };

    // Wird nach jeder Änderung ausgelöst, sobald kurz nicht getippt wurde
    projekt.addEventListener('compileStart', zeigeStatus);

    speichern.addEventListener('click', () => {
        const stand = leseEditor();
        if (!stand) return;
        if (istGleich(stand, original)) loescheStand();
        else if (!speichereStand(stand)) {
            status.textContent = 'Speichern ist in diesem Browser nicht möglich.';
            return;
        }
        zeigeStatus();
    });

    loeschen.addEventListener('click', () => {
        if (!confirm('Deine Änderungen löschen und das Original laden?')) return;
        loescheStand();
        zeigeCode(original);
    });

    // Der Editor wird so hoch wie die längste Datei
    const zeilen = Math.max(...namen.map((name) => original[name]?.split('\n').length ?? 0));
    editor.style.setProperty('--editor-hoehe', `${String(Math.min(Math.max(zeilen, 6), 24) * 24 + 56)}px`);
    initCodefenster(signal);

    const sendeFarben = (): void => {
        vorschau.iframe?.contentWindow?.postMessage({ farben: farben() }, '*');
    };
    const themeBeobachter = new MutationObserver(sendeFarben);
    themeBeobachter.observe(document.documentElement, { attributeFilter: ['class'] });
    signal?.addEventListener('abort', () => {
        themeBeobachter.disconnect();
    });

    addEventListener(
        'message',
        (event: MessageEvent<{ beispielHoehe?: unknown } | null>) => {
            const hoehe = event.data?.beispielHoehe;
            if (typeof hoehe !== 'number' || !Number.isFinite(hoehe) || event.source !== vorschau.iframe?.contentWindow) return;
            vorschau.style.height = `${String(Math.min(Math.max(hoehe, 96), 800))}px`;
            sendeFarben();
        },
        { ...(signal && { signal }) },
    );

    zeigeCode(ladeStand(namen) ?? original);
}
