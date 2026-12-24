import { Router } from './router/router';
import { Route } from './router/router.interface';
import { initTheme } from './shared/theme';
import { HomeView } from './views/HomeView/Home';
import { XssView } from './views/XssView/Xss';
import { VorlageView } from './views/_VorlageView/Vorlage';

initTheme();

const routes: Route[] = [
    {
        path: '/',
        kind: 'static',
        view: HomeView,
    },
    {
        path: '/xss',
        kind: 'static',
        view: XssView,
    },
];

// Die Vorlage ist nur im Dev-Server erreichbar und kommt nicht in den Build
if (import.meta.env.DEV) {
    routes.push({
        path: '/_vorlage',
        kind: 'static',
        view: VorlageView,
    });
}

const router = new Router(routes);
await router.init();
