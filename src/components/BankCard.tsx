import React from 'react';
import { motion } from 'framer-motion';
interface BankCardProps {
  cardNumber: string;
  cardHolder: string;
  expiry: string;
  delay?: number;
}
export function BankCard({
  cardNumber,
  cardHolder,
  expiry,
  delay = 0
}: BankCardProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.95
      }}
      animate={{
        opacity: 1,
        scale: 1
      }}
      transition={{
        duration: 0.5,
        delay
      }}
      className="bg-gradient-to-br from-[#0A0A0F] via-[#1a1a2e] to-[#0f172a] rounded-2xl p-6 text-white relative overflow-hidden cursor-pointer hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.25)] transition-all min-h-[180px] flex flex-col justify-between">
      
      <div className="absolute -top-8 -right-8 w-36 h-36 rounded-full bg-blue-mid/30 blur-xl pointer-events-none" />
      <div className="absolute -bottom-12 left-8 w-44 h-44 rounded-full bg-purple/20 blur-xl pointer-events-none" />

      <div className="flex justify-between items-start relative z-10">
        <div className="w-8 h-6 bg-gradient-to-br from-yellow-300 to-yellow-600 rounded flex items-center justify-center relative">
          <div className="w-4 h-3 border border-black/20 rounded-sm" />
        </div>
        <div className="font-display font-bold text-lg tracking-wider opacity-90 italic">
          VISA
        </div>
      </div>

      <div className="relative z-10 mt-6">
        <div className="text-lg tracking-[0.15em] opacity-90 mb-4 font-mono">
          {cardNumber}
        </div>
        <div className="flex justify-between items-end">
          <div>
            <div className="text-[0.65rem] uppercase tracking-widest opacity-60 mb-1">
              Card Holder
            </div>
            <div className="text-sm font-semibold tracking-wider uppercase">
              {cardHolder}
            </div>
          </div>
          <div className="text-right">
            <div className="text-[0.65rem] uppercase tracking-widest opacity-60 mb-1">
              Expires
            </div>
            <div className="text-sm font-semibold tracking-wider">{expiry}</div>
          </div>
        </div>
      </div>
    </motion.div>);

}