export interface ReservationDto {
  price: number;
  checkInDate: string;
  checkOutDate: string;
  reservationStatus: string;
  userId: number;
  roomId: number;
  roomName: string;
  roomType: string;
  createdAt: string;
}
