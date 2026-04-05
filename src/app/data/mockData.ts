import { Transaction } from '../types';

export const categories = {
  income: ['Salary', 'Freelance', 'Investment', 'Bonus', 'Other Income'],
  expense: ['Food & Dining', 'Transportation', 'Shopping', 'Entertainment', 'Bills & Utilities', 'Healthcare', 'Education', 'Travel', 'Other Expense']
};

export const generateMockTransactions = (): Transaction[] => {
  const transactions: Transaction[] = [];
  const now = new Date();
  
  // Generate transactions for the last 6 months
  for (let i = 0; i < 120; i++) {
    const date = new Date(now);
    date.setDate(date.getDate() - Math.floor(Math.random() * 180));
    
    const isIncome = Math.random() > 0.7;
    const type = isIncome ? 'income' : 'expense';
    const categoryList = isIncome ? categories.income : categories.expense;
    const category = categoryList[Math.floor(Math.random() * categoryList.length)];
    
    let amount: number;
    if (isIncome) {
      // Income ranges from $500 to $8000
      amount = Math.floor(Math.random() * 7500) + 500;
    } else {
      // Expenses range from $10 to $1500
      amount = Math.floor(Math.random() * 1490) + 10;
    }
    
    const descriptions: Record<string, string[]> = {
      'Salary': ['Monthly salary', 'Paycheck'],
      'Freelance': ['Freelance project', 'Client payment', 'Consulting fee'],
      'Investment': ['Stock dividend', 'Bond interest', 'Crypto gain'],
      'Bonus': ['Performance bonus', 'Year-end bonus'],
      'Other Income': ['Gift', 'Refund', 'Cashback'],
      'Food & Dining': ['Grocery shopping', 'Restaurant', 'Coffee shop', 'Food delivery'],
      'Transportation': ['Gas', 'Uber ride', 'Public transit', 'Car maintenance'],
      'Shopping': ['Clothing', 'Electronics', 'Home goods', 'Online shopping'],
      'Entertainment': ['Movie tickets', 'Streaming service', 'Concert', 'Gaming'],
      'Bills & Utilities': ['Electricity bill', 'Internet bill', 'Water bill', 'Phone bill'],
      'Healthcare': ['Doctor visit', 'Pharmacy', 'Health insurance', 'Gym membership'],
      'Education': ['Course fee', 'Books', 'Online subscription'],
      'Travel': ['Flight ticket', 'Hotel', 'Vacation', 'Weekend trip'],
      'Other Expense': ['Miscellaneous', 'Emergency expense']
    };
    
    const description = descriptions[category]?.[Math.floor(Math.random() * descriptions[category].length)] || category;
    
    transactions.push({
      id: `txn-${i + 1}`,
      date: date.toISOString().split('T')[0],
      amount,
      category,
      type,
      description
    });
  }
  
  // Sort by date descending (newest first)
  return transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};
