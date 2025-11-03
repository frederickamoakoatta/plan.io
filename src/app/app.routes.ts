import {Routes} from '@angular/router';
import {AuthLayout} from './layout/auth-layout/auth-layout';
import {MainLayout} from './layout/main-layout/main-layout';
import {Login} from './pages/login/login';
import {Dashboard} from './pages/dashboard/dashboard';

export const routes: Routes = [
  {
    path: '', component: AuthLayout, children: [
      {path: '', redirectTo: 'login', pathMatch: 'full'},
      {path: 'login', component: Login},
    ]
  },
  {
    path: '', component: MainLayout, children: [
      {path: 'dashboard', component: Dashboard},
    ]
  }
];
