import { Routes } from '@angular/router';
import { LoginPageComponent } from './pages/login/login.component';
import { LibrosComponent } from './pages/libros/libros.component';
import { NuevoLibroComponent } from './pages/nuevo-libro/nuevo-libro.component';

export const routes: Routes = [
  { path: 'login', component: LoginPageComponent },
  { path: 'libros', component: LibrosComponent },
  { path: 'nuevo-libro', component: NuevoLibroComponent },
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];
