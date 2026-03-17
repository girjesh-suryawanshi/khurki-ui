import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { KeycloakService } from '../../../core/services/keycloak-service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header implements OnInit {
  private authService = inject(KeycloakService);
  private router = inject(Router);

  userDetails: any = null;
  isAdmin = false;
  userInitials = 'U';

  ngOnInit() {
    this.userDetails = this.authService.getUserDetails();
    this.isAdmin = this.authService.hasRole('ADMIN');
    
    if (this.userDetails?.preferred_username) {
      this.userInitials = this.userDetails.preferred_username.substring(0, 2).toUpperCase();
    }
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
