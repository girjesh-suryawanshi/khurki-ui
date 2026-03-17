import { Injectable } from '@angular/core';
import Keycloak from 'keycloak-js';

@Injectable({
  providedIn: 'root',
})
export class KeycloakService {
  
  private keycloak: any;

  init() {
    this.keycloak = new Keycloak({
      url: 'http://localhost:8080',
      realm: 'MPPKVVCL',
      clientId: 'khurki-app'
    });

    return this.keycloak.init({
      onLoad: 'login-required',
      checkLoginIframe: false
    });
  }

  getToken() {
    return this.keycloak.token;
    
  }

  logout() {
    this.keycloak.logout();
  }

//  getUserDetails() {
//   return this.keycloak?.tokenParsed;
// }

// getUserRoles(): string[] {
//   return this.keycloak?.realmAccess?.roles || [];
// }

// hasRole(role: string): boolean {
//   return this.getUserRoles().includes(role);
// }


}export const keycloakService = new KeycloakService();
