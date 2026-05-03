import React, { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { AuthPage } from './components/AuthPage';
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { Dashboard } from './components/Dashboard';
import { TransactionsPage } from './components/TransactionsPage';
import { CardsPage } from './components/CardsPage';
import { SettingsPage } from './components/SettingsPage';
import { User } from './types';
import {
  getCurrentUserId,
  getUsers,
  setCurrentUserId,
  updateUser } from
'./utils/store';
export function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activePage, setActivePage] = useState('dashboard');
  const [isReady, setIsReady] = useState(false);
  useEffect(() => {
    // Check for existing session
    const userId = getCurrentUserId();
    if (userId) {
      const users = getUsers();
      if (users[userId]) {
        setCurrentUser(users[userId]);
      } else {
        setCurrentUserId(null);
      }
    }
    setIsReady(true);
  }, []);
  useEffect(() => {
    // Apply theme to HTML element
    if (currentUser) {
      document.documentElement.setAttribute('data-theme', currentUser.theme);
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  }, [currentUser?.theme]);
  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setActivePage('dashboard');
  };
  const handleLogout = () => {
    setCurrentUserId(null);
    setCurrentUser(null);
  };
  const handleToggleTheme = () => {
    if (currentUser) {
      const newTheme = currentUser.theme === 'light' ? 'dark' : 'light';
      updateUser(currentUser.id, {
        theme: newTheme
      });
      setCurrentUser({
        ...currentUser,
        theme: newTheme
      });
    }
  };
  if (!isReady) return null;
  if (!currentUser) {
    return <AuthPage onLogin={handleLogin} />;
  }
  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard user={currentUser} onNavigate={setActivePage} />;
      case 'transactions':
        return <TransactionsPage user={currentUser} />;
      case 'cards':
        return <CardsPage user={currentUser} />;
      case 'settings':
        return (
          <SettingsPage user={currentUser} onToggleTheme={handleToggleTheme} />);

      default:
        return (
          <div className="flex flex-col items-center justify-center h-64 text-ink-4">
            <h2 className="text-xl font-display font-bold mb-2">Coming Soon</h2>
            <p className="text-sm">
              This section is currently under development.
            </p>
          </div>);

    }
  };
  return (
    <div className="flex min-h-screen bg-off-white dark:bg-off-white transition-colors duration-300">
      <Sidebar
        user={currentUser}
        activePage={activePage}
        onNavigate={setActivePage}
        onLogout={handleLogout} />
      

      <main className="flex-1 ml-sidebar flex flex-col min-h-screen relative">
        <Topbar user={currentUser} onToggleTheme={handleToggleTheme} />

        <div className="p-7 flex-1 overflow-x-hidden">
          <AnimatePresence mode="wait">{renderPage()}</AnimatePresence>
        </div>
      </main>
    </div>);

}