import React, { createContext, useContext, useEffect, useState } from 'react';
import { Transaction, UserRole } from '../types';
import { generateMockTransactions } from '../data/mockData';
import { toast } from 'sonner';

interface AppContextType {
  transactions: Transaction[];
  role: UserRole;
  theme: 'light' | 'dark';
  setRole: (role: UserRole) => void;
  setTheme: (theme: 'light' | 'dark') => void;
  toggleTheme: () => void;
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  updateTransaction: (id: string, transaction: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [role, setRole] = useState<UserRole>('viewer');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  // Initialize data from localStorage or generate mock data
  useEffect(() => {
    const storedTransactions = localStorage.getItem('transactions');
    const storedRole = localStorage.getItem('role') as UserRole;
    const storedTheme = localStorage.getItem('theme') as 'light' | 'dark';

    if (storedTransactions) {
      setTransactions(JSON.parse(storedTransactions));
    } else {
      const mockTransactions = generateMockTransactions();
      setTransactions(mockTransactions);
      localStorage.setItem('transactions', JSON.stringify(mockTransactions));
      toast.success('Welcome! Sample transactions have been loaded.');
    }

    if (storedRole) {
      setRole(storedRole);
    }

    if (storedTheme) {
      setTheme(storedTheme);
      document.documentElement.classList.toggle('dark', storedTheme === 'dark');
    }
  }, []);

  // Persist role changes
  const handleSetRole = (newRole: UserRole) => {
    setRole(newRole);
    localStorage.setItem('role', newRole);
    toast.info(`Switched to ${newRole === 'admin' ? 'Admin' : 'Viewer'} role`);
  };

  // Persist theme changes
  const handleSetTheme = (newTheme: 'light' | 'dark') => {
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    handleSetTheme(newTheme);
    toast.success(`${newTheme === 'dark' ? 'Dark' : 'Light'} mode enabled`);
  };

  // Transaction management functions
  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: `txn-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    };
    const updatedTransactions = [newTransaction, ...transactions];
    setTransactions(updatedTransactions);
    localStorage.setItem('transactions', JSON.stringify(updatedTransactions));
    toast.success('Transaction added successfully');
  };

  const updateTransaction = (id: string, updates: Partial<Transaction>) => {
    const updatedTransactions = transactions.map(t =>
      t.id === id ? { ...t, ...updates } : t
    );
    setTransactions(updatedTransactions);
    localStorage.setItem('transactions', JSON.stringify(updatedTransactions));
    toast.success('Transaction updated successfully');
  };

  const deleteTransaction = (id: string) => {
    const updatedTransactions = transactions.filter(t => t.id !== id);
    setTransactions(updatedTransactions);
    localStorage.setItem('transactions', JSON.stringify(updatedTransactions));
    toast.success('Transaction deleted successfully');
  };

  return (
    <AppContext.Provider
      value={{
        transactions,
        role,
        theme,
        setRole: handleSetRole,
        setTheme: handleSetTheme,
        toggleTheme,
        addTransaction,
        updateTransaction,
        deleteTransaction
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};