import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  errorMessage: string = '';

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit(): void {
    const credentials = {
      email: this.email,
      password: this.password,
    };

    this.authService.signIn(credentials).subscribe({
      next: (response) => {

        localStorage.setItem('token', response.jwt);
        localStorage.setItem('userRole', response.userRole);

        switch (response.userRole) {
          case 'ADMIN':
this.router.navigate(['/admin/dashboard']);

            break;
          case 'CUSTOMER':
            this.router.navigate(['/rooms']);
            break;
          default:
            this.router.navigate(['/']);
        }
      },
      error: (error) => {
        console.error(' Login error:', error);
        this.errorMessage =
          error?.error?.message || 'Invalid email or password.';
      },
    });
  }
}
