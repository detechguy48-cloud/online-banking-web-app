export type TransactionType = 'credit' | 'debit';
export type TransactionCategory =
'Transfer' |
'Shopping' |
'Food' |
'Bills' |
'Income' |
'Entertainment' |
'Other';

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  date: string;
  type: TransactionType;
  category: TransactionCategory;
  icon?: string;
}

export interface User {
  id: string;
  username: string;
  fullName: string;
  email: string;
  passwordHash: string; // In a real app, never store plain passwords. We'll use a simple mock hash here.
  balance: number;
  monthlyIncome: number;
  monthlyExpenses: number;
  savings: number;
  cardNumber: string;
  cardExpiry: string;
  transactions: Transaction[];
  theme: 'light' | 'dark';
}