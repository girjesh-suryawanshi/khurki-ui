import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class KeycloakService {
  
  private http = inject(HttpClient);
  private readonly TOKEN_KEY = 'khurki_token';
  private readonly REFRESH_TOKEN_KEY = 'khurki_refresh_token';

  /**
   * Authenticate using Resource Owner Password Credentials Grant
   */
  authenticate(username: string, password: string): Observable<any> {
    const url = `${environment.keycloak.url}/realms/${environment.keycloak.realm}/protocol/openid-connect/token`;
    
    const body = new HttpParams()
      .set('client_id', environment.keycloak.clientId)
      .set('grant_type', 'password')
      .set('username', username)
      .set('password', password)
      .set('scope', 'openid');

    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded'
    });

    return this.http.post(url, body.toString(), { headers }).pipe(
      tap({
        next: (response: any) => {
          console.log('Token exchange successful');
          this.saveTokens(response.access_token, response.refresh_token);
        },
        error: (error) => {
          console.error('Token exchange failed:', error);
        }
      })
    );
  }

  saveTokens(token: string, refreshToken: string) {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      sessionStorage.setItem(this.TOKEN_KEY, token);
      sessionStorage.setItem(this.REFRESH_TOKEN_KEY, refreshToken);
    }
  }

  getToken(): string | null {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      return sessionStorage.getItem(this.TOKEN_KEY);
    }
    return null;
  }

  logout() {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      sessionStorage.removeItem(this.TOKEN_KEY);
      sessionStorage.removeItem(this.REFRESH_TOKEN_KEY);
      // Optional: actually call Keycloak logout endpoint here to invalidate session on server
    }
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  // --- JWT Decoding Features ---

  private decodeToken(): any {
    const token = this.getToken();
    if (!token) return null;
    try {
      // Use more robust decoding approach
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      return JSON.parse(jsonPayload);
    } catch (e) {
      console.error('Error decoding token:', e);
      return null;
    }
  }

  getUserDetails(): any {
    return this.decodeToken();
  }

  getUserRoles(): string[] {
    const decoded = this.decodeToken();
    return decoded?.realm_access?.roles || [];
  }

  hasRole(role: string): boolean {
    return this.getUserRoles().includes(role);
  }
}

