export class Reservation {
  id?: number;
  checkInDate: string;
  checkOutDate: string;
  price: number;
  reservationStatus: string;
  roomId: number;
  roomName: string;
  roomType: string;
  userId: number;
  createdAt: string;

  constructor(
    id: number,
    checkInDate: string,
    checkOutDate: string,
    price: number,
    reservationStatus: string,
    roomId: number,
    roomName: string,
    roomType: string,
    userId: number,
    createdAt: string // Ajoute ce paramètre
  ) {
    this.id = id;
    this.checkInDate = checkInDate;
    this.checkOutDate = checkOutDate;
    this.price = price;
    this.reservationStatus = reservationStatus;
    this.roomId = roomId;
    this.roomName = roomName;
    this.roomType = roomType;
    this.userId = userId;
    this.createdAt = createdAt; 
}
}