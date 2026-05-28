import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.page')
        .then(m => m.LoginPage)
  },

  {
    path: 'tabs',
    loadChildren: () =>
      import('./pages/tabs/tabs.routes')
        .then(m => m.routes)
  },

  // =========================
  // POEMAS
  // =========================

  {
    path: 'poema-form',
    loadComponent: () =>
      import('./pages/poema-form/poema-form.page')
        .then(m => m.PoemaFormPage)
  },

  {
    path: 'poema-form/:id',
    loadComponent: () =>
      import('./pages/poema-form/poema-form.page')
        .then(m => m.PoemaFormPage)
  },

  {
    path: 'poema-detalle/:id',
    loadComponent: () =>
      import('./pages/poema-detalle/poema-detalle.page')
        .then(m => m.PoemaDetallePage)
  },

  {
    path: 'poema-detalle',
    loadComponent: () =>
      import('./pages/poema-detalle/poema-detalle.page')
        .then(m => m.PoemaDetallePage)
  },

  {
    path: 'multimedia-edit/:id',
    loadComponent: () =>
      import('./pages/multimedia-edit/multimedia-edit.page')
        .then(m => m.MultimediaEditPage)
  }

];