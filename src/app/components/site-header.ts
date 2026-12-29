import {ChangeDetectionStrategy, Component, input} from '@angular/core';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="sticky top-0 z-30 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant/60">
      <div class="max-w-6xl mx-auto px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md">
        <a
          routerLink="/"
          fragment="topo"
          class="inline-flex items-center gap-gutter-sm text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-full shrink-0"
        >
          <span class="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-primary text-light-on-primary">
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">auto_awesome</span>
          </span>
          <span class="font-body text-title-md text-light-on-surface tracking-tight whitespace-nowrap">Promptário</span>
        </a>

        <nav aria-label="Navegação principal" class="flex items-center gap-gutter-md md:gap-gutter-lg">
          <a
            routerLink="/"
            fragment="comandos"
            class="font-body text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0"
            [class]="isDetail() ? 'text-light-primary font-medium' : 'text-light-on-surface-variant hover:text-light-primary'"
          >
            Comandos
          </a>
          <a
            routerLink="/"
            fragment="dicas"
            class="font-body text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            Dicas de Prompt
          </a>
          <a
            [routerLink]="isDetail() ? [] : ['/']"
            [fragment]="isDetail() ? 'yaml-fonte' : 'estrutura'"
            class="hidden sm:inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded-full bg-light-surface-container text-light-on-surface-variant font-mono text-mono-sm hover:bg-light-surface-variant transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            <span class="material-symbols-outlined text-body-md" aria-hidden="true">markdown</span>
            <span>YAML + MD</span>
          </a>
        </nav>
      </div>
    </header>
  `,
})
export class SiteHeader {
  readonly isDetail = input<boolean>(false);
}
