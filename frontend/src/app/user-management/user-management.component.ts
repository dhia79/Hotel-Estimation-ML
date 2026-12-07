import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-management',
  templateUrl: './user-management.component.html',
  styleUrls: ['./user-management.component.css'],
})
export class UserManagementComponent implements OnInit {
  isLoading: boolean = false;
  errorMessage: string | null = null;
  users: any[] = [];
  userForm: any = {
    username: '',
    email: '',
    password: '',
    userRole: 'customer',
  };
  showUserForm: boolean = false;
  isUserEditMode: boolean = false;
  currentUserId: number | null = null;
  constructor(private router: Router, private http: HttpClient) {}

  ngOnInit(): void {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('userRole');

    if (!token || role !== 'ADMIN') {
      this.router.navigate(['/sign-in']);
      return;
    }

    this.loadUsers(token);
  }
  //  user management
  //load users
  loadUsers(token: string): void {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    const API_URL = 'http://localhost:8081/api/auth/admin/users';

    this.http.get<any[]>(API_URL, { headers }).subscribe({
      next: (users: any[]) => {
        this.users = users;
        this.isLoading = false;
      },
      error: (err: any) => {
        this.errorMessage = 'Error loading users';
        console.error('Error:', err);
        this.isLoading = false;
      },
    });
  }

  //delete user
  deleteUser(id: number): void {
    const token = localStorage.getItem('token');
    if (token && confirm('Are you sure you want to delete this user?')) {
      this.isLoading = true;

      const headers = new HttpHeaders({
        Authorization: `Bearer ${token}`,
      });

      this.http
        .delete(`http://localhost:8081/api/auth/admin/users/${id}`, { headers })
        .subscribe(
          () => {
            this.isLoading = false;
            this.loadUsers(token!); // ✅ corrigé ici
          },
          (error: any) => {
            this.isLoading = false;
            if (error.status === 403) {
              this.errorMessage =
                'You do not have permission to delete this user.';
            } else if (error.status === 404) {
              this.errorMessage = 'User not found.';
            } else {
              this.errorMessage =
                'Failed to delete user. Please try again later.';
            }
            console.error('Error deleting user', error);
          }
        );
    }
  }

  editUser(user: any): void {
    this.isUserEditMode = true;
    this.currentUserId = user.id;
    this.userForm = { ...user };
    this.showUserForm = true;
  }

  toggleUserForm(): void {
    this.showUserForm = !this.showUserForm;
    if (!this.showUserForm) {
      this.resetUserForm();
    }
  }

  onSubmitUser(): void {
  if (this.isUserEditMode) {
    // later you can add update logic here
    // this.updateUser();
  } else {
    this.addUser(); // <-- allow creation
  }
}


  addUser(): void {
    const token = localStorage.getItem('token');
    if (token) {
      this.isLoading = true;
      const headers = new HttpHeaders({
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      });

      this.http
        .post('http://localhost:8081/api/auth/signup', this.userForm, {
          headers,
        })
        .subscribe(
          () => {
            this.isLoading = false;
            this.loadUsers(token!); // ✅ corrigé ici
            this.resetUserForm();
          },
          (error: any) => {
            this.isLoading = false;
            this.errorMessage = error.error?.message || 'Failed to add user';
            console.error('Error adding user', error);
          }
        );
    } else {
      this.errorMessage = 'Authentication token is missing';
      console.error('Token is missing');
    }
  }

  //i removed delete user cuz the admin cant edit a user onlu the customer can edit his profile
  resetUserForm(): void {
    this.showUserForm = false;
    this.isUserEditMode = false;
    this.currentUserId = null;
    this.userForm = {
      username: '',
      email: '',
      password: '',
      userRole: 'customer',
    };
    this.errorMessage = null;
  }
}
