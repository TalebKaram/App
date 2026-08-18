import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/event-list/event-list.component').then(m => m.EventListComponent)
  },
  {
    path: 'events/new',
    loadComponent: () => import('./components/event-form/event-form.component').then(m => m.EventFormComponent)
  },
  {
    path: 'events/:id/edit',
    loadComponent: () => import('./components/event-form/event-form.component').then(m => m.EventFormComponent)
  }
];
