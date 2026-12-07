import { Component, OnInit } from '@angular/core';
import { BookingService } from '../services/booking.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-customer-bookings',
  templateUrl: './customer-bookings.component.html',
  styleUrls: ['./customer-bookings.component.css'],
})
export class CustomerBookingsComponent implements OnInit {
  bookings: any[] = [];
  errorMessage: string | null = null;
  pageNumber = 0;
  totalPages = 1;

  constructor(private router: Router,private bookingService: BookingService) {}

  ngOnInit(): void {
    const currentUserStr = localStorage.getItem('currentUser');
    const currentUser = currentUserStr ? JSON.parse(currentUserStr) : null;
    const userId = currentUser ? Number(currentUser.userId) : null;

    if (userId) {
      this.loadBookings(userId, this.pageNumber);
    } else {
      this.errorMessage = 'no user .';
    }
  }

  loadBookings(userId: number, page: number): void {
    this.bookingService.getUserBookings(userId, page).subscribe({
      next: (response) => {
        // Trie les réservations par date décroissante
        this.bookings = (response.reservationsDtoList || []).sort(
          (
            a: { date: string | number | Date },
            b: { date: string | number | Date }
          ) => {
            // Remplace 'date' par le nom réel du champ date dans tes objets réservation
            return new Date(b.date).getTime() - new Date(a.date).getTime();
          }
        );
        this.pageNumber = response.pageNumber;
        this.totalPages = response.totalPages;
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'error loading bookings !';
      },
    });
  }
  nextPage(): void {
    if (this.pageNumber + 1 < this.totalPages) {
      const currentUserStr = localStorage.getItem('currentUser');
      const currentUser = currentUserStr ? JSON.parse(currentUserStr) : null;
      const userId = currentUser ? Number(currentUser.userId) : null;
      if (userId) {
        this.loadBookings(userId, this.pageNumber + 1);
      }
    }
  }

  prevPage(): void {
    if (this.pageNumber > 0) {
      const currentUserStr = localStorage.getItem('currentUser');
      const currentUser = currentUserStr ? JSON.parse(currentUserStr) : null;
      const userId = currentUser ? Number(currentUser.userId) : null;
      if (userId) {
        this.loadBookings(userId, this.pageNumber - 1);
      }
    }
  }
  logout(): void {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}
