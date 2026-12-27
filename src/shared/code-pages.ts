import code_pages from '../data/code-pages.json' with { type: 'json' };
import type { codePage } from './code-pages.types';

/** Liefert den Eintrag aus code-pages.json, dessen `path` zur Route der Themenseite gehört. */
export function getCodePage(path: string): codePage {
  const page = code_pages.find((entry) => entry.path === path);
  if (!page) throw new Error(`In code-pages.json fehlt der Eintrag mit path "${path}"`);
  return page;
}
