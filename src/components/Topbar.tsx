import React from 'react';
import { SearchIcon, BellIcon, MoonIcon, SunIcon } from 'lucide-react';
import { User } from '../types';
interface TopbarProps {
  user: User;
  onToggleTheme: () => void;
}
export function Topbar({ user, onToggleTheme }: TopbarProps) {
  return (
    <header className="h-topbar bg-white/85 dark:bg-surface/85 backdrop-blur-xl border-b border-border sticky top-0 z-50 flex items-center px-7 gap-4 transition-colors duration-300">
      <div className="flex-1">
        <div className="text-sm text-ink-3 dark:text-ink-4">
          Good morning,{' '}
          <strong className="text-ink dark:text-white font-semibold">
            {user.fullName.split(' ')[0]}
          </strong>
        </div>
      </div>

      <div className="flex items-center gap-2 bg-surface dark:bg-surface-2 border border-transparent focus-within:bg-white dark:focus-within:bg-surface focus-within:border-blue-mid focus-within:ring-2 focus-within:ring-blue-glow rounded-full px-3.5 h-9 w-[230px] focus-within:w-[290px] transition-all duration-200">
        <SearchIcon size={16} className="text-ink-4 shrink-0" />
        <input
          type="text"
          placeholder="Search transactions, cards..."
          className="bg-transparent border-none text-[0.82rem] text-ink dark:text-white w-full focus:outline-none placeholder:text-ink-4 ml-2" />
        
      </div>

      <div className="flex items-center gap-1.5 ml-2">
        <button
          onClick={onToggleTheme}
          className="w-9 h-9 rounded-full flex items-center justify-center text-ink-3 hover:bg-surface hover:text-ink dark:text-ink-4 dark:hover:bg-surface-2 dark:hover:text-white transition-colors">
          
          {user.theme === 'dark' ?
          <SunIcon size={18} /> :

          <MoonIcon size={18} />
          }
        </button>

        <button className="w-9 h-9 rounded-full flex items-center justify-center text-ink-3 hover:bg-surface hover:text-ink dark:text-ink-4 dark:hover:bg-surface-2 dark:hover:text-white transition-colors relative">
          <BellIcon size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red rounded-full border-[1.5px] border-white dark:border-surface animate-pulse" />
        </button>
      </div>
    </header>);

}