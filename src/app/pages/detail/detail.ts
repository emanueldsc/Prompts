import {isPlatformBrowser} from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  PLATFORM_ID,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {toSignal} from '@angular/core/rxjs-interop';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {Title} from '@angular/platform-browser';
import {Subscription} from 'rxjs';
import {PROMPT_COMMANDS, buildYamlSource} from '../../data/prompts';
import {PromptCommand} from '../../models/prompt-command';
import {ClipboardToast} from '../../services/clipboard-toast';
import {SiteHeader} from '../../components/site-header';
import {SiteFooter} from '../../components/site-footer';
import {CopyToast} from '../../components/copy-toast';

@Component({
  selector: 'app-detail',
  imports: [ReactiveFormsModule, RouterLink, SiteHeader, SiteFooter, CopyToast],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="min-h-screen flex flex-col">
      <app-site-header [isDetail]="true" />

      <main id="topo" class="flex-1">
        @if (command(); as cmd) {
          <div class="max-w-6xl mx-auto px-gutter-lg pt-8 pb-16 md:pt-12 md:pb-20 flex flex-col gap-gutter-xl">
            <!-- Contextual Back Bar -->
            <div class="flex flex-wrap items-center justify-between gap-gutter-md">
              <a
                routerLink="/"
                class="inline-flex items-center gap-gutter-xs px-4 py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-label-lg hover:bg-light-surface-container transition-colors duration-state-change whitespace-nowrap"
              >
                <span class="material-symbols-outlined text-body-lg" aria-hidden="true">arrow_back</span>
                <span>Voltar ao diretório</span>
              </a>

              <div class="inline-flex items-center gap-gutter-sm px-3.5 py-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant/80">
                <span class="material-symbols-outlined text-body-md text-light-secondary" aria-hidden="true">description</span>
                <span class="font-mono text-mono-sm text-light-on-surface-variant">prompts/{{ cmd.slug }}.md</span>
              </div>
            </div>

            <!-- Entity Header -->
            <section class="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg pb-8 border-b border-light-outline-variant/70">
              <div class="flex flex-col gap-gutter-md max-w-3xl">
                <div class="flex flex-wrap items-center gap-gutter-sm">
                  <span class="inline-flex items-center px-3.5 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-primary font-mono text-mono-md whitespace-nowrap">
                    {{ cmd.command }}
                  </span>
                  <span class="px-3 py-1 rounded-full bg-light-surface-variant text-light-on-surface-variant font-body text-label-sm whitespace-nowrap">
                    {{ cmd.detailCategoryLabel ?? cmd.categoryLabel }}
                  </span>
                  <span class="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-body text-label-sm whitespace-nowrap">
                    {{ cmd.detailTool ?? cmd.tool }}
                  </span>
                </div>

                <h1 class="font-headline text-headline-lg-mobile md:text-display-lg text-light-on-surface text-balance">
                  {{ cmd.detailTitle }}
                </h1>

                <p class="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                  {{ cmd.detailSummary }}
                </p>
              </div>

              <div class="flex flex-wrap items-center gap-gutter-sm shrink-0">
                <button
                  type="button"
                  (click)="copyFullPrompt()"
                  class="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap cursor-pointer"
                >
                  <span class="material-symbols-outlined text-title-md" aria-hidden="true">content_copy</span>
                  <span>Copiar prompt completo</span>
                </button>

                <button
                  type="button"
                  (click)="copyTrigger()"
                  class="inline-flex items-center justify-center gap-gutter-xs px-5 py-3 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-mono text-mono-md hover:bg-light-surface-container transition-colors duration-state-change ease-state-change whitespace-nowrap cursor-pointer"
                >
                  <span>{{ cmd.command }}</span>
                </button>
              </div>
            </section>

            <!-- Main Detail Workspace Grid -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
              <!-- Left Column: Prompt Preview & YAML Frontmatter -->
              <div class="lg:col-span-8 flex flex-col gap-gutter-lg">
                <!-- Prompt Preview Card -->
                <section class="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
                  <header class="flex flex-wrap items-center justify-between gap-gutter-sm">
                    <div class="flex items-center gap-gutter-sm">
                      <span class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface-container-low text-light-secondary shrink-0">
                        <span class="material-symbols-outlined text-body-lg" aria-hidden="true">code</span>
                      </span>
                      <div>
                        <h2 class="font-body text-title-md text-light-on-surface">Prompt estruturado</h2>
                        <p class="font-body text-label-sm text-light-on-surface-variant">
                          Preencha as variáveis ao lado ou copie direto com os colchetes
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      (click)="copyFullPrompt()"
                      class="inline-flex items-center gap-gutter-xs px-4 py-2 rounded-full bg-light-secondary text-light-on-secondary font-body text-label-lg hover:bg-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap cursor-pointer"
                    >
                      <span class="material-symbols-outlined text-body-lg" aria-hidden="true">content_copy</span>
                      <span>Copiar</span>
                    </button>
                  </header>

                  <div class="rounded-md bg-light-surface-container-low border border-light-outline-variant/70 p-gutter-lg">
                    <pre class="font-mono text-mono-md text-light-on-surface whitespace-pre-wrap break-words leading-relaxed"><code>{{ livePrompt() }}</code></pre>
                  </div>
                </section>

                <!-- Markdown + YAML Source Card -->
                <section
                  id="yaml-fonte"
                  class="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
                >
                  <header class="flex flex-wrap items-center justify-between gap-gutter-sm">
                    <div class="flex items-center gap-gutter-sm">
                      <span class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface-container-low text-light-primary shrink-0">
                        <span class="material-symbols-outlined text-body-lg" aria-hidden="true">markdown</span>
                      </span>
                      <div>
                        <h2 class="font-body text-title-md text-light-on-surface">Arquivo Markdown + YAML</h2>
                        <p class="font-body text-label-sm text-light-on-surface-variant">
                          Estrutura salva no repositório para o build do GitHub Pages
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      (click)="copyYaml()"
                      class="inline-flex items-center gap-gutter-xs px-4 py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-label-lg hover:bg-light-surface-container transition-colors duration-state-change ease-state-change whitespace-nowrap cursor-pointer"
                    >
                      <span class="material-symbols-outlined text-body-lg" aria-hidden="true">content_copy</span>
                      <span>Copiar YAML + MD</span>
                    </button>
                  </header>

                  <div class="rounded-md bg-light-on-surface/95 text-light-surface p-gutter-md border border-light-outline-variant/40">
                    <pre class="font-mono text-mono-sm text-light-surface whitespace-pre-wrap break-words leading-relaxed"><code>{{ yamlSource() }}</code></pre>
                  </div>
                </section>
              </div>

              <!-- Right Column: Quick Variable Customizer & Tips -->
              <aside class="lg:col-span-4 flex flex-col gap-gutter-lg">
                <!-- Variable Customizer -->
                <section class="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
                  <div class="flex items-center justify-between gap-gutter-sm">
                    <h2 class="font-body text-title-md text-light-on-surface">Adaptar variáveis</h2>
                    <button
                      type="button"
                      (click)="resetVariables()"
                      class="font-body text-label-sm text-light-secondary hover:underline cursor-pointer"
                    >
                      <span>Restaurar</span>
                    </button>
                  </div>

                  <form [formGroup]="varsForm" class="flex flex-col gap-gutter-md">
                    @for (field of cmd.variables; track currentSlug() + '-' + field.key) {
                      <label class="flex flex-col gap-gutter-xs">
                        <span class="font-body text-label-sm text-light-on-surface-variant">
                          {{ field.label }}
                        </span>
                        <input
                          type="text"
                          [formControlName]="field.key"
                          [placeholder]="field.placeholder"
                          class="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                        />
                      </label>
                    }
                  </form>
                </section>

                <!-- Quick Usage Tips -->
                <section class="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
                  <div class="flex items-center gap-gutter-sm">
                    <span class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-tertiary-container text-light-on-tertiary-container shrink-0">
                      <span class="material-symbols-outlined text-body-lg" aria-hidden="true">tips_and_updates</span>
                    </span>
                    <h2 class="font-body text-title-md text-light-on-surface">Dicas para melhor resultado</h2>
                  </div>

                  <ul class="flex flex-col gap-gutter-sm">
                    @for (tip of cmd.tips; track tip) {
                      <li class="flex items-start gap-gutter-sm">
                        <span class="material-symbols-outlined text-body-lg text-light-secondary mt-0.5 shrink-0" aria-hidden="true">
                          check_circle
                        </span>
                        <span class="font-body text-body-md text-light-on-surface-variant text-pretty">
                          {{ tip }}
                        </span>
                      </li>
                    }
                  </ul>
                </section>
              </aside>
            </div>

            <!-- Related Commands -->
            <section class="pt-4 flex flex-col gap-gutter-md">
              <div class="flex items-center justify-between gap-gutter-md">
                <h2 class="font-body text-headline-md text-light-on-surface">
                  {{ relatedHeading() }}
                </h2>
                <a
                  routerLink="/"
                  fragment="comandos"
                  class="inline-flex items-center gap-gutter-xs font-body text-label-lg text-light-primary hover:underline whitespace-nowrap"
                >
                  <span>Ver todos</span>
                  <span class="material-symbols-outlined text-body-lg" aria-hidden="true">arrow_forward</span>
                </a>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
                @for (rel of relatedCommands(); track rel.slug) {
                  <article class="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md h-full hover:border-light-primary/50 transition-colors duration-state-change">
                    <div class="flex flex-col gap-gutter-sm">
                      <div class="flex items-center justify-between gap-gutter-sm">
                        <a
                          [routerLink]="['/comando', rel.slug]"
                          class="inline-flex items-center px-3 py-1 rounded-full bg-light-surface-container-low text-light-primary font-mono text-mono-md whitespace-nowrap hover:bg-light-surface-container transition-colors duration-state-change"
                        >
                          {{ rel.command }}
                        </a>
                        <span class="font-body text-label-sm text-light-on-surface-variant whitespace-nowrap">
                          {{ rel.shortLabel }}
                        </span>
                      </div>
                      <h3 class="font-body text-title-md text-light-on-surface">
                        <a
                          [routerLink]="['/comando', rel.slug]"
                          class="hover:text-light-primary transition-colors duration-state-change"
                        >
                          {{ rel.detailTitle }}
                        </a>
                      </h3>
                      <p class="font-body text-body-md text-light-on-surface-variant text-pretty">
                        {{ rel.yamlSummary }}
                      </p>
                    </div>
                    <button
                      type="button"
                      (click)="quickCopyRelated(rel)"
                      class="inline-flex items-center justify-center gap-gutter-xs px-4 py-2 rounded-full bg-light-surface-container-low text-light-on-surface font-body text-label-lg hover:bg-light-surface-container transition-colors duration-state-change w-fit whitespace-nowrap cursor-pointer"
                    >
                      <span class="material-symbols-outlined text-body-lg" aria-hidden="true">content_copy</span>
                      <span>Copiar {{ rel.command }}</span>
                    </button>
                  </article>
                }
              </div>
            </section>
          </div>
        } @else {
          <div class="max-w-3xl mx-auto px-gutter-lg py-20">
            <div class="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
              <span class="material-symbols-outlined text-headline-lg text-light-on-surface-variant" aria-hidden="true">
                search_off
              </span>
              <h1 class="font-headline text-headline-lg-mobile text-light-on-surface">Comando não encontrado</h1>
              <p class="font-body text-body-md text-light-on-surface-variant">
                Não encontramos esse comando no diretório. Volte para explorar todos os prompts disponíveis.
              </p>
              <a
                routerLink="/"
                class="inline-flex items-center gap-gutter-xs px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
              >
                <span class="material-symbols-outlined text-body-lg" aria-hidden="true">arrow_back</span>
                <span>Voltar ao diretório</span>
              </a>
            </div>
          </div>
        }
      </main>

      <app-site-footer />
      <app-copy-toast />
    </div>
  `,
})
export class DetailPage implements OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly title = inject(Title);
  private readonly clipboard = inject(ClipboardToast);
  private readonly platformId = inject(PLATFORM_ID);

  private readonly paramMap = toSignal(this.route.paramMap);
  private formSub: Subscription | null = null;

  varsForm = new FormGroup<Record<string, FormControl<string>>>({});
  readonly formValues = signal<Record<string, string>>({});

  readonly command = computed<PromptCommand | undefined>(() => {
    const slug = this.paramMap()?.get('slug');
    return PROMPT_COMMANDS.find((c) => c.slug === slug);
  });

  readonly currentSlug = computed(() => this.command()?.slug ?? '');

  readonly relatedHeading = computed(() => {
    const slug = this.command()?.slug;
    if (slug === 'brandkit' || slug === 'bilboard' || slug === 'packshot' || slug === 'adshot') {
      return 'Outros comandos visuais';
    }
    return 'Outros comandos relacionados';
  });

  readonly relatedCommands = computed<PromptCommand[]>(() => {
    const cmd = this.command();
    if (!cmd) {
      return [];
    }
    return cmd.relatedSlugs
      .map((slug) => PROMPT_COMMANDS.find((c) => c.slug === slug))
      .filter((c): c is PromptCommand => Boolean(c));
  });

  readonly livePrompt = computed(() => {
    const cmd = this.command();
    if (!cmd) {
      return '';
    }
    const values = this.formValues();
    let result = cmd.detailTemplate;
    for (const variable of cmd.variables) {
      const entered = (values[variable.key] ?? '').trim();
      const replacement = entered.length > 0 ? entered : variable.defaultToken;
      result = result.replaceAll(`{{${variable.key}}}`, replacement);
    }
    return result;
  });

  readonly yamlSource = computed(() => {
    const cmd = this.command();
    return cmd ? buildYamlSource(cmd) : '';
  });

  constructor() {
    effect(() => {
      const cmd = this.command();
      this.formSub?.unsubscribe();

      if (!cmd) {
        this.title.setTitle('Comando não encontrado — Promptário');
        return;
      }

      this.title.setTitle(`Detalhe do Comando (${cmd.command}) — Promptário`);

      const controls: Record<string, FormControl<string>> = {};
      const initial: Record<string, string> = {};
      for (const variable of cmd.variables) {
        controls[variable.key] = new FormControl<string>('', {nonNullable: true});
        initial[variable.key] = '';
      }

      this.varsForm = new FormGroup(controls);
      this.formValues.set(initial);

      this.formSub = this.varsForm.valueChanges.subscribe((raw) => {
        const next: Record<string, string> = {};
        for (const variable of cmd.variables) {
          next[variable.key] = raw[variable.key] ?? '';
        }
        this.formValues.set(next);
      });

      if (isPlatformBrowser(this.platformId)) {
        window.scrollTo({top: 0, behavior: 'auto'});
      }
    });
  }

  resetVariables(): void {
    const cmd = this.command();
    if (!cmd) {
      return;
    }
    const empty: Record<string, string> = {};
    for (const variable of cmd.variables) {
      empty[variable.key] = '';
    }
    this.varsForm.reset(empty);
    this.formValues.set(empty);
  }

  async copyFullPrompt(): Promise<void> {
    const cmd = this.command();
    if (!cmd) {
      return;
    }
    await this.clipboard.copyText(this.livePrompt(), `Prompt ${cmd.command} copiado!`);
  }

  async copyTrigger(): Promise<void> {
    const cmd = this.command();
    if (!cmd) {
      return;
    }
    await this.clipboard.copyText(cmd.command, `Gatilho ${cmd.command} copiado!`);
  }

  async copyYaml(): Promise<void> {
    const cmd = this.command();
    if (!cmd) {
      return;
    }
    await this.clipboard.copyText(this.yamlSource(), `Arquivo ${cmd.slug}.md copiado!`);
  }

  async quickCopyRelated(related: PromptCommand): Promise<void> {
    await this.clipboard.copyText(related.command, `Comando ${related.command} copiado!`);
  }

  ngOnDestroy(): void {
    this.formSub?.unsubscribe();
  }
}
