import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);

  const token = sessionStorage.getItem('menoss_admin_token');

  if (!token) {
    return router.createUrlTree(['/login']);
  }

  try {
    const partes = token.split('.');

    if (partes.length !== 3) {
      throw new Error('Token inválido');
    }

    const payload = JSON.parse(
      atob(partes[1].replace(/-/g, '+').replace(/_/g, '/'))
    );

    const expiracion = payload.exp * 1000;

    if (typeof payload.exp !== 'number' ||
        expiracion <= Date.now()) {
      throw new Error('Token expirado');
    }

    return true;

  } catch {
    sessionStorage.removeItem('menoss_admin_token');
    return router.createUrlTree(['/login']);
  }
};
