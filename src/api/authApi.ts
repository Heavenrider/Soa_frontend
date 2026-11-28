import api from './axios';
import { AuthResponse } from '../types';

export default {
  login: async (credentials: any): Promise<AuthResponse> => {
    const response = await api.post('/api/auth/login', credentials);
    return response.data;
  },
  register: async (data: any): Promise<void> => {
    await api.post('/api/auth/register', data);
  },
  logout: async (): Promise<void> => {
    await api.post('/api/auth/logout');
  }
};
