import AbstractView from '../AbstractView';
import code_pages from '../../data/code-pages.json' with { type: 'json' };
import { codePageHtml } from './templates';

export class HomeView extends AbstractView {
  constructor() {
    super();
    this.setTitle('Home');
  }

  afterRender(): void {
    this.renderCodePages();
  }

  renderCodePages(): void {
    for (let codePageIndex = 0; codePageIndex <= code_pages.length; codePageIndex++) {
      const tocContainer = document.getElementById('toc');
      const codePage = code_pages[codePageIndex];
      console.log(codePage);
      if (tocContainer && codePage) {
        tocContainer.innerHTML += codePageHtml(codePage);
      }
    }
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async getHtml(): Promise<string> {
    return /*html*/ `
      <main class="mx-auto w-full max-w-7xl flex-1 px-6 pt-24 pb-32">
        <div class="mb-24 flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
          <h1 class="max-w-3xl flex-1 basis-80 text-4xl leading-none font-light tracking-tighter text-balance md:text-7xl">Software Development, einfach gezeigt.</h1>
          <p class="basis-80 text-pretty text-muted">
              Jede Unterseite greift einen Aspekt zu einem spezifischen Development-Thema auf und zeigt ihn an einem kleinen Beispiel.
          </p>
        </div>

        <nav id="toc" aria-label="Inhaltsverzeichnis" class="group/liste border-t border-accent"></nav>
      </main>
    `;
  }
}
