import AbstractView from '../AbstractView';
import code_blocks from '../../data/code_blocks.json' with { type: 'json' };
import { codeBlockTemplate } from './templates';

export class HomeView extends AbstractView {
  constructor() {
    super();
    this.setTitle('Home');
  }

  afterRender(): void {
    this.renderCodeBlocks();
  }

  renderCodeBlocks(): void {
    for (let codeBlockIndex = 0; codeBlockIndex <= code_blocks.length; codeBlockIndex++) {
      const tocContainer = document.getElementById('toc');
      const codeBlock = code_blocks[codeBlockIndex];
      console.log(codeBlock);
      if (tocContainer && codeBlock) {
        tocContainer.innerHTML += codeBlockTemplate(codeBlock);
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

        <nav id="toc" aria-label="Inhaltsverzeichnis" class="group/liste border-t border-accent">
        <!-- START table of contents entry -->
          <a
            href="/xss"
            class="group/zeile flex flex-wrap items-baseline gap-x-6 gap-y-2 border-b border-line py-4.5 transition-colors duration-200 group-hover/liste:text-muted hover:text-accent"
            data-link
            >
            <span class="w-18 shrink-0 text-lg text-accent tabular-nums">01</span>
            <span class="flex min-w-0 flex-1 basis-56 flex-col gap-2 transition-transform duration-300 group-hover/zeile:translate-x-4">
              <span class="text-2xl font-light tracking-tight md:text-4xl">XSS - Cross-Site Scripting</span>
              <span class="flex flex-wrap gap-x-6 text-md text-muted tabular-nums">
                <span>Erstellt am 23.12.2026</span>
                <span>Zuletzt geändert am 23.12.2026</span>
              </span>
            </span>
            <span class="basis-90 text-lg text-muted">XSS (Cross-Site Scripting) ist eine Sicherheitslücke, bei der Angreifer schädlichen Code in eine Website einschleusen können.</span>
            <svg aria-hidden="true" class="hidden size-6 shrink-0 self-center stroke-accent md:block" viewBox="0 0 24 24" fill="none" stroke-width="1.25">
                <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
          <!-- END table of contents entry -->
        </nav>
      </main>
    `;
  }
}
