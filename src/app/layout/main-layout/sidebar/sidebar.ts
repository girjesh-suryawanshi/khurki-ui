import { Component, OnInit, inject, Input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { KeycloakService } from '../../../core/services/keycloak-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar implements OnInit {
  private authService = inject(KeycloakService);

  @Input() isCollapsed = false;

  isAdmin = false;

  ngOnInit() {
    this.isAdmin = this.authService.hasRole('ADMIN');
  }
}
