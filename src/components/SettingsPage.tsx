import React from 'react';
import { motion } from 'framer-motion';
import { User } from '../types';
import { UserIcon, BellIcon, ShieldIcon, MoonIcon, SunIcon } from 'lucide-react';
interface SettingsPageProps {
  user: User;
  onToggleTheme: () => void;
}
export function SettingsPage({ user, onToggleTheme }: SettingsPageProps) {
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
      className="max-w-3xl mx-auto">
      
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-ink dark:text-white tracking-tight">
          Settings
        </h1>
        <p className="text-sm text-ink-3 dark:text-ink-4 mt-1">
          Manage your account preferences.
        </p>
      </div>

      <div className="bg-white dark:bg-surface border border-border rounded-xl overflow-hidden shadow-sm">
        <div className="p-6 border-b border-border flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue to-purple flex items-center justify-center text-white font-display font-bold text-2xl shrink-0">
            {user.fullName.charAt(0)}
          </div>
          <div>
            <h2 className="text-lg font-bold text-ink dark:text-white">
              {user.fullName}
            </h2>
            <p className="text-sm text-ink-4">
              @{user.username} • {user.email}
            </p>
          </div>
          <button className="ml-auto px-4 py-2 bg-surface-2 dark:bg-surface-2 text-ink dark:text-white rounded-lg text-sm font-semibold hover:bg-border transition-colors">
            Edit Profile
          </button>
        </div>

        <div className="p-2">
          <div className="p-4 hover:bg-surface dark:hover:bg-surface-2 rounded-lg transition-colors cursor-pointer flex items-center gap-4 group">
            <div className="w-10 h-10 rounded-full bg-blue-light dark:bg-blue-mid/10 text-blue-mid dark:text-blue-400 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <UserIcon size={20} />
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-ink dark:text-white">
                Personal Information
              </h3>
              <p className="text-xs text-ink-4 mt-0.5">
                Update your name, email, and phone number.
              </p>
            </div>
          </div>

          <div className="p-4 hover:bg-surface dark:hover:bg-surface-2 rounded-lg transition-colors cursor-pointer flex items-center gap-4 group">
            <div className="w-10 h-10 rounded-full bg-purple/10 text-purple dark:bg-purple/20 dark:text-purple-400 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <ShieldIcon size={20} />
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-ink dark:text-white">
                Security
              </h3>
              <p className="text-xs text-ink-4 mt-0.5">
                Change password and set up 2FA.
              </p>
            </div>
          </div>

          <div className="p-4 hover:bg-surface dark:hover:bg-surface-2 rounded-lg transition-colors cursor-pointer flex items-center gap-4 group">
            <div className="w-10 h-10 rounded-full bg-amber-light text-amber dark:bg-amber/20 dark:text-amber-400 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <BellIcon size={20} />
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-ink dark:text-white">
                Notifications
              </h3>
              <p className="text-xs text-ink-4 mt-0.5">
                Manage email and push notifications.
              </p>
            </div>
          </div>

          <div
            onClick={onToggleTheme}
            className="p-4 hover:bg-surface dark:hover:bg-surface-2 rounded-lg transition-colors cursor-pointer flex items-center gap-4 group">
            
            <div className="w-10 h-10 rounded-full bg-ink/5 text-ink dark:bg-white/10 dark:text-white flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              {user.theme === 'dark' ?
              <SunIcon size={20} /> :

              <MoonIcon size={20} />
              }
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-ink dark:text-white">
                Appearance
              </h3>
              <p className="text-xs text-ink-4 mt-0.5">
                Toggle between light and dark mode.
              </p>
            </div>
            <div className="text-xs font-semibold px-2 py-1 bg-surface-2 dark:bg-surface-2 rounded text-ink-3 dark:text-ink-4">
              {user.theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
            </div>
          </div>
        </div>
      </div>
    </motion.div>);

}