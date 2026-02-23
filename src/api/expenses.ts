import api from './client';
import type { Expense, MonthlySummary } from '@/types';

export const expensesApi = {
  getExpenses: () => api.get<Expense[]>('/expenses'),
  createExpense: (data: Omit<Expense, 'id' | 'category'>) => api.post<Expense>('/expenses', data),
  updateExpense: (id: number, data: Partial<Expense>) => api.put<Expense>(`/expenses/${id}`, data),
  deleteExpense: (id: number) => api.delete(`/expenses/${id}`),
  getMonthlySummary: () => api.get<MonthlySummary[]>('/expenses/summary/monthly'),
};
