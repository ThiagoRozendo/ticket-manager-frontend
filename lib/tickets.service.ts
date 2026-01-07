import { Ticket, CreateTicketDto, UpdateTicketDto } from '@/types';
import { fetchAPI } from './api';

export const ticketsService = {
  async getAll(): Promise<Ticket[]> {
    return fetchAPI<Ticket[]>('/tickets');
  },

  async getById(id: string): Promise<Ticket> {
    return fetchAPI<Ticket>(`/tickets/${id}`);
  },

  async getByUserId(userId: string): Promise<Ticket[]> {
    return fetchAPI<Ticket[]>(`/tickets/user/${userId}`);
  },

  async create(data: CreateTicketDto): Promise<Ticket> {
    return fetchAPI<Ticket>('/tickets', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async update(id: string, data: UpdateTicketDto): Promise<Ticket> {
    return fetchAPI<Ticket>(`/tickets/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  },

  async delete(id: string): Promise<void> {
    return fetchAPI<void>(`/tickets/${id}`, {
      method: 'DELETE',
    });
  },
};
