import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { KeycloakService } from '../services/keycloak-service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // Inject KeycloakService lazily inside the interceptor function
  // to prevent circular dependency resolution errors during bootstrap
  const authService = inject(KeycloakService);

  // Do not intercept Keycloak token endpoints to prevent issues during login/refresh
  if (req.url.includes('/protocol/openid-connect/token')) {
    return next(req);
  }

  const token = authService.getToken();

  if (token) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(req);
};