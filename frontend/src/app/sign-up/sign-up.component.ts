import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.css'],
})
export class SignUpComponent {
  name: string = '';
  email: string = '';
  password: string = '';
  lastName: string = '';
  phoneNumber: string = '';
  errorMessage: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit() {
    const user = {
      name: this.name,
      email: this.email,
      password: this.password,
      lastName: this.lastName,
      phoneNumber: this.phoneNumber,
    };

    this.authService.signUp(user).subscribe(
      (response) => {
        console.log('Account successfully created', response);
        this.router.navigate(['/login']);
      },
      (error) => {
        console.error('Error during sign up', error);
        if (error.status === 409) {
          this.errorMessage = 'User already exists. Please use another email.';
        } else {
          this.errorMessage = 'An error occurred during sign up.';
        }
      }
    );
  }
}
