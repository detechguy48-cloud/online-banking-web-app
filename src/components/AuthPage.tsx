import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User } from '../types';
import { getUsers, createUser, setCurrentUserId } from '../utils/store';
import { EyeIcon, EyeOffIcon, ArrowRightIcon, Loader2Icon } from 'lucide-react';
interface AuthPageProps {
  onLogin: (user: User) => void;
}
export function AuthPage({ onLogin }: AuthPageProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  // Form states
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    try {
      const users = getUsers();
      if (isLogin) {
        const user = Object.values(users).find((u) => u.username === username);
        if (!user || user.passwordHash !== btoa(password)) {
          throw new Error('Invalid username or password');
        }
        setCurrentUserId(user.id);
        onLogin(user);
      } else {
        if (password !== confirmPassword) {
          throw new Error('Passwords do not match');
        }
        if (Object.values(users).some((u) => u.username === username)) {
          throw new Error('Username already exists');
        }
        if (Object.values(users).some((u) => u.email === email)) {
          throw new Error('Email already exists');
        }
        const newUser = createUser({
          username,
          fullName,
          email,
          passwordHash: btoa(password) // Mock hash
        });
        setCurrentUserId(newUser.id);
        onLogin(newUser);
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };
  const toggleMode = () => {
    setIsLogin(!isLogin);
    setError('');
    setUsername('');
    setPassword('');
    setFullName('');
    setEmail('');
    setConfirmPassword('');
  };
  return (
    <div className="min-h-screen w-full relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            opacity: [0.15, 0.3, 0.15]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear'
          }}
          className="absolute -top-[20%] -left-[10%] w-[70vw] h-[70vw] rounded-full bg-blue-400/20 blur-[120px]" />
        
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            rotate: [0, -90, 0],
            opacity: [0.1, 0.25, 0.1]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear'
          }}
          className="absolute top-[20%] -right-[20%] w-[60vw] h-[60vw] rounded-full bg-purple-400/20 blur-[100px]" />
        
        <motion.div
          animate={{
            y: [0, -50, 0],
            opacity: [0.2, 0.35, 0.2]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          className="absolute -bottom-[10%] left-[20%] w-[50vw] h-[50vw] rounded-full bg-sky-300/25 blur-[100px]" />
        
      </div>

      {/* Floating Glass Shapes */}
      <motion.div
        animate={{
          y: [-20, 20, -20],
          rotate: [0, 10, 0]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
        className="absolute top-[15%] left-[15%] w-32 h-32 rounded-2xl bg-white/40 backdrop-blur-md border border-white/50 shadow-lg hidden md:block" />
      
      <motion.div
        animate={{
          y: [20, -20, 20],
          rotate: [0, -15, 0]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1
        }}
        className="absolute bottom-[20%] right-[15%] w-40 h-40 rounded-full bg-white/40 backdrop-blur-md border border-white/50 shadow-lg hidden md:block" />
      

      <div className="relative z-10 w-full max-w-md px-6">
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
            duration: 0.6,
            ease: [0.16, 1, 0.3, 1]
          }}
          className="bg-white/70 backdrop-blur-2xl border border-white/80 shadow-xl rounded-3xl p-8 md:p-10">
          
          <div className="text-center mb-8">
            <div className="w-12 h-12 bg-gray-900 rounded-xl mx-auto flex items-center justify-center mb-4 shadow-lg">
              <span className="font-display font-bold text-2xl text-white">
                N
              </span>
            </div>
            <h1 className="font-display text-3xl font-bold text-gray-900 mb-2">
              {isLogin ? 'Welcome back' : 'Create account'}
            </h1>
            <p className="text-gray-500 text-sm">
              {isLogin ?
              'Enter your details to access your account' :
              'Start your journey with Nexus today'}
            </p>
          </div>

          <AnimatePresence mode="wait">
            {error &&
            <motion.div
              initial={{
                opacity: 0,
                height: 0
              }}
              animate={{
                opacity: 1,
                height: 'auto'
              }}
              exit={{
                opacity: 0,
                height: 0
              }}
              className="bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded-lg mb-6 text-center">
              
                {error}
              </motion.div>
            }
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="space-y-4">
            <AnimatePresence mode="popLayout">
              {!isLogin &&
              <motion.div
                initial={{
                  opacity: 0,
                  x: -20,
                  height: 0
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                  height: 'auto'
                }}
                exit={{
                  opacity: 0,
                  x: 20,
                  height: 0
                }}
                className="space-y-4">
                
                  <div>
                    <label className="block text-gray-700 text-xs font-semibold mb-1.5 uppercase tracking-wider">
                      Full Name
                    </label>
                    <input
                    type="text"
                    required={!isLogin}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white/60 border border-gray-200 text-gray-900 placeholder:text-gray-400 focus:bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                    placeholder="John Doe" />
                  
                  </div>
                  <div>
                    <label className="block text-gray-700 text-xs font-semibold mb-1.5 uppercase tracking-wider">
                      Email
                    </label>
                    <input
                    type="email"
                    required={!isLogin}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white/60 border border-gray-200 text-gray-900 placeholder:text-gray-400 focus:bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                    placeholder="john@example.com" />
                  
                  </div>
                </motion.div>
              }
            </AnimatePresence>

            <div>
              <label className="block text-gray-700 text-xs font-semibold mb-1.5 uppercase tracking-wider">
                Username
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white/60 border border-gray-200 text-gray-900 placeholder:text-gray-400 focus:bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                placeholder="johndoe" />
              
            </div>

            <div>
              <label className="block text-gray-700 text-xs font-semibold mb-1.5 uppercase tracking-wider">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/60 border border-gray-200 text-gray-900 placeholder:text-gray-400 focus:bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition-all pr-12"
                  placeholder="••••••••" />
                
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition-colors">
                  
                  {showPassword ?
                  <EyeOffIcon size={18} /> :

                  <EyeIcon size={18} />
                  }
                </button>
              </div>
            </div>

            <AnimatePresence mode="popLayout">
              {!isLogin &&
              <motion.div
                initial={{
                  opacity: 0,
                  x: -20,
                  height: 0
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                  height: 'auto'
                }}
                exit={{
                  opacity: 0,
                  x: 20,
                  height: 0
                }}>
                
                  <label className="block text-gray-700 text-xs font-semibold mb-1.5 uppercase tracking-wider mt-4">
                    Confirm Password
                  </label>
                  <input
                  type={showPassword ? 'text' : 'password'}
                  required={!isLogin}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/60 border border-gray-200 text-gray-900 placeholder:text-gray-400 focus:bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                  placeholder="••••••••" />
                
                </motion.div>
              }
            </AnimatePresence>

            {isLogin &&
            <div className="flex justify-end pt-1">
                <a
                href="#"
                className="text-gray-400 text-xs hover:text-gray-700 transition-colors">
                
                  Forgot password?
                </a>
              </div>
            }

            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-6 py-3.5 px-4 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-800 transition-all flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed shadow-md">
              
              {isLoading ?
              <Loader2Icon className="animate-spin" size={20} /> :

              <>
                  {isLogin ? 'Sign In' : 'Create Account'}
                  <ArrowRightIcon
                  size={18}
                  className="group-hover:translate-x-1 transition-transform" />
                
                </>
              }
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-gray-500 text-sm">
              {isLogin ?
              "Don't have an account? " :
              'Already have an account? '}
              <button
                onClick={toggleMode}
                className="text-gray-900 font-semibold hover:underline">
                
                {isLogin ? 'Sign up' : 'Log in'}
              </button>
            </p>
          </div>
        </motion.div>
      </div>
    </div>);

}