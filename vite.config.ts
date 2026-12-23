import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

const root = resolve(import.meta.dirname, 'src');

// Jeder Ordner in src/themen wird automatisch eine Seite. Ordner mit _ am Anfang
// (wie _vorlage) sind nur im Dev-Server erreichbar und kommen nicht in den Build.
const themen = readdirSync(resolve(root, 'themen'), { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('_'))
    .map((entry) => [entry.name, resolve(root, 'themen', entry.name, 'index.html')]);

export default defineConfig({
    plugins: [
        tailwindcss(),
        {
            // Vite erkennt den Worker von playground-elements nur, wenn die URL direkt in new Worker() steht.
            // Ohne diese Anpassung fehlt dem Worker im Build eine Datei, und die Beispiele laufen nicht.
            name: 'playground-worker',
            enforce: 'pre',
            transform(code, id) {
                if (!id.includes('playground-elements/playground-project.js')) return;
                return code.replace('new Worker(typescriptWorkerScriptUrl, {', "new Worker(new URL('./playground-typescript-worker.js', import.meta.url), {");
            },
        },
    ],
    root,
    envDir: '..',
    publicDir: '../public',
    worker: { format: 'es' },
    optimizeDeps: { exclude: ['playground-elements'] },
    build: {
        outDir: '../dist',
        emptyOutDir: true,
        rolldownOptions: {
            input: {
                index: resolve(root, 'index.html'),
                ...Object.fromEntries(themen),
            },
            output: {
                entryFileNames: `assets/[name].js`,
                assetFileNames: `assets/[name].[ext]`,
            },
        },
    },
    server: {
        open: true,
    },
});
