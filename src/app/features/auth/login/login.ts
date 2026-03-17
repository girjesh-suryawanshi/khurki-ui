import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { KeycloakService } from '../../../core/services/keycloak-service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private fb = inject(FormBuilder);
  private authService = inject(KeycloakService);
  private router = inject(Router);

  loginForm: FormGroup;
  isLoading = false;
  errorMessage = '';

  constructor() {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    const { username, password } = this.loginForm.value;

    this.authService.authenticate(username, password).subscribe({
      next: () => {
        // Upon successful login, navigate to the dashboard
        this.isLoading = false;
        this.router.navigate(['/dashboard']);
      },
      error: (err: any) => {
        this.isLoading = false;
        console.error('Login error', err);
        if (err.status === 401) {
          this.errorMessage = 'Invalid username or password.';
        } else if (err.status === 400) {
          this.errorMessage = 'Login request error. Please ensure Direct Access Grants are enabled in Keycloak.';
        } else if (err.status === 0) {
          this.errorMessage = 'Cannot connect to Keycloak. Please check if Keycloak is running and CORS is configured.';
        } else {
          this.errorMessage = 'An unexpected error occurred during login.';
        }
      }
    });
  }
}
