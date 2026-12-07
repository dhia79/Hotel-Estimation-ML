import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ReservationDto } from '../models/reservation-dto';

@Injectable({
  providedIn: 'root',
})
export class BookingService {
  public latestBooking: any = null;
  private apiUrl = 'http://localhost:8081/api/customer';

  constructor(private http: HttpClient) {}

  bookRoom(roomId: number, reservationDto: ReservationDto): Observable<any> {
    const token = localStorage.getItem('token');
    const currentUserStr = localStorage.getItem('currentUser');
    const currentUser = currentUserStr ? JSON.parse(currentUserStr) : null;
    const user_id = currentUser ? currentUser.userId : null;

    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    });

    return this.http.post(
      `${this.apiUrl}/book/room/${roomId}`,
      {
        userId: user_id,
        checkInDate: reservationDto.checkInDate,
        checkOutDate: reservationDto.checkOutDate,
      },
      { headers }
    );
  }
  getUserBookings(userId: number, pageNumber: number): Observable<any> {
    const token = localStorage.getItem('token'); 
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return this.http.get(`${this.apiUrl}/bookings/${userId}/${pageNumber}`, {
      headers,
    });
  }
}
