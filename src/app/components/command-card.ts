import {isPlatformBrowser} from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  PLATFORM_ID,
  inject,
  input,
  signal,
} from '@angular/core';
import {RouterLink} from '@angular/router';
import {PromptCommand} from '../models/prompt-command';
import {ClipboardToast} from '../services/clipboard-toast';

@Component({
  selector: 'app-command-card',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article
      class="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md hover:border-light-primary/50 transition-colors duration-state-change ease-state-change"
    >
      <header class="flex items-start justify-between gap-gutter-md">
        <div class="flex flex-col gap-gutter-xs min-w-0">
          <div class="flex flex-wrap items-center gap-gutter-sm">
            <a
              [routerLink]="['/comando', item().slug]"
              class="inline-flex items-center px-3 py-1 rounded-full bg-light-surface-container-low text-light-primary font-mono text-mono-md whitespace-nowrap hover:bg-light-surface-container transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              {{ item().command }}
            </a>
            <span class="font-body text-label-sm text-light-on-surface-variant">
              {{ item().tool }}
            </span>
          </div>
          <h2 class="font-body text-title-md text-light-on-surface mt-1">
            <a
              [routerLink]="['/comando', item().slug]"
              class="hover:text-light-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm"
            >
              {{ item().title }}
            </a>
          </h2>
        </div>
        <span class="px-3 py-1 rounded-full bg-light-surface-variant text-light-on-surface-variant font-body text-label-sm shrink-0 whitespace-nowrap">
          {{ item().categoryLabel }}
        </span>
      </header>

      <p class="font-body text-body-md text-light-on-surface-variant text-pretty">
        {{ item().summary }}
      </p>

      @if (expanded()) {
        <div
          [id]="'prompt-panel-' + item().slug"
          class="rounded-md bg-light-surface-container-low border border-light-outline-variant/70 p-gutter-md flex flex-col gap-gutter-sm"
        >
          <div class="flex flex-wrap items-center justify-between gap-gutter-sm">
            <span class="font-mono text-mono-sm text-light-secondary">{{ item().slug }}.md</span>
            <span class="font-body text-label-sm text-light-on-surface-variant">{{ item().fileHint }}</span>
          </div>
          <pre class="font-mono text-mono-sm text-light-on-surface whitespace-pre-wrap break-words leading-relaxed"><code>{{ item().template }}</code></pre>
          <div class="pt-1 flex justify-end">
            <a
              [routerLink]="['/comando', item().slug]"
              class="inline-flex items-center gap-gutter-xs font-body text-label-sm text-light-primary hover:underline"
            >
              <span>Personalizar variáveis e ver YAML</span>
              <span class="material-symbols-outlined text-body-md" aria-hidden="true">arrow_forward</span>
            </a>
          </div>
        </div>
      }

      <footer class="flex flex-wrap items-center justify-between gap-gutter-sm pt-2 border-t border-light-outline-variant/60">
        <div class="flex items-center gap-gutter-xs">
          <button
            type="button"
            [attr.aria-expanded]="expanded()"
            [attr.aria-controls]="'prompt-panel-' + item().slug"
            (click)="togglePrompt()"
            class="inline-flex items-center gap-gutter-xs px-4 py-2 rounded-full bg-light-surface-container-low text-light-on-surface font-body text-label-lg hover:bg-light-surface-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
          >
            <span class="material-symbols-outlined text-body-lg" aria-hidden="true">
              {{ expanded() ? 'expand_less' : 'expand_more' }}
            </span>
            <span>{{ expanded() ? 'Ocultar prompt' : 'Ver prompt' }}</span>
          </button>

          <a
            [routerLink]="['/comando', item().slug]"
            aria-label="Abrir detalhes do comando"
            class="inline-flex items-center justify-center w-9 h-9 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            title="Abrir página de detalhes"
          >
            <span class="material-symbols-outlined text-body-lg" aria-hidden="true">open_in_new</span>
          </a>
        </div>

        <button
          type="button"
          (click)="copyPrompt()"
          class="inline-flex items-center gap-gutter-xs px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
        >
          <span class="material-symbols-outlined text-body-lg" aria-hidden="true">
            {{ copied() ? 'check' : 'content_copy' }}
          </span>
          <span>{{ copied() ? 'Copiado!' : 'Copiar' }}</span>
        </button>
      </footer>
    </article>
  `,
})
export class CommandCard implements OnDestroy {
  private readonly clipboard = inject(ClipboardToast);
  private readonly platformId = inject(PLATFORM_ID);
  private resetTimer: ReturnType<typeof setTimeout> | null = null;

  readonly item = input.required<PromptCommand>();
  readonly expanded = signal<boolean>(false);
  readonly copied = signal<boolean>(false);

  togglePrompt(): void {
    this.expanded.update((prev) => !prev);
  }

  async copyPrompt(): Promise<void> {
    const cmd = this.item();
    await this.clipboard.copyText(
      cmd.template,
      `${cmd.command} copiado para a área de transferência`,
    );

    this.copied.set(true);
    if (this.resetTimer) {
      clearTimeout(this.resetTimer);
    }

    if (isPlatformBrowser(this.platformId)) {
      this.resetTimer = setTimeout(() => {
        this.copied.set(false);
      }, 1800);
    }
  }

  ngOnDestroy(): void {
    if (this.resetTimer) {
      clearTimeout(this.resetTimer);
    }
  }
}
