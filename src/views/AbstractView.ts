export default class {
    params: Record<string, string>;
    /** Wird beim Verlassen der View abgebrochen und entfernt damit alle Listener, die das Signal nutzen. */
    protected readonly abort = new AbortController();

    constructor(params: Record<string, string> = {}) {
        this.params = params;
    }

    setTitle(title: string): void {
        document.title = title;
    }

    async onInit(): Promise<void> {}

    // eslint-disable-next-line @typescript-eslint/require-await
    async getHtml(): Promise<string> {
        return ``;
    }

    /** Läuft, sobald das HTML der View im DOM steht. */
    afterRender(): void {}

    onDestroy(): void {
        this.abort.abort();
    }
}
