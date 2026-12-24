import { Match, Params, Route, ViewInstance } from './router.interface';

export class Router {
    private readonly routes: Route[];
    private currentView: ViewInstance | null = null;

    constructor(routes: Route[]) {
        this.routes = routes;
    }

    async init(): Promise<void> {
        window.addEventListener('popstate', (): void => {
            void this.render();
        });
        document.addEventListener('click', (event: MouseEvent): void => {
            void this.handleLinkClick(event);
        });

        await this.render();
    }

    private pathToRegex: (path: string) => RegExp = (path: string): RegExp => new RegExp('^' + path.replace(/\//g, '\\/').replace(/:\w+/g, '([^/]+)') + '$');

    getParams: (match: Match) => Params = (match: Match): Params => {
        const values: string[] = match.result?.slice(1) ?? [];
        const keys: string[] = Array.from(match.route.path.matchAll(/:(\w+)/g)).map((result: RegExpMatchArray): string => result[1]);

        console.log(
            'match Array: ',
            Array.from(match.route.path.matchAll(/:(\w+)/g)).map((result: RegExpMatchArray) => result[1]),
        );

        return Object.fromEntries(
            keys.map((key: string, i: number): [string, string] => {
                return [key, values[i] || ''];
            }),
        );
    };

    async navigateTo(path: string): Promise<void> {
        if (window.location.pathname === path) return;
        window.history.pushState(null, '', path);
        await this.render();
    }

    async render(): Promise<void> {
        const locationPath: string = window.location.pathname;
        const potentialMatches: Match[] = this.getPotentialMatches(locationPath);
        let match: Match | undefined = potentialMatches.find((match: Match): boolean => match.result !== null);

        if (!match) {
            const fallbackRoute: Route | undefined = this.routes[0];
            if (!fallbackRoute) {
                throw new Error('Fehler beim Laden!');
            }
            match = {
                route: fallbackRoute,
                result: [locationPath],
            };
        }

        const contentContainer: HTMLElement | null = document.getElementById('app');
        if (!contentContainer) {
            throw new Error('Fehler beim Laden der Seite');
        }

        const view: ViewInstance = match.route.kind === 'dynamic' ? new match.route.view(this.getParams(match)) : new match.route.view();
        this.currentView?.onDestroy();
        await view.onInit();
        contentContainer.innerHTML = await view.getHtml();
        this.currentView = view;
        view.afterRender();
    }

    private getPotentialMatches(locationPath: string): Match[] {
        return this.routes.map((route: Route): Match => {
            return {
                route,
                result: locationPath.match(this.pathToRegex(route.path)),
            };
        });
    }

    private async handleLinkClick(event: MouseEvent): Promise<void> {
        // closest(), damit auch Klicks auf Elemente innerhalb des Links zählen
        const link: HTMLAnchorElement | null = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[data-link]');
        if (link) {
            event.preventDefault();
            await this.navigateTo(link.pathname);
        }
    }
}
