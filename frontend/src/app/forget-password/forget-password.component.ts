import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-forget-password',
  templateUrl: './forget-password.component.html',
  styleUrls: ['./forget-password.component.css']
})
export class ForgetPasswordComponent {
  email: string = '';
  message: string = '';
  errorMessage: string = '';
  loading: boolean = false;

  constructor(private http: HttpClient) {}

  onSubmit() {
    this.loading = true;
    this.message = '';
    this.errorMessage = '';

    this.http.post('http://localhost:8081/send-mail', null, {
      params: { email: this.email },
      responseType: 'text'
    }).subscribe({
      next: (response: string) => {
        this.message = response;
        this.email = '';
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = 'Failed to send reset email. Please try again.';
        console.error(error);
        this.loading = false;
      }
    });
  }
}
