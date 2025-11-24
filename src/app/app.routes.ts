import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Login } from './login/login';
import { Analytics } from './analytics/analytics';
// import { Referals } from './referals/referals';
import { EWallet } from './e-wallet/e-wallet';
import { Settings } from './settings/settings';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'home', component: Home },
  { path: 'login', component: Login },
  { path: 'analytics', component: Analytics },
  // {path: 'referals', component:Referals},
  {path: 'ewallet', component:EWallet},
  {path: 'settings', component:Settings}
];
