import { codePage } from '../../shared/code-pages.types';

export function codePageHtml(codePage: codePage): string {
  return /*html*/ `
    <a
    href="/${codePage.path}"
      class="group/zeile flex flex-wrap items-baseline gap-x-6 gap-y-2 border-b border-line py-4.5 transition-colors duration-200 group-hover/liste:text-muted hover:text-accent"
      data-link
      >
      <span class="w-18 shrink-0 text-lg text-accent tabular-nums">${codePage.nr}</span>
      <span class="flex min-w-0 flex-1 basis-56 flex-col gap-2 transition-transform duration-300 group-hover/zeile:translate-x-4">
        <span class="text-2xl font-light tracking-tight md:text-4xl">${codePage.title}</span>
        <span class="flex flex-wrap gap-x-6 text-md text-muted tabular-nums">
          <span>Erstellt am ${codePage.created_at}</span>
          <span>Zuletzt geändert am ${codePage.updated_at}</span>
        </span>
      </span>
      <span class="basis-90 text-lg text-muted">${codePage.short_description}</span>
      <svg aria-hidden="true" class="hidden size-6 shrink-0 self-center stroke-accent md:block" viewBox="0 0 24 24" fill="none" stroke-width="1.25">
          <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </a>
  `;
}
