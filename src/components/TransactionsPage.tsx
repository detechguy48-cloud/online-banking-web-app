import React from 'react';
import { motion } from 'framer-motion';
import { User } from '../types';
import { TransactionList } from './TransactionList';
interface TransactionsPageProps {
  user: User;
}
export function TransactionsPage({ user }: TransactionsPageProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 10
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      exit={{
        opacity: 0,
        y: -10
      }}
      transition={{
        duration: 0.3
      }}
      className="max-w-4xl mx-auto">
      
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink dark:text-white tracking-tight">
            Transactions
          </h1>
          <p className="text-sm text-ink-3 dark:text-ink-4 mt-1">
            View and manage your transaction history.
          </p>
        </div>
        <div className="flex gap-2">
          <select className="bg-white dark:bg-surface border border-border rounded-lg px-3 py-1.5 text-sm outline-none focus:border-blue-mid text-ink dark:text-white">
            <option>All Time</option>
            <option>This Month</option>
            <option>Last Month</option>
          </select>
          <select className="bg-white dark:bg-surface border border-border rounded-lg px-3 py-1.5 text-sm outline-none focus:border-blue-mid text-ink dark:text-white">
            <option>All Types</option>
            <option>Credits</option>
            <option>Debits</option>
          </select>
        </div>
      </div>

      <div className="bg-white dark:bg-surface border border-border rounded-xl p-5 shadow-sm">
        <TransactionList transactions={user.transactions} />
      </div>
    </motion.div>);

}