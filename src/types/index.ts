import { z } from 'zod';

// API Response Types

export interface User {
  id: number;
  email: string;
  name: string;
}

export interface Category {
  id: number;
  name: string;
  color?: string;
}

export interface Expense {
  id: number;
  amount: number;
  description: string;
  date: string; // ISO date string
  category_id: number;
  category?: Category; // Optional populated field
}

export interface MonthlySummary {
  month: string; // e.g., "2024-02"
  total_expenses: number;
  category_breakdown: Record<string, number>; // category_name -> total_amount
}

// Auth Types

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
  user: User;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
}

// Form Schemas

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  name: z.string().min(1, 'Name is required'),
});

export const categorySchema = z.object({
  name: z.string().min(1, 'Category name is required'),
  color: z.string().optional(),
});

export const expenseSchema = z.object({
  amount: z.number().positive('Amount must be positive'),
  description: z.string().min(1, 'Description is required'),
  date: z.string().min(1, 'Date is required'), // or z.date()
  category_id: z.number().positive('Category is required'),
});

// State Types

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface CategoriesState {
  categories: Category[];
  isLoading: boolean;
  error: string | null;
}

export interface ExpensesState {
  expenses: Expense[];
  isLoading: boolean;
  error: string | null;
}

// Enums if needed

export const ExpenseType = {
  INCOME: 'income',
  EXPENSE: 'expense',
} as const;

export type ExpenseType = typeof ExpenseType[keyof typeof ExpenseType];

// But for simplicity, assuming expense tracker focuses on expenses, not income.
