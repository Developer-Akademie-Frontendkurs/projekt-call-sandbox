/** Theme-Umschalter. Das Setzen beim Laden übernimmt das kleine Skript im <head> der Seiten. */
export function initTheme(): void {
    const root = document.documentElement;
    const toggle = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
    if (!toggle) return;

    const updateLabel = (): void => {
        toggle.setAttribute('aria-label', root.classList.contains('dark') ? 'Zum hellen Theme wechseln' : 'Zum dunklen Theme wechseln');
    };

    toggle.addEventListener('click', () => {
        const isDark = root.classList.toggle('dark');
        try {
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        } catch {
            // Ohne Speicher gilt die Wahl nur bis zum nächsten Seitenwechsel
        }
        updateLabel();
    });

    updateLabel();
}
