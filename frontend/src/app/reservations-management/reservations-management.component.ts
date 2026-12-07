import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-reservations-management',
  templateUrl: './reservations-management.component.html',
  styleUrls: ['./reservations-management.component.css'],
})
export class ReservationsManagementComponent {
  users: any[] = [];
  rooms: any[] = [];
  reservations: any[] = [];
  reservationPageNumber: number = 0;
  reservationTotalPages: number = 0;
  reservationForm: any = {
    customerName: '',
    roomId: null,
    startDate: '',
    endDate: '',
  };
  isEditReservationMode: boolean = false;
  currentReservationId: number | null = null;
  showCreateReservationForm: boolean = false;
  errorMessage: string | undefined;
  isLoading: boolean | undefined;
  constructor(private router: Router, private http: HttpClient) {}

  ngOnInit(): void {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('userRole');

    if (!token || role !== 'ADMIN') {
      this.router.navigate(['/sign-in']);
      return;
    }

    this.loadReservations(token);
  }
  //reservation management
  // Load reservations

  loadReservations(token: string): void {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    });

    this.http
      .get<any>(
        `http://localhost:8081/api/admin/reservations/${this.reservationPageNumber}`,
        { headers }
      )
      .subscribe(
        (response: any) => {
          this.isLoading = false;
          console.log('Response received:', response); // Vérification de la structure de la réponse

          // Vérifie si les données existent bien dans le format attendu
          if (response && Array.isArray(response.reservationsDtoList)) {
            this.reservations = response.reservationsDtoList;
            this.reservationTotalPages = response.totalPages; // S'assurer que le backend renvoie ce champ
          } else {
            console.error(
              'The response does not contain an array of reservations',
              response
            );
            this.errorMessage = 'Invalid response format from server';
          }
        },
        (error: any) => {
          this.isLoading = false;
          this.errorMessage = 'Failed to load reservations';
          console.error('Error loading reservations:', error);
        }
      );
  }
  //change status
  changeStatus(reservationId: number, newStatus: string): void {
    const token = localStorage.getItem('token');
    if (!token) {
      this.errorMessage = 'Authentication token is missing';
      return;
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    });

    const url = `http://localhost:8081/api/admin/reservation/${reservationId}/${newStatus}`;
    this.http.put(url, {}, { headers }).subscribe(
      // <-- body vide, options en 3e argument
      () => {
        console.log('Status updated successfully');
        this.loadReservations(token);
      },
      (error: any) => {
        console.error('Error changing reservation status', error);
        this.errorMessage = error.error?.message || 'Failed to update status';
        if (error.status === 403) {
          console.error(
            'Access Forbidden: You do not have permission to change this reservation status.'
          );
          this.errorMessage =
            'Access Forbidden: You do not have permission to change this reservation status.';
        }
      }
    );
  }

  //pagination
  goToPreviousReservationPage(): void {
    if (this.reservationPageNumber > 0) {
      this.reservationPageNumber--;
      const token = localStorage.getItem('token');
      if (token) this.loadReservations(token);
    }
  }

  goToNextReservationPage(): void {
    if (this.reservationPageNumber < this.reservationTotalPages - 1) {
      this.reservationPageNumber++;
      const token = localStorage.getItem('token');
      if (token) this.loadReservations(token);
    }
  }
}
