import {RenderMode, ServerRoute} from '@angular/ssr';
import {PROMPT_COMMANDS} from './data/prompts';

export const serverRoutes: ServerRoute[] = [
  {
    path: '',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'comando/:slug',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return PROMPT_COMMANDS.map((cmd) => ({slug: cmd.slug}));
    },
  },
  {
    path: '**',
    renderMode: RenderMode.Client,
  },
];
