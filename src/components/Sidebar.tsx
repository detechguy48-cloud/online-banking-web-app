import React from 'react';
import { motion } from 'framer-motion';
import {
  LayoutDashboardIcon,
  ArrowLeftRightIcon,
  CreditCardIcon,
  SendIcon,
  TrendingUpIcon,
  PiggyBankIcon,
  PieChartIcon,
  SettingsIcon,
  LogOutIcon } from
'lucide-react';
import { User } from '../types';
interface SidebarProps {
  user: User;
  activePage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
}
const navItems = [
{
  id: 'dashboard',
  label: 'Dashboard',
  icon: LayoutDashboardIcon
},
{
  id: 'transactions',
  label: 'Transactions',
  icon: ArrowLeftRightIcon,
  badge: '3'
},
{
  id: 'cards',
  label: 'Cards',
  icon: CreditCardIcon
},
{
  id: 'payments',
  label: 'Payments',
  icon: SendIcon
},
{
  id: 'investments',
  label: 'Investments',
  icon: TrendingUpIcon
},
{
  id: 'savings',
  label: 'Savings',
  icon: PiggyBankIcon
},
{
  id: 'analytics',
  label: 'Analytics',
  icon: PieChartIcon
}];

export function Sidebar({
  user,
  activePage,
  onNavigate,
  onLogout
}: SidebarProps) {
  return (
    <motion.aside
      initial={{
        x: -250
      }}
      animate={{
        x: 0
      }}
      transition={{
        duration: 0.4,
        ease: [0.16, 1, 0.3, 1]
      }}
      className="w-sidebar h-screen fixed left-0 top-0 bg-white border-r border-border flex flex-col z-[100] transition-colors duration-300 dark:bg-surface dark:border-border">
      
      <div className="h-topbar flex items-center px-5 border-b border-border gap-3">
        <div className="w-8 h-8 bg-ink rounded-lg flex items-center justify-center dark:bg-white transition-colors">
          <span className="font-display font-bold text-white dark:text-ink text-lg leading-none">
            N
          </span>
        </div>
        <span className="font-display font-bold text-lg tracking-tight text-ink dark:text-white">
          Nexus
        </span>
      </div>

      <div className="flex-1 px-3 py-4 overflow-y-auto no-scrollbar flex flex-col gap-1">
        <div className="text-[0.66rem] font-bold tracking-widest uppercase text-ink-4 px-3 pt-3 pb-1">
          Main Menu
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all relative group ${isActive ? 'bg-blue-light text-blue-mid dark:bg-blue-mid/10 dark:text-blue-400 font-semibold' : 'text-ink-3 hover:bg-surface hover:text-ink dark:hover:bg-surface-2 dark:hover:text-white'}`}>
              
              <Icon
                size={18}
                className={
                isActive ?
                'text-blue-mid dark:text-blue-400' :
                'text-ink-4 group-hover:text-ink-3 dark:group-hover:text-ink-2'
                } />
              
              {item.label}
              {item.badge &&
              <span className="ml-auto bg-red text-white text-[0.62rem] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                  {item.badge}
                </span>
              }
              {isActive &&
              <motion.div
                layoutId="activeNav"
                className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-blue-mid rounded-r-full" />

              }
            </button>);

        })}

        <div className="mt-6 text-[0.66rem] font-bold tracking-widest uppercase text-ink-4 px-3 pt-3 pb-1">
          Preferences
        </div>

        <button
          onClick={() => onNavigate('settings')}
          className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all group ${activePage === 'settings' ? 'bg-blue-light text-blue-mid dark:bg-blue-mid/10 dark:text-blue-400 font-semibold' : 'text-ink-3 hover:bg-surface hover:text-ink dark:hover:bg-surface-2 dark:hover:text-white'}`}>
          
          <SettingsIcon
            size={18}
            className={
            activePage === 'settings' ?
            'text-blue-mid dark:text-blue-400' :
            'text-ink-4 group-hover:text-ink-3 dark:group-hover:text-ink-2'
            } />
          
          Settings
        </button>
      </div>

      <div className="p-3 border-t border-border">
        <div className="flex items-center gap-3 p-2.5 rounded-md hover:bg-surface dark:hover:bg-surface-2 transition-colors cursor-pointer group">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue to-purple flex items-center justify-center text-white font-display font-bold text-xs shrink-0">
            {user.fullName.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[0.82rem] font-semibold text-ink dark:text-white truncate">
              {user.fullName}
            </div>
            <div className="text-[0.7rem] text-ink-4 truncate">
              @{user.username}
            </div>
          </div>
          <button
            onClick={onLogout}
            className="p-1.5 text-ink-4 hover:text-red transition-colors rounded-md hover:bg-red-light dark:hover:bg-red-500/10"
            title="Log out">
            
            <LogOutIcon size={16} />
          </button>
        </div>
      </div>
    </motion.aside>);

}