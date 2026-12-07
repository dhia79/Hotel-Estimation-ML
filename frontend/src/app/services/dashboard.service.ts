import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  private apiUrl = 'http://localhost:8081/api/admin/dashboard/statistics';

  constructor(private http: HttpClient) {}

  getDashboardStatistics(): Observable<any> {
    const token = localStorage.getItem('token');

    if (!token) {
      throw new Error('Authentication token is missing');
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    });

    return this.http.get<any>(this.apiUrl, { headers });
  }
}
