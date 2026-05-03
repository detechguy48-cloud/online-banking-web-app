import React from 'react';
import { motion } from 'framer-motion';
import { User } from '../types';
import { BalanceHero } from './BalanceHero';
import { StatCard } from './StatCard';
import { BankCard } from './BankCard';
import { TransactionList } from './TransactionList';
import {
  WalletIcon,
  TrendingUpIcon,
  TrendingDownIcon,
  PiggyBankIcon,
  SendIcon,
  FileTextIcon,
  BarChart2Icon,
  ShieldIcon,
  MoreHorizontalIcon,
  ChevronRightIcon } from
'lucide-react';
interface DashboardProps {
  user: User;
  onNavigate: (page: string) => void;
}
export function Dashboard({ user, onNavigate }: DashboardProps) {
  const quickActions = [
  {
    label: 'Transfer',
    icon: SendIcon
  },
  {
    label: 'Pay Bills',
    icon: FileTextIcon
  },
  {
    label: 'Invest',
    icon: BarChart2Icon
  },
  {
    label: 'Save',
    icon: ShieldIcon
  },
  {
    label: 'More',
    icon: MoreHorizontalIcon
  }];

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
      className="max-w-6xl mx-auto">
      
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-ink dark:text-white tracking-tight">
          Overview
        </h1>
        <p className="text-sm text-ink-3 dark:text-ink-4 mt-1">
          Here's what's happening with your finances today.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <BalanceHero balance={user.balance} />
        </div>
        <div className="hidden lg:block">
          <BankCard
            cardNumber={user.cardNumber}
            cardHolder={user.fullName}
            expiry={user.cardExpiry}
            delay={0.2} />
          
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Total Balance"
          amount={user.balance}
          trend={2.4}
          icon={<WalletIcon size={20} />}
          color="blue"
          delay={0.1} />
        
        <StatCard
          title="Monthly Income"
          amount={user.monthlyIncome}
          trend={5.2}
          icon={<TrendingUpIcon size={20} />}
          color="green"
          delay={0.2} />
        
        <StatCard
          title="Monthly Expenses"
          amount={user.monthlyExpenses}
          trend={-1.8}
          icon={<TrendingDownIcon size={20} />}
          color="red"
          delay={0.3} />
        
        <StatCard
          title="Total Savings"
          amount={user.savings}
          trend={4.1}
          icon={<PiggyBankIcon size={20} />}
          color="amber"
          delay={0.4} />
        
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Quick Actions */}
          <div className="bg-white dark:bg-surface border border-border rounded-xl p-5 shadow-sm">
            <h2 className="text-sm font-bold text-ink dark:text-white mb-4">
              Quick Actions
            </h2>
            <div className="grid grid-cols-5 gap-2">
              {quickActions.map((action, i) => {
                const Icon = action.icon;
                return (
                  <motion.button
                    key={action.label}
                    initial={{
                      opacity: 0,
                      y: 10
                    }}
                    animate={{
                      opacity: 1,
                      y: 0
                    }}
                    transition={{
                      delay: 0.3 + i * 0.05
                    }}
                    className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-surface-2 dark:hover:bg-surface-2 transition-all group">
                    
                    <div className="w-10 h-10 rounded-xl bg-surface dark:bg-surface-2 flex items-center justify-center text-ink-3 dark:text-ink-4 group-hover:bg-blue-light group-hover:text-blue-mid dark:group-hover:bg-blue-mid/20 dark:group-hover:text-blue-400 transition-colors">
                      <Icon size={20} />
                    </div>
                    <span className="text-[0.7rem] font-semibold text-ink-2 dark:text-ink-4 text-center">
                      {action.label}
                    </span>
                  </motion.button>);

              })}
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="bg-white dark:bg-surface border border-border rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold text-ink dark:text-white">
                Recent Transactions
              </h2>
              <button
                onClick={() => onNavigate('transactions')}
                className="text-xs font-semibold text-blue-mid hover:opacity-80 transition-opacity flex items-center">
                
                View All <ChevronRightIcon size={14} />
              </button>
            </div>
            <TransactionList transactions={user.transactions} limit={5} />
          </div>
        </div>

        <div className="space-y-6">
          {/* Mobile Bank Card (shows only on small screens) */}
          <div className="lg:hidden">
            <BankCard
              cardNumber={user.cardNumber}
              cardHolder={user.fullName}
              expiry={user.cardExpiry} />
            
          </div>

          {/* Spending Insights */}
          <div className="bg-white dark:bg-surface border border-border rounded-xl p-5 shadow-sm">
            <h2 className="text-sm font-bold text-ink dark:text-white mb-4">
              Spending Insights
            </h2>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-semibold text-ink-3 dark:text-ink-4">
                    Shopping
                  </span>
                  <span className="font-bold text-ink dark:text-white">
                    45%
                  </span>
                </div>
                <div className="h-1.5 bg-surface-2 dark:bg-surface-2 rounded-full overflow-hidden">
                  <motion.div
                    initial={{
                      width: 0
                    }}
                    animate={{
                      width: '45%'
                    }}
                    transition={{
                      duration: 1,
                      delay: 0.5
                    }}
                    className="h-full bg-purple rounded-full" />
                  
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-semibold text-ink-3 dark:text-ink-4">
                    Food & Dining
                  </span>
                  <span className="font-bold text-ink dark:text-white">
                    30%
                  </span>
                </div>
                <div className="h-1.5 bg-surface-2 dark:bg-surface-2 rounded-full overflow-hidden">
                  <motion.div
                    initial={{
                      width: 0
                    }}
                    animate={{
                      width: '30%'
                    }}
                    transition={{
                      duration: 1,
                      delay: 0.6
                    }}
                    className="h-full bg-amber rounded-full" />
                  
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-semibold text-ink-3 dark:text-ink-4">
                    Bills & Utilities
                  </span>
                  <span className="font-bold text-ink dark:text-white">
                    15%
                  </span>
                </div>
                <div className="h-1.5 bg-surface-2 dark:bg-surface-2 rounded-full overflow-hidden">
                  <motion.div
                    initial={{
                      width: 0
                    }}
                    animate={{
                      width: '15%'
                    }}
                    transition={{
                      duration: 1,
                      delay: 0.7
                    }}
                    className="h-full bg-blue-mid rounded-full" />
                  
                </div>
              </div>
            </div>

            <div className="mt-6 p-3 bg-blue-light dark:bg-blue-mid/10 rounded-lg flex items-start gap-3">
              <div className="text-xl">💡</div>
              <div>
                <div className="text-xs font-bold text-ink dark:text-white mb-0.5">
                  Great job!
                </div>
                <div className="text-[0.7rem] text-ink-3 dark:text-ink-4 leading-relaxed">
                  Your spending on Food & Dining is down 12% compared to last
                  month.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>);

}