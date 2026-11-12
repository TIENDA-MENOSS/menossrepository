import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

import { Inicio } from './pages/inicio/inicio';
import { Productos } from './pages/productos/productos';
import { Categorias } from './pages/categorias/categorias';
import { Clientes } from './pages/clientes/clientes';
import { Pedidos } from './pages/pedidos/pedidos';
import { Login } from './pages/login/login';

export const routes: Routes = [
  { path: 'login', component: Login },

  { path: '', component: Inicio, canActivate: [authGuard] },
  { path: 'productos', component: Productos, canActivate: [authGuard] },
  { path: 'categorias', component: Categorias, canActivate: [authGuard] },
  { path: 'clientes', component: Clientes, canActivate: [authGuard] },
  { path: 'pedidos', component: Pedidos, canActivate: [authGuard] },

  { path: '**', redirectTo: '' }
];
