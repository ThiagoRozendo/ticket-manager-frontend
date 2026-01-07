import { User, CreateUserDto, UpdateUserDto } from '@/types';
import { fetchAPI } from './api';

export const usersService = {
  async getAll(): Promise<User[]> {
    return fetchAPI<User[]>('/users');
  },

  async getById(id: string): Promise<User> {
    return fetchAPI<User>(`/users/${id}`);
  },

  async create(data: CreateUserDto): Promise<User> {
    return fetchAPI<User>('/users', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async update(id: string, data: UpdateUserDto): Promise<User> {
    return fetchAPI<User>(`/users/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  },

  async delete(id: string): Promise<void> {
    return fetchAPI<void>(`/users/${id}`, {
      method: 'DELETE',
    });
  },
};
