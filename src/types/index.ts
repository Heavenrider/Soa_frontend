export interface User {
  userId: number;
  username: string;
  role: 'USER' | 'ADMIN';
}
export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
  userId: number;
  username: string;
  role: string;
}
export interface Expense {
  id: number;
  userId: number;
  categoryId: number;
  categoryName: string;
  amount: number;
  description: string;
  date: string;
  paymentMode: string;
  createdAt: string;
}
export interface Category {
  id: number;
  name: string;
  description: string;
  monthlyThreshold: number;
  createdBy: string;
  createdAt: string;
}
export interface DailySummaryReport {
  date: string;
  totalAmount: number;
  totalExpenses: number;
  categoryBreakdown: Record<string, number>;
  paymentModeBreakdown: Record<string, number>;
}
export interface MonthlySummaryReport {
  month: number;
  year: number;
  totalAmount: number;
  totalExpenses: number;
  dailyBreakdown: Record<string, number>;
  categoryBreakdown: Record<string, number>;
  averageDailySpend: number;
  highestSpendingDay: string;
  thresholdBreaches: ThresholdBreachAlert[];
}
export interface ThresholdBreachAlert {
  categoryId: number;
  categoryName: string;
  monthlyThreshold: number;
  totalSpent: number;
  exceededBy: number;
  month: number;
  year: number;
}
export interface CategoryWiseSummary {
  userId: number;
  categoryId: number;
  categoryName: string;
  monthlyThreshold: number;
  totalSpent: number;
  percentageUsed: number;
  isBreached: boolean;
}
