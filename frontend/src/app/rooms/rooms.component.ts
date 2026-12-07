import { Component, OnInit } from '@angular/core';
import { RoomsService } from '../services/rooms.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-rooms',
  templateUrl: './rooms.component.html',
  styleUrls: ['./rooms.component.css'],
})
export class RoomsComponent implements OnInit {
  rooms: any[] = [];
  pageNumber: number = 0;
  totalPages: number = 2;

  roomForm: any = { name: '', type: '', price: 0, available: false };
  isEditMode: boolean = false;
  currentRoomId: number | null = null;
  showCreateForm: boolean = false;
  isLoading: boolean = false;
  errorMessage: string | null = null;

  constructor(private router: Router, private roomService: RoomsService) {}

  ngOnInit(): void {
    const token = localStorage.getItem('token');
    if (token) {
      this.loadRooms(token);
    } else {
      this.errorMessage = 'Authentication token is missing';
      console.error('Token is missing');
    }
  }

  // Fonction pour charger les chambres via le service
  loadRooms(token: string): void {
    this.isLoading = true;
    this.errorMessage = null;
    this.roomService.loadRooms(this.pageNumber, token).subscribe(
      (response: any) => {
        this.isLoading = false;
        if (response && Array.isArray(response.rooms)) {
          this.rooms = response.rooms;
          this.totalPages = response.totalPages;
        } else {
          this.errorMessage = 'Invalid response format from server';
          console.error('The response does not contain an array of rooms');
        }
      },
      (error: any) => {
        this.isLoading = false;
        this.errorMessage = 'Failed to load rooms';
        console.error('Error loading rooms:', error);
      }
    );
  }

  nextPage(): void {
    if (this.pageNumber + 1 < this.totalPages) {
      this.pageNumber++;
      const token = localStorage.getItem('token');
      if (token) this.loadRooms(token);
    }
  }

  prevPage(): void {
    if (this.pageNumber > 0) {
      this.pageNumber--;
      const token = localStorage.getItem('token');
      if (token) this.loadRooms(token);
    }
  }

  logout(): void {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}
