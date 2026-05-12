import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageCircle,
  UserPlus,
  LogIn,
  Sparkles,
  Shield,
  Zap,
  Eye,
  EyeOff,
  Lock,
  User,
  ArrowRight,
} from 'lucide-react';
import { useTheme } from '../ThemeProvider';
import { useToast } from './Toast';
import { apiRegister, apiLogin } from '../api';

interface LoginPageProps {
  onLogin: (username: string) => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const { mode } = useTheme();
  const { showToast } = useToast();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const isDark = mode === 'dark';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      showToast('Please fill in all fields', 'warning');
      return;
    }

    setLoading(true);

    try {
      if (isRegister) {
        const result = await apiRegister(username, password);
        if (result === 'REGISTERED') {
          showToast('Account created successfully!', 'success');
          setIsRegister(false);
          setPassword('');
        } else {
          showToast('Registration failed. Try a different username.', 'error');
        }
      } else {
        const result = await apiLogin(username, password);
        if (result === 'LOGIN OK') {
          showToast('Welcome back!', 'success');
          onLogin(username);
        } else {
          showToast('Invalid username or password', 'error');
        }
      }
    } catch {
      showToast('Cannot connect to server. Is the backend running?', 'error');
    } finally {
      setLoading(false);
    }
  };

  const features = [
    { icon: Shield, title: 'End-to-End Encrypted', desc: 'Your messages stay private' },
    { icon: Zap, title: 'Real-time Messaging', desc: 'Instant delivery worldwide' },
    { icon: Sparkles, title: 'Beautiful Design', desc: 'A joy to use every day' },
  ];

  return (
    <div className="flex min-h-screen relative overflow-hidden">
      {/* Left panel - branding */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="hidden lg:flex lg:w-[55%] relative overflow-hidden"
      >
        {/* Animated background */}
        <div className="absolute inset-0">
          <div
            className="absolute inset-0"
            style={{
              background: isDark
                ? 'linear-gradient(135deg, #1a0a2e 0%, #16213e 50%, #0f0f23 100%)'
                : 'linear-gradient(135deg, #ede9fe 0%, #e0e7ff 50%, #f0e9fe 100%)',
            }}
          />
          {/* Floating orbs */}
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                width: 200 + i * 100,
                height: 200 + i * 100,
                background: `radial-gradient(circle, ${
                  ['#7c3aed', '#6366f1', '#ec4899', '#8b5cf6', '#a855f7'][i]
                }${isDark ? '40' : '25'} 0%, transparent 70%)`,
                filter: 'blur(60px)',
                left: `${10 + i * 18}%`,
                top: `${15 + (i % 3) * 25}%`,
              }}
              animate={{
                x: [0, 30, -20, 0],
                y: [0, -25, 20, 0],
                scale: [1, 1.1, 0.95, 1],
              }}
              transition={{
                duration: 12 + i * 3,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 2,
              }}
            />
          ))}
          {/* Grid overlay */}
          {isDark && (
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage: `linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)`,
                backgroundSize: '50px 50px',
              }}
            />
          )}
        </div>

        <div className="relative z-10 flex flex-col justify-center px-16 xl:px-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="flex items-center gap-4 mb-10"
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-xl shadow-violet-500/30">
              <MessageCircle className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-violet-200">
                InterChat
              </h1>
              <p className="text-sm text-violet-300/70 mt-1 tracking-widest uppercase">
                Secure Messaging
              </p>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className={`text-xl leading-relaxed mb-14 max-w-md ${
              isDark ? 'text-gray-300/80' : 'text-gray-600'
            }`}
          >
            Connect with friends through a beautifully crafted messaging experience. 
            Fast, secure, and designed to impress.
          </motion.p>

          <div className="space-y-5">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + i * 0.15, duration: 0.6 }}
                className={`flex items-center gap-4 p-4 rounded-2xl backdrop-blur-sm border transition-all hover:scale-[1.02] ${
                  isDark
                    ? 'bg-white/5 border-white/10 hover:bg-white/8'
                    : 'bg-white/50 border-white/60 hover:bg-white/70'
                }`}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500/20 to-indigo-500/20 flex items-center justify-center">
                  <feature.icon className="w-5 h-5 text-violet-400" />
                </div>
                <div>
                  <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {feature.title}
                  </p>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    {feature.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Right panel - form */}
      <div className="flex-1 flex items-center justify-center px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8 justify-center">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
              <MessageCircle className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
              InterChat
            </h1>
          </div>

          <div
            className={`rounded-3xl p-8 border backdrop-blur-xl shadow-2xl ${
              isDark
                ? 'bg-[#12121a]/80 border-white/10 shadow-black/40'
                : 'bg-white/80 border-white/60 shadow-xl'
            }`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={isRegister ? 'register' : 'login'}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <div className="mb-8">
                  <h2
                    className={`text-2xl font-bold ${
                      isDark ? 'text-white' : 'text-gray-900'
                    }`}
                  >
                    {isRegister ? 'Create Account' : 'Welcome Back'}
                  </h2>
                  <p className={`mt-2 text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    {isRegister
                      ? 'Join thousands of users already chatting'
                      : 'Sign in to continue your conversations'}
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Username */}
                  <div>
                    <label
                      className={`block text-sm font-medium mb-2 ${
                        isDark ? 'text-gray-300' : 'text-gray-700'
                      }`}
                    >
                      Username
                    </label>
                    <div className="relative">
                      <User
                        className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 ${
                          isDark ? 'text-gray-500' : 'text-gray-400'
                        }`}
                      />
                      <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Enter username"
                        className={`w-full pl-11 pr-4 py-3.5 rounded-xl text-sm transition-all focus:outline-none focus:ring-2 focus:ring-violet-500/50 ${
                          isDark
                            ? 'bg-white/5 border border-white/10 text-white placeholder:text-gray-600 focus:border-violet-500/50'
                            : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder:text-gray-400 focus:border-violet-500'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div>
                    <label
                      className={`block text-sm font-medium mb-2 ${
                        isDark ? 'text-gray-300' : 'text-gray-700'
                      }`}
                    >
                      Password
                    </label>
                    <div className="relative">
                      <Lock
                        className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 ${
                          isDark ? 'text-gray-500' : 'text-gray-400'
                        }`}
                      />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter password"
                        className={`w-full pl-11 pr-12 py-3.5 rounded-xl text-sm transition-all focus:outline-none focus:ring-2 focus:ring-violet-500/50 ${
                          isDark
                            ? 'bg-white/5 border border-white/10 text-white placeholder:text-gray-600 focus:border-violet-500/50'
                            : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder:text-gray-400 focus:border-violet-500'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className={`absolute right-4 top-1/2 -translate-y-1/2 ${
                          isDark ? 'text-gray-500 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'
                        } transition-colors`}
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-3.5 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-violet-500 hover:to-indigo-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-violet-500/25"
                  >
                    {loading ? (
                      <motion.div
                        className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      />
                    ) : isRegister ? (
                      <>
                        <UserPlus className="w-4 h-4" />
                        Create Account
                      </>
                    ) : (
                      <>
                        <LogIn className="w-4 h-4" />
                        Sign In
                      </>
                    )}
                    {!loading && <ArrowRight className="w-4 h-4" />}
                  </motion.button>
                </form>

                {/* Toggle */}
                <div className="mt-6 text-center">
                  <button
                    onClick={() => {
                      setIsRegister(!isRegister);
                      setPassword('');
                    }}
                    className="text-sm text-violet-400 hover:text-violet-300 font-medium transition-colors"
                  >
                    {isRegister
                      ? 'Already have an account? Sign in'
                      : "Don't have an account? Create one"}
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <p className={`text-center text-xs mt-6 ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
            Secured with end-to-end encryption
          </p>
        </motion.div>
      </div>
    </div>
  );
}
