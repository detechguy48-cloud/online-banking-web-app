import { User, Transaction } from '../types';

const USERS_KEY = 'nexus_users';
const CURRENT_USER_ID_KEY = 'nexus_current_user_id';

// Helper to generate random transactions
const generateMockTransactions = (): Transaction[] => {
  const categories: {
    name: Transaction['category'];
    type: Transaction['type'];
  }[] = [
  { name: 'Income', type: 'credit' },
  { name: 'Shopping', type: 'debit' },
  { name: 'Food', type: 'debit' },
  { name: 'Bills', type: 'debit' },
  { name: 'Transfer', type: 'debit' },
  { name: 'Entertainment', type: 'debit' }];


  const transactions: Transaction[] = [];
  const now = new Date();

  for (let i = 0; i < 15; i++) {
    const cat = categories[Math.floor(Math.random() * categories.length)];
    const amount =
    cat.type === 'credit' ?
    Math.floor(Math.random() * 5000) + 1000 :
    Math.floor(Math.random() * 500) + 10;

    const date = new Date(
      now.getTime() - Math.random() * 30 * 24 * 60 * 60 * 1000
    );

    transactions.push({
      id: `txn_${Math.random().toString(36).substr(2, 9)}`,
      title: cat.name === 'Income' ? 'Salary Deposit' : `${cat.name} Expense`,
      amount,
      date: date.toISOString(),
      type: cat.type,
      category: cat.name
    });
  }

  return transactions.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
};

export const getUsers = (): Record<string, User> => {
  const data = localStorage.getItem(USERS_KEY);
  return data ? JSON.parse(data) : {};
};

export const saveUsers = (users: Record<string, User>) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const getCurrentUserId = (): string | null => {
  return localStorage.getItem(CURRENT_USER_ID_KEY);
};

export const setCurrentUserId = (id: string | null) => {
  if (id) {
    localStorage.setItem(CURRENT_USER_ID_KEY, id);
  } else {
    localStorage.removeItem(CURRENT_USER_ID_KEY);
  }
};

export const createUser = (
userData: Omit<
  User,
  'id' |
  'balance' |
  'monthlyIncome' |
  'monthlyExpenses' |
  'savings' |
  'cardNumber' |
  'cardExpiry' |
  'transactions' |
  'theme'>)

: User => {
  const users = getUsers();
  const id = `usr_${Math.random().toString(36).substr(2, 9)}`;

  const balance = Math.floor(Math.random() * 40000) + 10000;
  const monthlyIncome = Math.floor(Math.random() * 8000) + 4000;
  const monthlyExpenses = Math.floor(Math.random() * 4000) + 1000;
  const savings = Math.floor(balance * 0.3);

  const cardNumber = `4${Math.floor(Math.random() * 9000) + 1000} ${Math.floor(Math.random() * 9000) + 1000} ${Math.floor(Math.random() * 9000) + 1000} ${Math.floor(Math.random() * 9000) + 1000}`;
  const cardExpiry = `12/${Math.floor(Math.random() * 5) + 26}`;

  const newUser: User = {
    ...userData,
    id,
    balance,
    monthlyIncome,
    monthlyExpenses,
    savings,
    cardNumber,
    cardExpiry,
    transactions: generateMockTransactions(),
    theme: 'light'
  };

  users[id] = newUser;
  saveUsers(users);
  return newUser;
};

export const updateUser = (id: string, updates: Partial<User>) => {
  const users = getUsers();
  if (users[id]) {
    users[id] = { ...users[id], ...updates };
    saveUsers(users);
  }
};