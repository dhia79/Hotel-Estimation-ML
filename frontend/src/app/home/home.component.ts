import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
declare var $: any;

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements OnInit {

  constructor(private router: Router) {}

  isLoggedIn: boolean = false;
  isCustomer: boolean = false;

  ngOnInit(): void {
    this.initializeCarousel();
    this.checkUserLoginStatus();
  }

  checkUserLoginStatus(): void {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('userRole');
    this.isLoggedIn = !!token;
    this.isCustomer = role === 'CUSTOMER';
  }

  initializeCarousel(): void {
    $(document).ready(function () {
      $('.hero-slider').owlCarousel({
        items: 1,
        loop: true,
        autoplay: true,
        autoplayTimeout: 3000,
        nav: true,
        dots: true,
      });
    });
  }



}
