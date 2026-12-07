import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-rooms-management',
  templateUrl: './rooms-management.component.html',
  styleUrls: ['./rooms-management.component.css'],
})
export class RoomsManagementComponent implements OnInit {
  rooms: any[] = [];
  pageNumber = 0;
  totalPages = 10;
  roomTypes = ['Suite', 'Studio'];

  roomForm: any = { name: '', type: '', price: 0, available: false };
  isEditMode = false;
  currentRoomId: number | null = null;

  showCreateForm = false;
  isLoading = false;
  errorMessage: string | null = null;
  selectedFile: File | null = null;
  
  selectedCity: string = ''; // NEW: city selection
  constructor(private router: Router, private http: HttpClient) {}

  ngOnInit(): void {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('userRole');
    if (!token || role !== 'ADMIN') {
      this.router.navigate(['/sign-in']);
      return;
    }
    this.loadRooms();
  }

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  loadRooms(): void {
    this.isLoading = true;
    this.errorMessage = null;

    this.http
      .get<any>(`http://localhost:8081/api/admin/rooms/${this.pageNumber}`, {
        headers: this.getAuthHeaders(),
      })
      .subscribe({
        next: (res) => {
          this.rooms = Array.isArray(res.rooms) ? res.rooms : [];
          this.totalPages = res.totalPages || 1;
          this.isLoading = false;
        },
        error: (err) => {
          this.errorMessage = 'Failed to load rooms';
          this.isLoading = false;
          console.error(err);
        },
      });
  }

  deleteRoom(id: number): void {
    if (!confirm('Are you sure you want to delete this room?')) return;

    this.isLoading = true;
    this.http
      .delete(`http://localhost:8081/api/admin/room/${id}`, {
        headers: this.getAuthHeaders(),
      })
      .subscribe({
        next: () => {
          this.loadRooms();
        },
        error: (err) => {
          this.errorMessage = 'Failed to delete room';
          this.isLoading = false;
          console.error(err);
        },
      });
  }

  editRoom(room: any): void {
    this.isEditMode = true;
    this.currentRoomId = room.id;
    this.roomForm = { ...room };
    this.showCreateForm = true;
    this.selectedFile = null;
    this.errorMessage = null;
  }

  async addRoom(): Promise<void> {
    this.isLoading = true;
    this.errorMessage = null;

    try {
      const imageUrl = await this.uploadImage();
      if (imageUrl) this.roomForm.imageUrl = imageUrl;

      this.http
        .post('http://localhost:8081/api/admin/room', this.roomForm, {
          headers: this.getAuthHeaders().set(
            'Content-Type',
            'application/json'
          ),
        })
        .subscribe({
          next: () => {
            this.loadRooms();
            this.resetForm();
          },
          error: (err) => {
            this.errorMessage = err.error?.message || 'Failed to add room';
            this.isLoading = false;
          },
        });
    } catch (err) {
      this.errorMessage = 'Failed to upload image';
      this.isLoading = false;
      console.error(err);
    }
  }

  async updateRoom(): Promise<void> {
    if (this.currentRoomId === null) return;

    this.isLoading = true;
    this.errorMessage = null;

    try {
      const imageUrl = await this.uploadImage();
      if (imageUrl) this.roomForm.imageUrl = imageUrl;

      this.http
        .put(
          `http://localhost:8081/api/admin/room/${this.currentRoomId}`,
          this.roomForm,
          {
            headers: this.getAuthHeaders().set(
              'Content-Type',
              'application/json'
            ),
          }
        )
        .subscribe({
          next: () => {
            this.loadRooms();
            this.resetForm();
          },
          error: (err) => {
            this.errorMessage = err.error?.message || 'Failed to update room';
            this.isLoading = false;
          },
        });
    } catch (err) {
      this.errorMessage = 'Failed to upload image';
      this.isLoading = false;
      console.error(err);
    }
  }

  toggleCreateRoomForm(): void {
    this.showCreateForm = !this.showCreateForm;
    if (!this.showCreateForm) this.resetForm();
  }

  cancelEdit(): void {
    this.resetForm();
  }

  private resetForm(): void {
    this.roomForm = { name: '', type: '', price: 0, available: false };
    this.isEditMode = false;
    this.currentRoomId = null;
    this.showCreateForm = false;
    this.selectedFile = null;
    this.errorMessage = null;
    this.isLoading = false;
  }

  nextPage(): void {
    if (this.pageNumber + 1 < this.totalPages) {
      this.pageNumber++;
      this.loadRooms();
    }
  }

  prevPage(): void {
    if (this.pageNumber > 0) {
      this.pageNumber--;
      this.loadRooms();
    }
  }

  onFileChange(event: any): void {
    this.selectedFile = event.target.files?.[0] || null;
  }
  async uploadImage(): Promise<string | null> {
    if (!this.selectedFile) return null;

    const token = localStorage.getItem('token');
    if (!token) {
      this.errorMessage = 'Token is missing';
      return null;
    }

    const formData = new FormData();
    formData.append('file', this.selectedFile);

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });

    try {
      const response: any = await this.http
        .post('http://localhost:8081/api/admin/upload', formData, { headers })
        .toPromise();
      return response.imageUrl;
    } catch (error) {
      console.error('Upload failed:', error);
      throw error;
    }
  }
  changePrice(): void {
    if (!this.selectedCity) {
      alert('Please select a city to change the prices.');
      return;
    }
  
    this.isLoading = true;
    const url = `http://localhost:8081/predictPrice?city=${encodeURIComponent(this.selectedCity)}`;
  
    this.http.get(url, { responseType: 'text' }).subscribe({
      next: (response) => {
        alert(`Prices updated successfully for ${this.selectedCity}.`);
        this.isLoading = false;
        location.reload(); // 🔄 Refresh the page to reflect updated prices
      },
      error: (err) => {
        alert('Error updating prices.');
        console.error(err);
        this.isLoading = false;
      },
    });
  }
}
