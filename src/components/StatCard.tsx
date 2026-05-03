import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRightIcon, ArrowDownRightIcon } from 'lucide-react';
interface StatCardProps {
  title: string;
  amount: number;
  trend: number;
  icon: React.ReactNode;
  color: 'blue' | 'green' | 'amber' | 'red';
  delay?: number;
}
export function StatCard({
  title,
  amount,
  trend,
  icon,
  color,
  delay = 0
}: StatCardProps) {
  const isPositive = trend >= 0;
  const colorMap = {
    blue: 'bg-blue-light text-blue dark:bg-blue-mid/20 dark:text-blue-400',
    green: 'bg-green-light text-green dark:bg-green/20 dark:text-green-400',
    amber: 'bg-amber-light text-amber dark:bg-amber/20 dark:text-amber-400',
    red: 'bg-red-light text-red dark:bg-red/20 dark:text-red-400'
  };
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      transition={{
        duration: 0.4,
        delay
      }}
      className="bg-white dark:bg-surface border border-border rounded-xl p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all cursor-default">
      
      <div
        className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3.5 ${colorMap[color]}`}>
        
        {icon}
      </div>

      <div className="text-[0.76rem] font-semibold text-ink-3 dark:text-ink-4 tracking-wide uppercase mb-1">
        {title}
      </div>

      <div className="font-display text-2xl font-bold text-ink dark:text-white tracking-tight mb-2">
        $
        {amount.toLocaleString('en-US', {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })}
      </div>

      <div
        className={`inline-flex items-center gap-1 text-[0.74rem] font-semibold px-2 py-0.5 rounded-full ${isPositive ? 'bg-green-light text-green dark:bg-green/10 dark:text-green-400' : 'bg-red-light text-red dark:bg-red/10 dark:text-red-400'}`}>
        
        {isPositive ?
        <ArrowUpRightIcon size={12} /> :

        <ArrowDownRightIcon size={12} />
        }
        {Math.abs(trend)}%
      </div>
    </motion.div>);

}