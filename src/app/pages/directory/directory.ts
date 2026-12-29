import {ChangeDetectionStrategy, Component, computed, inject, signal} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {toSignal} from '@angular/core/rxjs-interop';
import {Title} from '@angular/platform-browser';
import {CATEGORY_OPTIONS, PROMPT_COMMANDS, WRITING_PILLARS} from '../../data/prompts';
import {PromptCategory} from '../../models/prompt-command';
import {SiteHeader} from '../../components/site-header';
import {SiteFooter} from '../../components/site-footer';
import {CommandCard} from '../../components/command-card';
import {CopyToast} from '../../components/copy-toast';

@Component({
  selector: 'app-directory',
  imports: [ReactiveFormsModule, SiteHeader, SiteFooter, CommandCard, CopyToast],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="min-h-screen flex flex-col">
      <app-site-header [isDetail]="false" />

      <main id="topo" class="flex-1">
        <!-- Hero + Search & Category Filters -->
        <section class="max-w-6xl mx-auto px-gutter-lg pt-12 pb-10 md:pt-16 md:pb-12">
          <div class="max-w-3xl flex flex-col gap-gutter-md">
            <div class="inline-flex items-center gap-gutter-xs px-3.5 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant/80 w-fit">
              <span class="material-symbols-outlined text-body-md text-light-secondary" aria-hidden="true">terminal</span>
              <span class="font-body text-label-sm text-light-on-surface-variant">
                Biblioteca aberta para ChatGPT, Claude e geradores de imagem
              </span>
            </div>

            <h1 class="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Comandos <span class="font-mono text-light-secondary">/prompt</span> para criar qualquer tipo de conteúdo.
            </h1>

            <p class="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Copie comandos estruturados em um clique, adapte as variáveis ao seu objetivo e aprenda a escrever prompts que geram textos, artes, roteiros, estudos e estratégias com mais precisão.
            </p>
          </div>

          <!-- Search & Filter Controls -->
          <div class="mt-8 flex flex-col gap-gutter-md">
            <form
              (submit)="onSearchSubmit($event)"
              role="search"
              class="flex items-center w-full max-w-2xl rounded-full bg-light-surface-container-lowest border border-light-outline-variant px-4 py-2 focus-within:border-light-primary focus-within:ring-2 focus-within:ring-light-primary/20 transition-colors duration-state-change ease-state-change"
            >
              <span class="material-symbols-outlined text-light-on-surface-variant mr-3" aria-hidden="true">search</span>
              <input
                [formControl]="searchControl"
                type="search"
                aria-label="Buscar comandos e prompts"
                placeholder="Buscar por /comando, artigo, arte, roteiro, estudo..."
                class="w-full border-0 bg-transparent p-0 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0"
              />
              <button
                type="submit"
                aria-label="Buscar"
                class="inline-flex items-center justify-center px-5 py-1.5 rounded-full bg-light-primary text-light-on-primary font-body text-label-sm hover:bg-light-primary-container transition-colors duration-state-change ease-state-change shrink-0 whitespace-nowrap cursor-pointer"
              >
                <span>Buscar</span>
              </button>
            </form>

            <!-- Category Filter Pills -->
            <div class="flex flex-wrap items-center justify-between gap-gutter-md pt-1">
              <div role="group" aria-label="Filtrar por categoria" class="flex flex-wrap items-center gap-gutter-sm">
                @for (cat of categories; track cat.id) {
                  <button
                    type="button"
                    [attr.aria-pressed]="activeCategory() === cat.id"
                    (click)="selectCategory(cat.id)"
                    class="inline-flex items-center gap-gutter-xs px-4 py-2 rounded-full font-body text-label-lg transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
                    [class]="
                      activeCategory() === cat.id
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface'
                    "
                  >
                    <span>{{ cat.label }}</span>
                  </button>
                }
              </div>

              <p class="font-body text-label-sm text-light-on-surface-variant tabular-nums">
                Mostrando {{ filteredCommands().length }} de {{ allCommands.length }} comandos
              </p>
            </div>
          </div>
        </section>

        <!-- Commands Directory Grid -->
        <section id="comandos" class="max-w-6xl mx-auto px-gutter-lg pb-16">
          @if (filteredCommands().length > 0) {
            <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-start">
              @for (cmd of filteredCommands(); track cmd.slug) {
                <app-command-card [item]="cmd" />
              }
            </div>
          } @else {
            <div class="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
              <span class="material-symbols-outlined text-headline-lg text-light-on-surface-variant" aria-hidden="true">
                search_off
              </span>
              <div class="flex flex-col gap-gutter-xs">
                <h3 class="font-body text-title-md text-light-on-surface">Nenhum comando encontrado</h3>
                <p class="font-body text-body-md text-light-on-surface-variant">
                  Tente buscar por outro termo ou limpe os filtros para ver todos os comandos disponíveis.
                </p>
              </div>
              <button
                type="button"
                (click)="resetFilters()"
                class="inline-flex items-center gap-gutter-xs px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
              >
                <span>Limpar filtros</span>
              </button>
            </div>
          }
        </section>

        <!-- Prompt Writing Tips Section -->
        <section id="dicas" class="bg-light-surface-container-low border-y border-light-outline-variant/60 py-16">
          <div class="max-w-6xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
            <div class="max-w-2xl flex flex-col gap-gutter-sm">
              <span class="font-body text-label-sm text-light-secondary uppercase tracking-wider">Guia prático</span>
              <h2 class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                Dicas para escrever prompts melhores em qualquer área
              </h2>
              <p class="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Bons comandos não dependem de palavras mágicas, mas de direção clara. Aplique estes quatro pilares para gerar textos, imagens, roteiros ou análises.
              </p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
              @for (pillar of pillars; track pillar.number) {
                <article class="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm h-full">
                  <header class="flex items-center gap-gutter-sm">
                    <span class="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-variant text-light-primary shrink-0">
                      <span class="material-symbols-outlined text-title-md" aria-hidden="true">{{ pillar.icon }}</span>
                    </span>
                    <div>
                      <span class="font-body text-label-sm text-light-secondary">{{ pillar.number }}</span>
                      <h3 class="font-body text-title-md text-light-on-surface text-balance">{{ pillar.title }}</h3>
                    </div>
                  </header>
                  <p class="font-body text-body-md text-light-on-surface-variant text-pretty">
                    @if (pillar.highlightCommand) {
                      Transforme seus prompts recorrentes em comandos
                      <span class="font-mono text-mono-sm text-light-primary">{{ pillar.highlightCommand }}</span>
                      com campos claros para reaproveitar em segundos em qualquer projeto.
                    } @else {
                      {{ pillar.description }}
                    }
                  </p>
                </article>
              }
            </div>
          </div>
        </section>

        <!-- Markdown + YAML Workflow Strip -->
        <section id="estrutura" class="max-w-6xl mx-auto px-gutter-lg py-16">
          <div class="rounded-lg bg-light-primary-container text-light-on-primary p-gutter-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-xl">
            <div class="flex flex-col gap-gutter-sm max-w-xl">
              <span class="font-body text-label-sm text-light-on-primary-container uppercase tracking-wider">
                Feito para crescer no GitHub Pages
              </span>
              <h2 class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary text-balance">
                Adicione novos comandos via Markdown + YAML
              </h2>
              <p class="font-body text-body-md text-light-on-primary/90 text-pretty">
                Cada comando vive em seu próprio arquivo <span class="font-mono text-mono-sm">.md</span> com cabeçalho YAML. Basta criar um novo arquivo na pasta de prompts, rodar o build estático e publicar no GitHub Pages.
              </p>
            </div>

            <div class="w-full lg:w-auto lg:min-w-[380px] rounded-md bg-light-on-surface/95 text-light-surface p-gutter-md border border-light-on-primary-container/30">
              <div class="flex items-center justify-between gap-gutter-sm mb-2">
                <span class="font-mono text-mono-sm text-light-on-primary-container">prompts/novo-comando.md</span>
                <span class="font-body text-label-sm text-light-on-primary/80">YAML Frontmatter</span>
              </div>
              <pre class="font-mono text-mono-sm text-light-surface whitespace-pre-wrap leading-relaxed"><code>{{ exampleYaml }}</code></pre>
            </div>
          </div>
        </section>
      </main>

      <app-site-footer />
      <app-copy-toast />
    </div>
  `,
})
export class DirectoryPage {
  private readonly title = inject(Title);

  readonly categories = CATEGORY_OPTIONS;
  readonly allCommands = PROMPT_COMMANDS;
  readonly pillars = WRITING_PILLARS;
  readonly activeCategory = signal<PromptCategory>('todos');
  readonly searchControl = new FormControl<string>('', {nonNullable: true});
  private readonly searchValue = toSignal(this.searchControl.valueChanges, {initialValue: ''});

  readonly exampleYaml = `---
comando: "/novo-comando"
titulo: "Título curto do comando"
categoria: "artes"
ferramenta: "ChatGPT + Midjourney"
---
Escreva aqui o prompt completo com [variáveis]...`;

  readonly filteredCommands = computed(() => {
    const category = this.activeCategory();
    const query = this.searchValue().trim().toLowerCase();

    return this.allCommands.filter((cmd) => {
      const matchesCategory = category === 'todos' || cmd.category === category;
      if (!matchesCategory) {
        return false;
      }
      if (!query) {
        return true;
      }
      const haystack = [
        cmd.command,
        cmd.title,
        cmd.summary,
        cmd.categoryLabel,
        cmd.tool,
        cmd.searchKeywords,
        cmd.template,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });
  });

  constructor() {
    this.title.setTitle('Promptário — Comandos /prompt para Criar Todo Tipo de Conteúdo');
  }

  selectCategory(category: PromptCategory): void {
    this.activeCategory.set(category);
  }

  onSearchSubmit(event: Event): void {
    event.preventDefault();
  }

  resetFilters(): void {
    this.searchControl.setValue('');
    this.activeCategory.set('todos');
  }
}
