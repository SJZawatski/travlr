import { Routes } from '@angular/router';
import { Login } from './login/login';
import { authGuard } from './guards/auth-guard';
import { TripListComponent } from './components/trip-list/trip-list';

export const routes: Routes = [
  { path: 'login', component: Login },

  {
    path: 'trips',
    component: TripListComponent,
    canActivate: [authGuard]
  },

  { path: '', redirectTo: 'login', pathMatch: 'full' }
];