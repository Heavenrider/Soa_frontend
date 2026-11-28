import api from './axios';
import { Category } from '../types';

export default {
  getAllCategories: async (): Promise<Category[]> => {
    const response = await api.get('/api/categories');
    return response.data;
  },
  getCategoryById: async (id: number): Promise<Category> => {
    const response = await api.get(`/api/categories/${id}`);
    return response.data;
  },
  createCategory: async (data: any): Promise<Category> => {
    const response = await api.post('/api/categories', data);
    return response.data;
  },
  updateCategory: async (id: number, data: any): Promise<Category> => {
    const response = await api.put(`/api/categories/${id}`, data);
    return response.data;
  },
  deleteCategory: async (id: number): Promise<void> => {
    await api.delete(`/api/categories/${id}`);
  },
  updateThreshold: async (id: number, threshold: number): Promise<Category> => {
    const response = await api.patch(`/api/categories/${id}/threshold`, null, { params: { monthlyThreshold: threshold } });
    return response.data;
  }
};
