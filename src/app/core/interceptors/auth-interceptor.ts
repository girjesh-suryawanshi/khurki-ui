import { HttpInterceptorFn } from '@angular/common/http';
import { keycloakService } from '../services/keycloak-service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = keycloakService.getToken(); // ✅ correct

  if (token) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(req);
};