import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { KeycloakService } from '../services/keycloak-service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(KeycloakService);
  const router = inject(Router);

  if (!authService.isLoggedIn()) {
    // Redirect to custom login page if not logged in
    router.navigate(['/login']);
    return false;
  }

  // Check if route requires specific roles
  const requiredRoles = route.data['roles'] as string[];
  if (requiredRoles && requiredRoles.length > 0) {
    const hasRequiredRole = requiredRoles.some(role => authService.hasRole(role));
    
    if (!hasRequiredRole) {
      console.warn('Access Denied: Missing required roles', requiredRoles);
      // Optional: redirect to a specific unauthorized access page instead of dashboard
      router.navigate(['/dashboard']);
      return false;
    }
  }

  return true;
};
