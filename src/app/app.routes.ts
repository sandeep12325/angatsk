import { Routes } from '@angular/router';
import { LandingComponent } from './landing/landing.component';
import { LoginComponent } from './login/login.component';
import { CaptchaLoginComponent } from './captcha-login/captcha-login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { authGuard, loginGuard } from './service/auth.guard';

export const routes: Routes = [
  { path: '', component: LandingComponent },
  { path: 'login', component: LoginComponent, canActivate: [loginGuard] },
  { path: 'captcha-login', component: CaptchaLoginComponent, canActivate: [loginGuard] },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: '' }
];
