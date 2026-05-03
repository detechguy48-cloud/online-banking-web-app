import React from 'react';
import { motion } from 'framer-motion';
import { Transaction } from '../types';
import {
  ShoppingBagIcon,
  UtensilsIcon,
  ZapIcon,
  ArrowRightLeftIcon,
  DollarSignIcon,
  FilmIcon,
  HelpCircleIcon } from
'lucide-react';
interface TransactionListProps {
  transactions: Transaction[];
  limit?: number;
}
const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'Shopping':
      return <ShoppingBagIcon size={18} />;
    case 'Food':
      return <UtensilsIcon size={18} />;
    case 'Bills':
      return <ZapIcon size={18} />;
    case 'Transfer':
      return <ArrowRightLeftIcon size={18} />;
    case 'Income':
      return <DollarSignIcon size={18} />;
    case 'Entertainment':
      return <FilmIcon size={18} />;
    default:
      return <HelpCircleIcon size={18} />;
  }
};
const getCategoryColor = (category: string) => {
  switch (category) {
    case 'Shopping':
      return 'bg-purple/10 text-purple dark:bg-purple/20 dark:text-purple-400';
    case 'Food':
      return 'bg-amber/10 text-amber dark:bg-amber/20 dark:text-amber-400';
    case 'Bills':
      return 'bg-blue/10 text-blue dark:bg-blue/20 dark:text-blue-400';
    case 'Transfer':
      return 'bg-ink/5 text-ink dark:bg-white/10 dark:text-white';
    case 'Income':
      return 'bg-green/10 text-green dark:bg-green/20 dark:text-green-400';
    case 'Entertainment':
      return 'bg-red/10 text-red dark:bg-red/20 dark:text-red-400';
    default:
      return 'bg-surface text-ink-3 dark:bg-surface-2 dark:text-ink-4';
  }
};
export function TransactionList({ transactions, limit }: TransactionListProps) {
  const displayTxns = limit ? transactions.slice(0, limit) : transactions;
  return (
    <div className="flex flex-col">
      {displayTxns.map((txn, index) =>
      <motion.div
        key={txn.id}
        initial={{
          opacity: 0,
          x: -10
        }}
        animate={{
          opacity: 1,
          x: 0
        }}
        transition={{
          duration: 0.3,
          delay: index * 0.05
        }}
        className="flex items-center gap-3 py-3 border-b border-border last:border-0 hover:pl-1 transition-all cursor-pointer group">
        
          <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${getCategoryColor(txn.category)}`}>
          
            {getCategoryIcon(txn.category)}
          </div>

          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold text-ink dark:text-white truncate group-hover:text-blue-mid dark:group-hover:text-blue-400 transition-colors">
              {txn.title}
            </div>
            <div className="text-xs text-ink-4 mt-0.5">
              {new Date(txn.date).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
            </div>
          </div>

          <div className="text-xs font-semibold px-2.5 py-1 rounded-full bg-surface dark:bg-surface-2 text-ink-3 dark:text-ink-4 shrink-0 hidden sm:block">
            {txn.category}
          </div>

          <div
          className={`text-sm font-bold shrink-0 ${txn.type === 'credit' ? 'text-green dark:text-green-400' : 'text-ink dark:text-white'}`}>
          
            {txn.type === 'credit' ? '+' : '-'}$
            {txn.amount.toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          })}
          </div>
        </motion.div>
      )}

      {displayTxns.length === 0 &&
      <div className="py-8 text-center text-ink-4 text-sm">
          No transactions found.
        </div>
      }
    </div>);

}