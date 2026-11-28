import api from './axios';
import { DailySummaryReport, MonthlySummaryReport, CategoryWiseSummary } from '../types';

export default {
  getDailyReport: async (userId: number, date: string): Promise<DailySummaryReport> => {
    const response = await api.get(`/api/reports/daily`, { params: { userId, date } });
    return response.data;
  },
  getMonthlyReport: async (userId: number, month: number, year: number): Promise<MonthlySummaryReport> => {
    const response = await api.get(`/api/reports/monthly`, { params: { userId, month, year } });
    return response.data;
  },
  getCategoryWiseSummary: async (userId: number, month: number, year: number): Promise<CategoryWiseSummary[]> => {
    const response = await api.get(`/api/reports/category-summary`, { params: { userId, month, year } });
    return response.data;
  }
};
