import { Component } from '@angular/core';

@Component({
  selector: 'app-blog',
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.css'],
})
export class BlogComponent {
  isLoggedIn: boolean = false;
  isCustomer: boolean = false;

  ngOnInit(): void {
    this.checkUserLoginStatus();
  }

  checkUserLoginStatus(): void {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('userRole');
    this.isLoggedIn = !!token;
    this.isCustomer = role === 'CUSTOMER';
  }
}
