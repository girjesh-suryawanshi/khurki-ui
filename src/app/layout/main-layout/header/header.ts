import { Component, OnInit, inject, Output, EventEmitter, signal } from '@angular/core';
import { Router } from '@angular/router';
import { KeycloakService } from '../../../core/services/keycloak-service';
import { ThemeService } from '../../../core/services/theme-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header implements OnInit {
  private authService = inject(KeycloakService);
  private themeService = inject(ThemeService);
  private router = inject(Router);

  @Output() toggleSidebar = new EventEmitter<void>();

  userDetails: any = null;
  isAdmin = false;
  userInitials = 'U';
  
  isProfileMenuOpen = signal(false);
  isDarkMode = this.themeService.isDarkMode;

  ngOnInit() {
    this.userDetails = this.authService.getUserDetails();
    this.isAdmin = this.authService.hasRole('ADMIN');
    
    if (this.userDetails?.preferred_username) {
      this.userInitials = this.userDetails.preferred_username.substring(0, 2).toUpperCase();
    }
  }

  toggleProfileMenu() {
    this.isProfileMenuOpen.set(!this.isProfileMenuOpen());
  }

  toggleTheme() {
    this.themeService.toggleTheme();
  }

  changePassword() {
    // Standard Keycloak account console URL for password change
    // You can also use: this.authService.getKeycloakInstance().createPasswordChangeUrl() if using the official lib
    const realm = 'MPPKVVCL'; 
    const keycloakUrl = 'http://localhost:8080';
    const redirectUri = window.location.origin + '/dashboard';
    window.location.href = `${keycloakUrl}/realms/${realm}/account/password?referrer=khurki-app&referrer_uri=${encodeURIComponent(redirectUri)}`;
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
