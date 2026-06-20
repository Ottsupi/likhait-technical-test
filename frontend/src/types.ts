/**
 * Type definitions for the Expense Tracking System
 */

export interface Expense {
  id: number;
  payer_name: string;
  amount: number;
  description: string;
  category: Category;
  date: string;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: number;
  name: string;
  emoji_icon: string;
}

export interface ExpenseFormData {
  payer_name: string;
  amount: string;
  description: string;
  category: Category | undefined;
  date: string;
}

export interface MonthlySummary {
  totalExpenses: number;
  categoryBreakdown: CategoryBreakdown[];
  topCategories: TopCategory[];
}

export interface CategoryBreakdown {
  category: string;
  total: number;
  percentage: number;
}

export interface TopCategory {
  category: string;
  total: number;
  count: number;
}

export interface DayExpenses {
  day: number;
  expenses: Expense[];
  total: number;
}
