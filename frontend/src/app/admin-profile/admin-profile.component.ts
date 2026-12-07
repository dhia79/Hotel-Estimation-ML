import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-profile',
  templateUrl: './admin-profile.component.html',
  styleUrls: ['./admin-profile.component.css'],
})
export class AdminProfileComponent implements OnInit {
  profileForm!: FormGroup;
  apiUrl = 'http://localhost:8081/api/auth/profile';

  constructor(
    private http: HttpClient,
    private fb: FormBuilder,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.profileForm = this.fb.group({
      name: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: [
        '+216',
        [Validators.required, Validators.pattern('^\\+216[0-9]{8}$')],
      ],
      newPassword: ['', [Validators.minLength(8)]],
    });

    this.loadProfileData();
  }

  loadProfileData(): void {
    const token = localStorage.getItem('token');
    if (!token) {
      this.router.navigate(['/sign-in']);
      return;
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });

    this.http.get<any>(this.apiUrl, { headers }).subscribe({
      next: (profile) => {
        const phone = profile.phoneNumber.startsWith('+216')
          ? profile.phoneNumber
          : '+216 ' + profile.phoneNumber;

        this.profileForm.patchValue({
          name: profile.name,
          lastName: profile.lastName,
          email: profile.email,
          phoneNumber: phone,
        });
      },
      error: (err) => {
        console.error('Error loading profile', err);
        alert('Error loading profile data');
      },
    });
  }

  updateProfile(): void {
    if (this.profileForm.invalid) {
      alert('Please fill the form correctly');
      return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
      this.router.navigate(['/sign-in']);
      return;
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    });

    const formData = this.profileForm.value;

    // envoyer newPassword seulement s'il est rempli
    if (!formData.newPassword) {
      delete formData.newPassword;
    } else {
      formData.password = formData.newPassword;
      delete formData.newPassword;
    }

    this.http.put<any>(this.apiUrl, formData, { headers }).subscribe({
      next: () => {
        alert('Profile updated successfully');
        this.loadProfileData();
      },
      error: (err) => {
        console.error('Update error', err);
        let errorMessage = 'Error while updating profile';
        if (err.error && err.error.message) {
          errorMessage = err.error.message;
        }
        alert(errorMessage);
      },
    });
  }

  allowOnlyNumbers(event: KeyboardEvent): boolean {
    const charCode = event.key.charCodeAt(0);
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
      return false;
    }
    return true;
  }
}
