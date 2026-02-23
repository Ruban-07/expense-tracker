import { create } from 'zustand';
import type { CategoriesState, Category } from '@/types';
import { categoriesApi } from '@/api/categories';

interface CategoriesStore extends CategoriesState {
  fetchCategories: () => Promise<void>;
  addCategory: (category: Omit<Category, 'id'>) => Promise<void>;
  updateCategory: (id: number, category: Partial<Category>) => Promise<void>;
  deleteCategory: (id: number) => Promise<void>;
}

export const useCategoriesStore = create<CategoriesStore>((set) => ({
  categories: [],
  isLoading: false,
  error: null,
  fetchCategories: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await categoriesApi.getCategories();
      set({ categories: response.data, isLoading: false });
    } catch {
      set({ error: 'Failed to fetch categories', isLoading: false });
    }
  },
  addCategory: async (category) => {
    try {
      const response = await categoriesApi.createCategory(category);
      set((state) => ({ categories: [...state.categories, response.data] }));
    } catch {
      set({ error: 'Failed to add category' });
    }
  },
  updateCategory: async (id, category) => {
    try {
      const response = await categoriesApi.updateCategory(id, category);
      set((state) => ({
        categories: state.categories.map((c) => (c.id === id ? response.data : c)),
      }));
    } catch {
      set({ error: 'Failed to update category' });
    }
  },
  deleteCategory: async (id) => {
    try {
      await categoriesApi.deleteCategory(id);
      set((state) => ({
        categories: state.categories.filter((c) => c.id !== id),
      }));
    } catch {
      set({ error: 'Failed to delete category' });
    }
  },
}));
