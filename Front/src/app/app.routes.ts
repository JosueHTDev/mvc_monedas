import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'moneda', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login.component').then(m => m.LoginComponent),
  },
  {
    path: 'moneda',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/moneda/lista/lista.component').then(m => m.MonedaListaComponent),
  },
  {
    path: 'moneda/nuevo',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/moneda/formulario/formulario.component').then(m => m.MonedaFormularioComponent),
  },
  {
    path: 'moneda/editar/:id',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/moneda/formulario/formulario.component').then(m => m.MonedaFormularioComponent),
  },
  { path: '**', redirectTo: 'moneda' },
];
