export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface CreateUserDto {
  name: string;
  email: string;
}

export interface UpdateUserDto {
  name?: string;
  email?: string;
}

export interface Ticket {
  id: string;
  showName: string;
  eventDate: string;
  price: string;
  userId: string;
  createdAt: string;
  user?: User;
}

export interface CreateTicketDto {
  showName: string;
  eventDate: string;
  price: number;
  userId: string;
}

export interface UpdateTicketDto {
  showName?: string;
  eventDate?: string;
  price?: number;
  userId?: string;
}
