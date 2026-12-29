import {isPlatformBrowser} from '@angular/common';
import {ChangeDetectionStrategy, Component, PLATFORM_ID, inject} from '@angular/core';

@Component({
  selector: 'app-site-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="border-t border-light-outline-variant/60 bg-light-surface">
      <div class="max-w-6xl mx-auto px-gutter-lg pt-gutter-lg pb-24 flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
        <p class="font-body text-body-md text-light-on-surface-variant">
          Promptário · Diretório aberto de comandos <span class="font-mono text-mono-sm text-light-primary">/prompt</span> para GitHub Pages.
        </p>
        <button
          type="button"
          (click)="scrollToTop()"
          class="inline-flex items-center gap-gutter-xs font-body text-label-lg text-light-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Voltar ao topo</span>
          <span class="material-symbols-outlined text-body-lg" aria-hidden="true">arrow_upward</span>
        </button>
      </div>
    </footer>
  `,
})
export class SiteFooter {
  private readonly platformId = inject(PLATFORM_ID);

  scrollToTop(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  }
}
