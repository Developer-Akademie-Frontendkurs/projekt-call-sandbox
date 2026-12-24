import { Router } from './router/router';
import { Route } from './router/router.interface';
import { initTheme } from './shared/theme';
import { HomeView } from './views/HomeView/Home';
import { XssView } from './views/XssView/Xss';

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

const router = new Router(routes);
await router.init();
