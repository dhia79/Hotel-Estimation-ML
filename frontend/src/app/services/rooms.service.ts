import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RoomsService {
  private apiUrl = 'http://localhost:8081/api/customer/';

  constructor(private http: HttpClient) {}

  loadRooms(pageNumber: number, token: string): Observable<any> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return this.http.get<any>(`${this.apiUrl}rooms/${pageNumber}`, { headers });
  }

  getAllRooms(pageNumber: number): Observable<any> {
    return this.http.get(`${this.apiUrl}rooms/${pageNumber}`);
  }
}
