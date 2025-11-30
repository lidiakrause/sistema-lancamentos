import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'disciplinas', pathMatch: 'full' },

  {
    path: 'disciplinas',
    loadComponent: () =>
      import('./pages/disciplinas.component').then(m => m.DisciplinasComponent),
  },

  {
    path: 'alunos/:id',
    loadComponent: () =>
      import('./pages/alunos.component').then(m => m.AlunosComponent),
  },

  {
    path: 'lancamentos/:id',
    loadComponent: () =>
      import('./pages/lancamentos.component').then(m => m.LancamentosComponent),
  },
];
