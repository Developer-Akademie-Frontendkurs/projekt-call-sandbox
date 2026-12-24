import { readdirSync } from 'node:fs';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    plugins: [
        tailwindcss(),
        {
            name: 'playground-worker',
            enforce: 'pre',
            transform(code, id) {
                if (!id.includes('playground-elements/playground-project.js')) return;
                return code.replace('new Worker(typescriptWorkerScriptUrl, {', "new Worker(new URL('./playground-typescript-worker.js', import.meta.url), {");
            },
        },
    ],
    root: 'src',
    envDir: '..',
    publicDir: '../public',
    worker: { format: 'es' },
    optimizeDeps: { exclude: ['playground-elements'] },
    build: {
        outDir: '../dist',
        emptyOutDir: true,
        rolldownOptions: {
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
