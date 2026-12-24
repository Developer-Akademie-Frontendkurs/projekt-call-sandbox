/**
 * Lässt sich das Codefenster auf die ganze Fenstergröße bringen. Die Seite dahinter behält ihre Höhe
 * und ist solange nicht bedienbar. Das Aussehen steuert das Attribut data-gross.
 */
export function initCodefenster(signal?: AbortSignal): void {
    const fenster = document.querySelector<HTMLElement>('[data-codefenster]');
    const knopf = fenster?.querySelector<HTMLButtonElement>('[data-vergroessern]');
    const platzhalter = fenster?.parentElement;
    if (!fenster || !knopf || !platzhalter) return;

    let gesperrt: HTMLElement[] = [];

    const setzeGross = (gross: boolean): void => {
        platzhalter.style.minHeight = gross ? `${String(fenster.offsetHeight)}px` : '';
        fenster.toggleAttribute('data-gross', gross);
        document.documentElement.classList.toggle('overflow-hidden', gross);
        knopf.setAttribute('aria-expanded', String(gross));

        for (const element of gesperrt) element.inert = false;
        gesperrt = gross ? umgebung(fenster) : [];
        for (const element of gesperrt) element.inert = true;
    };

    knopf.addEventListener('click', () => {
        setzeGross(!fenster.hasAttribute('data-gross'));
    });

    // Hat der Editor Escape schon selbst verwendet, etwa für die Suche, bleibt das Fenster groß
    addEventListener(
        'keydown',
        (event) => {
            if (event.key !== 'Escape' || event.defaultPrevented || !fenster.hasAttribute('data-gross')) return;
            setzeGross(false);
            knopf.focus();
        },
        { ...(signal && { signal }) },
    );

    // Verlässt man die Seite mit großem Fenster, darf die nächste Seite nicht gesperrt bleiben
    signal?.addEventListener('abort', () => {
        if (fenster.hasAttribute('data-gross')) setzeGross(false);
    });
}

/** Alles auf der Seite, was nicht zum Element selbst gehört und noch bedienbar ist. */
function umgebung(element: HTMLElement): HTMLElement[] {
    const andere: HTMLElement[] = [];
    for (let ebene: HTMLElement = element; ebene !== document.body && ebene.parentElement; ebene = ebene.parentElement) {
        for (const nachbar of ebene.parentElement.children) {
            if (nachbar !== ebene && nachbar instanceof HTMLElement && !nachbar.inert) andere.push(nachbar);
        }
    }
    return andere;
}
