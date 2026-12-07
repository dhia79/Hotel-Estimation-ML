import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BookingService } from '../services/booking.service';
import { ReservationDto } from '../models/reservation-dto';

@Component({
  selector: 'app-booking',
  templateUrl: './booking.component.html',
  styleUrls: ['./booking.component.css'],
})
export class BookingComponent implements OnInit {
  room: any;
  bookingForm: FormGroup;
  isSubmitting = false;
  errorMessage: string | null = null;
  minDate: string;
  roomId!: number;
  userId!: number;
  showConfirmation!: boolean;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private bookingService: BookingService
  ) {
    this.bookingForm = this.fb.group({
      checkInDate: ['', [Validators.required]],
      checkOutDate: ['', [Validators.required]],
      specialRequests: [''],
    });

    const today = new Date();
    // Récupère l'ID utilisateur depuis currentUser dans le localStorage
    const currentUserStr = localStorage.getItem('currentUser');
    const currentUser = currentUserStr ? JSON.parse(currentUserStr) : null;
    this.userId = currentUser ? Number(currentUser.userId) : 0;
    this.minDate = today.toISOString().split('T')[0];
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.errorMessage = 'Room ID is missing';
      return;
    }
    this.roomId = +id;
    // Utilise le bon token (clé 'token' dans ton localStorage)
    const token = localStorage.getItem('token');
    if (!token) {
      this.errorMessage = 'Authentication token is missing';
      return;
    }

    this.loadRoomDetails(this.roomId, token);
  }

  loadRoomDetails(roomId: number, token: string): void {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });

    this.http
      .get<any>(`http://localhost:8081/api/customer/room/${roomId}`, {
        headers,
      })
      .subscribe(
        (room) => {
          this.room = room;
        },
        (error) => {
          this.errorMessage = 'Failed to load room details';
          console.error('Error loading room details:', error);
        }
      );
  }

  calculateNights(): number {
    const checkIn = this.bookingForm.get('checkInDate')?.value;
    const checkOut = this.bookingForm.get('checkOutDate')?.value;
    if (!checkIn || !checkOut) return 0;
    const date1 = new Date(checkIn);
    const date2 = new Date(checkOut);
    const diffTime = Math.abs(date2.getTime() - date1.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  }

  calculateTotal(): number {
    const nights = this.calculateNights();
    return nights * (this.room?.price || 0);
  }

  onSubmit(): void {
    if (this.bookingForm.invalid) {
      return;
    }

    this.isSubmitting = true;

    const checkInDate = this.bookingForm.get('checkInDate')?.value;
    const checkOutDate = this.bookingForm.get('checkOutDate')?.value;

    if (!checkInDate || !checkOutDate) {
      this.errorMessage = 'Please select both check-in and check-out dates';
      this.isSubmitting = false;
      return;
    }

    const reservationDto: ReservationDto = {
      price: this.calculateTotal(),
      checkInDate,
      checkOutDate,
      reservationStatus: 'PENDING',
      userId: this.userId,
      roomId: this.roomId,
      roomName: this.room?.name || '',
      roomType: this.room?.type || '',
      createdAt: new Date().toISOString(),
    };

    this.bookingService.bookRoom(this.roomId, reservationDto).subscribe({
      next: (response) => {
        this.isSubmitting = false;
        this.bookingService.latestBooking = response.reservationDetails;
        this.showConfirmation = true;        
      },
      error: (error) => {
        this.isSubmitting = false;
        this.errorMessage = error.error?.message || 'Failed to create booking';
        console.error('Error creating booking:', error);
      },
    });
  }

  onCheckInDateChange(): void {
    const checkInDate = this.bookingForm.get('checkInDate')?.value;
    if (checkInDate) {
      const nextDay = new Date(checkInDate);
      nextDay.setDate(nextDay.getDate() + 1);
      const minCheckoutDate = nextDay.toISOString().split('T')[0];

      const currentCheckoutDate = this.bookingForm.get('checkOutDate')?.value;
      if (
        currentCheckoutDate &&
        new Date(currentCheckoutDate) <= new Date(checkInDate)
      ) {
        this.bookingForm.get('checkOutDate')?.setValue('');
      }

      document.getElementById('checkout')?.setAttribute('min', minCheckoutDate);
    }
  }
  selectedBooking: any = null;

  confirmReservation(booking: any) {
    this.selectedBooking = booking;
    this.showConfirmation = true;
  }

  onClose(): void {
    this.showConfirmation = false; // Ferme la popup
  }
}
