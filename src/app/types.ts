export type TransactionType = 'income' | 'expense';
export type UserRole = 'viewer' | 'admin';

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  category: string;
  type: TransactionType;
  description: string;
}

export interface AppState {
  transactions: Transaction[];
  role: UserRole;
  theme: 'light' | 'dark';
}

export interface Filters {
  search: string;
  type: TransactionType | 'all';
  category: string;
  sortBy: 'date' | 'amount';
  sortOrder: 'asc' | 'desc';
}
