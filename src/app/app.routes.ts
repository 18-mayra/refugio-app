// src/app/app.routes.ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  // Redirige la raíz al login
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  // Página de Login
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.page')
      .then(m => m.LoginPage)
  },

  // Página de Registro
  {
    path: 'registro',
    loadComponent: () => import('./pages/registro/registro.page')
      .then(m => m.RegistroPage)
  },

  // Panel de Administrador
  {
    path: 'admin',
    loadComponent: () => import('./pages/admin/admin.page')
      .then(m => m.AdminPage)
  },

  // Editar Animal
  {
    path: 'editar-animal/:id',
    loadComponent: () => import('./pages/editar-animal/editar-animal.page')
      .then(m => m.EditarAnimalPage)
  },

  // Detalle completo del animal
  {
    path: 'detalle-animal/:id',
    loadComponent: () => import('./pages/detalle-animal/detalle-animal.page')
      .then(m => m.DetalleAnimalPage)
  },

  // Solicitud de adopción
  {
    path: 'solicitud/:id',
    loadComponent: () => import('./pages/solicitud/solicitud.page')
      .then(m => m.SolicitudPage)
  },

  // Tabs principales (app después de login)
  {
    path: 'tabs',
    loadComponent: () => import('./tabs/tabs.page')
      .then(m => m.TabsPage),
    children: [
      {
        path: 'inicio',
        loadComponent: () => import('./tabs/inicio/inicio.page')
          .then(m => m.InicioPage)
      },
      {
        path: 'animales',
        loadComponent: () => import('./tabs/animales/animales.page')
          .then(m => m.AnimalesPage)
      },
      {
        path: 'galeria',
        loadComponent: () => import('./tabs/galeria/galeria.page')
          .then(m => m.GaleriaPage)
      },
      {
        path: 'perfil',
        loadComponent: () => import('./tabs/perfil/perfil.page')
          .then(m => m.PerfilPage)
      },
      // ✅ Mis solicitudes ahora DENTRO de tabs (para que se vea el menú abajo)
      {
        path: 'mis-solicitudes',
        loadComponent: () => import('./pages/mis-solicitudes/mis-solicitudes.page')
          .then(m => m.MisSolicitudesPage)
      },
      {
        path: '',
        redirectTo: 'inicio',
        pathMatch: 'full'
      }
    ]
  },

  // Cualquier otra ruta va al login
  { path: '**', redirectTo: 'login' }
];