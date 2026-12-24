/** Hält das Inhaltsverzeichnis einer Themenseite aktuell und passt es an die Höhe des Kopfbereichs an. */
export function initInhaltsverzeichnis(signal?: AbortSignal): void {
    const kopf = document.querySelector<HTMLElement>('[data-kopf]');
    const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-inhalt-nav] a')];
    const sections = links.map((link) => document.getElementById(link.hash.slice(1)));

    /** Markiert den Abschnitt, der gerade gelesen wird. */
    const update = (): void => {
        const isAtEnd = scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
        const lastPassed = sections.findLastIndex((section) => {
            if (!section) return false;
            const offset = Number.parseFloat(getComputedStyle(section).scrollMarginTop);
            return section.getBoundingClientRect().top < offset + 112;
        });
        const active = isAtEnd ? links.length - 1 : Math.max(lastPassed, 0);

        links.forEach((link, index) => {
            if (index === active) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        });
    };

    // Lange Titel machen den Kopfbereich höher. Verzeichnis und Sprungziele richten sich danach.
    if (kopf) {
        const beobachter = new ResizeObserver(() => {
            document.documentElement.style.setProperty('--kopf-hoehe', `${String(kopf.offsetHeight)}px`);
            update();
        });
        beobachter.observe(kopf);
        signal?.addEventListener('abort', () => {
            beobachter.disconnect();
        });
    }

    addEventListener('scroll', update, { passive: true, ...(signal && { signal }) });
    update();
}
