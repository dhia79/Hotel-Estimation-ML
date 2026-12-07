import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import { BookingService } from '../services/booking.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-booking-confirmation',
  templateUrl: './booking-confirmation.component.html',
  styleUrls: ['./booking-confirmation.component.css'],
})
export class BookingConfirmationComponent implements OnInit {
  booking: any;
  errorMessage: string | null = null;

  @Input() bookingData: any;
  @Output() close = new EventEmitter<void>();

  constructor(
    private router: Router,
    private bookingService: BookingService,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.booking = history.state.booking || this.bookingService.latestBooking;

    if (!this.booking) {
      this.errorMessage = 'Error: Booking not found.';
    } else {
      console.log('Booking loaded:', this.booking);
    }
  }

  onPay() {
    if (!this.booking) {
      alert('Booking not found.');
      return;
    }

    const reservationId = this.booking.id;
    console.log('Reservation ID to pay for:', reservationId);

    if (!reservationId || isNaN(reservationId)) {
      alert('Invalid reservation ID.');
      return;
    }

    this.http.post<any>(
      `http://localhost:8081/api/payments/create/${reservationId}`, {}
    ).subscribe({
      next: (response) => {
        const redirectUrl = response.paymentUrl;
        if (redirectUrl) {
          window.location.href = redirectUrl;
        } else {
          alert('Payment session could not be created.');
        }
      },
      error: (error) => {
        console.error('Error creating payment session', error);
        alert('Failed to initiate payment. Please try again.');
      }
    });
  }

  onClose() {
    this.close.emit();
  }
}
