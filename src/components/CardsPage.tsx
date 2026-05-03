import React from 'react';
import { motion } from 'framer-motion';
import { User } from '../types';
import { BankCard } from './BankCard';
import { PlusIcon, SettingsIcon, LockIcon, EyeIcon } from 'lucide-react';
interface CardsPageProps {
  user: User;
}
export function CardsPage({ user }: CardsPageProps) {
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
      className="max-w-5xl mx-auto">
      
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink dark:text-white tracking-tight">
            My Cards
          </h1>
          <p className="text-sm text-ink-3 dark:text-ink-4 mt-1">
            Manage your physical and virtual cards.
          </p>
        </div>
        <button className="bg-ink dark:bg-white text-white dark:text-ink px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity">
          <PlusIcon size={16} />
          Add New Card
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="space-y-4">
          <BankCard
            cardNumber={user.cardNumber}
            cardHolder={user.fullName}
            expiry={user.cardExpiry} />
          
          <div className="bg-white dark:bg-surface border border-border rounded-xl p-2 shadow-sm flex justify-between">
            <button className="flex-1 flex flex-col items-center gap-1.5 p-2 rounded-lg hover:bg-surface-2 dark:hover:bg-surface-2 transition-colors text-ink-3 dark:text-ink-4 hover:text-ink dark:hover:text-white">
              <EyeIcon size={18} />
              <span className="text-[0.7rem] font-semibold">Details</span>
            </button>
            <button className="flex-1 flex flex-col items-center gap-1.5 p-2 rounded-lg hover:bg-surface-2 dark:hover:bg-surface-2 transition-colors text-ink-3 dark:text-ink-4 hover:text-ink dark:hover:text-white">
              <LockIcon size={18} />
              <span className="text-[0.7rem] font-semibold">Freeze</span>
            </button>
            <button className="flex-1 flex flex-col items-center gap-1.5 p-2 rounded-lg hover:bg-surface-2 dark:hover:bg-surface-2 transition-colors text-ink-3 dark:text-ink-4 hover:text-ink dark:hover:text-white">
              <SettingsIcon size={18} />
              <span className="text-[0.7rem] font-semibold">Settings</span>
            </button>
          </div>
        </div>

        {/* Placeholder for a virtual card */}
        <div className="space-y-4 opacity-70 hover:opacity-100 transition-opacity">
          <motion.div className="bg-gradient-to-br from-blue-mid to-purple rounded-2xl p-6 text-white relative overflow-hidden cursor-pointer min-h-[180px] flex flex-col justify-between">
            <div className="absolute top-4 right-4 bg-white/20 px-2 py-1 rounded text-[0.6rem] font-bold tracking-wider uppercase backdrop-blur-sm">
              Virtual
            </div>
            <div className="flex justify-between items-start relative z-10">
              <div className="w-8 h-6 bg-white/30 rounded flex items-center justify-center relative backdrop-blur-sm" />
              <div className="font-display font-bold text-lg tracking-wider opacity-90 italic">
                MASTERCARD
              </div>
            </div>
            <div className="relative z-10 mt-6">
              <div className="text-lg tracking-[0.15em] opacity-90 mb-4 font-mono">
                •••• •••• •••• 4289
              </div>
              <div className="flex justify-between items-end">
                <div>
                  <div className="text-[0.65rem] uppercase tracking-widest opacity-60 mb-1">
                    Card Holder
                  </div>
                  <div className="text-sm font-semibold tracking-wider uppercase">
                    {user.fullName}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[0.65rem] uppercase tracking-widest opacity-60 mb-1">
                    Expires
                  </div>
                  <div className="text-sm font-semibold tracking-wider">
                    08/28
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>);

}