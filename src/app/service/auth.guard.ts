import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

/**
 * Guard for protected pages (e.g. pagination, signal, dashboard, etc.)
 */
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.isLoggedIn()) {
    return router.createUrlTree(['/login']);
  }

  if (authService.isFirstTimeLogin()) {
    return router.createUrlTree(['/change-password']);
  }

  return true;
};

/**
 * Guard for change-password page.
 * Only accessible if logged in AND is first-time login.
 */
export const changePasswordGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.isLoggedIn()) {
    return router.createUrlTree(['/login']);
  }

  if (!authService.isFirstTimeLogin()) {
    // Already changed password, redirect to pagination page
    return router.createUrlTree(['/pagination']);
  }

  return true;
};

/**
 * Guard for login page.
 * If already logged in, redirect away from login.
 */
export const loginGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    if (authService.isFirstTimeLogin()) {
      return router.createUrlTree(['/change-password']);
    } else {
      return router.createUrlTree(['/pagination']);
    }
  }

  return true;
};
