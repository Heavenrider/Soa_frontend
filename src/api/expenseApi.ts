import api from './axios';
import { Expense } from '../types';

export default {
  createExpense: async (data: any): Promise<Expense> => {
    const response = await api.post('/api/expenses', data);
    return response.data;
  },
  getExpenseById: async (id: number): Promise<Expense> => {
    const response = await api.get(`/api/expenses/${id}`);
    return response.data;
  },
  getExpensesByUserId: async (userId: number): Promise<Expense[]> => {
    const response = await api.get(`/api/expenses/user/${userId}`);
    return response.data;
  },
  getExpensesByDateRange: async (userId: number, startDate: string, endDate: string): Promise<Expense[]> => {
    const response = await api.get(`/api/expenses/user/${userId}/range`, { params: { startDate, endDate } });
    return response.data;
  },
  updateExpense: async (id: number, data: any): Promise<Expense> => {
    const response = await api.put(`/api/expenses/${id}`, data);
    return response.data;
  },
  deleteExpense: async (id: number): Promise<void> => {
    await api.delete(`/api/expenses/${id}`);
  }
};
