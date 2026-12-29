import {Routes} from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/directory/directory').then((m) => m.DirectoryPage),
  },
  {
    path: 'comando/:slug',
    loadComponent: () => import('./pages/detail/detail').then((m) => m.DetailPage),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
