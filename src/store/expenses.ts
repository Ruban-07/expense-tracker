import { create } from 'zustand';
import type { ExpensesState, Expense, MonthlySummary } from '@/types';
import { expensesApi } from '@/api/expenses';

interface ExpensesStore extends ExpensesState {
  monthlySummary: MonthlySummary | null;
  fetchExpenses: () => Promise<void>;
  addExpense: (expense: Omit<Expense, 'id' | 'category'>) => Promise<void>;
  updateExpense: (id: number, expense: Partial<Expense>) => Promise<void>;
  deleteExpense: (id: number) => Promise<void>;
  fetchMonthlySummary: () => Promise<void>;
}

export const useExpensesStore = create<ExpensesStore>((set) => ({
  expenses: [],
  isLoading: false,
  error: null,
  monthlySummary: null,
  fetchExpenses: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await expensesApi.getExpenses();
      set({ expenses: response.data, isLoading: false });
    } catch {
      set({ error: 'Failed to fetch expenses', isLoading: false });
    }
  },
  addExpense: async (expense) => {
    try {
      const response = await expensesApi.createExpense(expense);
      set((state) => ({ expenses: [...state.expenses, response.data] }));
    } catch {
      set({ error: 'Failed to add expense' });
    }
  },
  updateExpense: async (id, expense) => {
    try {
      const response = await expensesApi.updateExpense(id, expense);
      set((state) => ({
        expenses: state.expenses.map((e) => (e.id === id ? response.data : e)),
      }));
    } catch {
      set({ error: 'Failed to update expense' });
    }
  },
  deleteExpense: async (id) => {
    try {
      await expensesApi.deleteExpense(id);
      set((state) => ({
        expenses: state.expenses.filter((e) => e.id !== id),
      }));
    } catch {
      set({ error: 'Failed to delete expense' });
    }
  },
  fetchMonthlySummary: async () => {
    try {
      const response = await expensesApi.getMonthlySummary();
      // Assuming the response is an array, take the latest or current month
      const currentMonth = new Date().toISOString().slice(0, 7);
      const summary = response.data.find((s: MonthlySummary) => s.month === currentMonth) || response.data[0];
      set({ monthlySummary: summary || null });
    } catch {
      set({ error: 'Failed to fetch monthly summary' });
    }
  },
}));
