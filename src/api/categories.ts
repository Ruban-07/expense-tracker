import api from './client';
import type { Category } from '@/types';

export const categoriesApi = {
  getCategories: () => api.get<Category[]>('/categories'),
  createCategory: (data: Omit<Category, 'id'>) => api.post<Category>('/categories', data),
  updateCategory: (id: number, data: Partial<Category>) => api.put<Category>(`/categories/${id}`, data),
  deleteCategory: (id: number) => api.delete(`/categories/${id}`),
};
