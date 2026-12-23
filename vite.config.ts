import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

const root = resolve(import.meta.dirname, 'src');

export default defineConfig({
	plugins: [tailwindcss()],
	root,
	envDir: '..',
	publicDir: '../public',
	build: {
		outDir: '../dist',
		emptyOutDir: true,
		rolldownOptions: {
			input: [
				resolve(root, 'index.html'), // jede neue Seite hier einfügen
			],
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
