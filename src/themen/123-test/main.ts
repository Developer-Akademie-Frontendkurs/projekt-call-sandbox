import { zeigeBeispiel } from '../../shared/beispiel';
import { initInhaltsverzeichnis } from '../../shared/inhaltsverzeichnis';
import { initTheme } from '../../shared/theme';

// Diese Dateien laufen als Beispiel und erscheinen bearbeitbar unter „Im Code“.
import html from './demo.html?raw';
import js from './script.js?raw';

initTheme();
initInhaltsverzeichnis();
zeigeBeispiel({ 'demo.html': html, 'script.js': js });
