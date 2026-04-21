import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Perfil } from './perfil/perfil';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'perfil/:email', component: Perfil },
];