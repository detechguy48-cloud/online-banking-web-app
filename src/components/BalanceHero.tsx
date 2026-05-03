import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRightIcon, ArrowDownRightIcon, PlusIcon } from 'lucide-react';
interface BalanceHeroProps {
  balance: number;
}
export function BalanceHero({ balance }: BalanceHeroProps) {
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
        duration: 0.5,
        delay: 0.1
      }}
      className="bg-ink dark:bg-surface-2 text-white rounded-2xl p-8 relative overflow-hidden min-h-[185px] shadow-lg">
      
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[150%] bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.45)_0%,transparent_65%)]" />
        <div className="absolute bottom-[-30%] left-[-10%] w-[50%] h-[120%] bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.22)_0%,transparent_60%)]" />
      </div>

      <div className="relative z-10">
        <div className="text-[0.75rem] font-semibold text-white/50 tracking-widest uppercase mb-2">
          Total Balance
        </div>

        <div className="flex items-baseline gap-1 mb-1">
          <span className="text-xl opacity-60">$</span>
          <motion.span
            initial={{
              opacity: 0,
              scale: 0.9
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            transition={{
              duration: 0.5,
              delay: 0.2
            }}
            className="font-display text-5xl font-bold tracking-tight">
            
            {balance.toLocaleString('en-US', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            })}
          </motion.span>
        </div>

        <div className="text-sm text-white/50 flex items-center gap-2">
          <span className="text-green-400 font-semibold flex items-center">
            <ArrowUpRightIcon size={14} className="mr-0.5" />
            2.4%
          </span>
          vs last month
        </div>

        <div className="flex gap-3 mt-6 flex-wrap">
          <button className="px-5 py-2.5 bg-white text-ink rounded-full text-[0.82rem] font-semibold flex items-center gap-2 hover:bg-white/90 hover:-translate-y-0.5 transition-all shadow-[0_4px_14px_rgba(0,0,0,0.22)]">
            <ArrowUpRightIcon size={16} />
            Send
          </button>
          <button className="px-5 py-2.5 bg-white/10 border border-white/20 text-white rounded-full text-[0.82rem] font-semibold flex items-center gap-2 hover:bg-white/20 hover:-translate-y-0.5 transition-all">
            <ArrowDownRightIcon size={16} />
            Receive
          </button>
          <button className="px-5 py-2.5 bg-white/10 border border-white/20 text-white rounded-full text-[0.82rem] font-semibold flex items-center gap-2 hover:bg-white/20 hover:-translate-y-0.5 transition-all">
            <PlusIcon size={16} />
            Top Up
          </button>
        </div>
      </div>
    </motion.div>);

}