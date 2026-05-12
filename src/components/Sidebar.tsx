import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageCircle,
  LogOut,
  Search,
  Users,
  Settings,
  UserCircle,
  Moon,
  Sun,
  Hash,
  ChevronRight,
  Circle,
} from 'lucide-react';
import { useTheme } from '../ThemeProvider';
import { useToast } from './Toast';
import type { UserDTO } from '../api';
import { getAvatar, getAvatarColor } from '../store';

interface SidebarProps {
  currentUser: string;
  users: UserDTO[];
  selectedFriend: string | null;
  onSelectFriend: (username: string) => void;
  onLogout: () => void;
  onOpenProfile: () => void;
  onOpenPassword: () => void;
}

function UserAvatar({ username, size = 40 }: { username: string; size?: number }) {
  const avatar = getAvatar(username);
  const color = getAvatarColor(username);

  if (avatar) {
    return (
      <img
        src={avatar}
        alt={username}
        className="rounded-full object-cover shrink-0"
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <div
      className="rounded-full flex items-center justify-center text-white font-bold shrink-0"
      style={{
        width: size,
        height: size,
        background: color,
        fontSize: size * 0.4,
      }}
    >
      {username.slice(0, 2).toUpperCase()}
    </div>
  );
}

export default function Sidebar({
  currentUser,
  users,
  selectedFriend,
  onSelectFriend,
  onLogout,
  onOpenProfile,
  onOpenPassword,
}: SidebarProps) {
  const { mode, toggle } = useTheme();
  const { showToast } = useToast();
  const [search, setSearch] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const isDark = mode === 'dark';

  const friends = users.filter(
    (u) =>
      u.username !== currentUser &&
      u.username.toLowerCase().includes(search.toLowerCase())
  );

  const currentAvatar = getAvatar(currentUser);
  const currentColor = getAvatarColor(currentUser);

  return (
    <div
      className={`w-80 flex flex-col h-full border-r backdrop-blur-xl ${
        isDark
          ? 'bg-[#12121a]/80 border-white/5'
          : 'bg-white/80 border-gray-200/50'
      }`}
    >
      {/* Header */}
      <div className="p-5 border-b border-white/5">
        <div className="flex items-center justify-between mb-5">
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className={`font-bold text-lg leading-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>
                InterChat
              </h1>
              <p className="text-[10px] text-emerald-400 uppercase tracking-widest flex items-center gap-1">
                <Circle className="w-1.5 h-1.5 fill-current" />
                Online
              </p>
            </div>
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.1, rotate: 15 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggle}
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
              isDark
                ? 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-yellow-400'
                : 'bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-amber-500'
            }`}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </motion.button>
        </div>

        {/* Current user card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className={`relative p-4 rounded-2xl border overflow-hidden ${
            isDark
              ? 'bg-gradient-to-r from-violet-500/10 to-indigo-500/10 border-white/5'
              : 'bg-gradient-to-r from-violet-50 to-indigo-50 border-violet-100'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="relative">
              {currentAvatar ? (
                <img
                  src={currentAvatar}
                  alt={currentUser}
                  className="w-11 h-11 rounded-full object-cover"
                />
              ) : (
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold"
                  style={{ background: currentColor }}
                >
                  {currentUser.slice(0, 2).toUpperCase()}
                </div>
              )}
              <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-400 rounded-full border-2 border-[#12121a]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-bold truncate ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {currentUser}
              </p>
              <p className="text-xs text-emerald-400 flex items-center gap-1">
                <Circle className="w-1 h-1 fill-current" />
                Active now
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowSettings(!showSettings)}
              className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                isDark ? 'hover:bg-white/10 text-gray-400' : 'hover:bg-gray-200 text-gray-500'
              }`}
            >
              <Settings className="w-4 h-4" />
            </motion.button>
          </div>

          {/* Settings dropdown */}
          <AnimatePresence>
            {showSettings && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className={`mt-3 pt-3 border-t space-y-1 ${isDark ? 'border-white/5' : 'border-gray-200'}`}>
                  <button
                    onClick={() => { onOpenProfile(); setShowSettings(false); }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${
                      isDark ? 'hover:bg-white/5 text-gray-300' : 'hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    <UserCircle className="w-4 h-4 text-violet-400" />
                    Edit Profile
                  </button>
                  <button
                    onClick={() => { onOpenPassword(); setShowSettings(false); }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${
                      isDark ? 'hover:bg-white/5 text-gray-300' : 'hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    <Settings className="w-4 h-4 text-violet-400" />
                    Change Password
                  </button>
                  <button
                    onClick={() => {
                      onLogout();
                      setShowSettings(false);
                      showToast('Signed out successfully', 'info');
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors text-red-400 hover:bg-red-500/10`}
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="relative mt-4"
        >
          <Search className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
          <input
            type="text"
            placeholder="Search contacts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm transition-all focus:outline-none focus:ring-2 focus:ring-violet-500/30 ${
              isDark
                ? 'bg-white/5 border border-white/10 text-white placeholder:text-gray-600 focus:border-violet-500/30'
                : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder:text-gray-400 focus:border-violet-500'
            }`}
          />
        </motion.div>
      </div>

      {/* Friends list */}
      <div className="flex-1 overflow-y-auto p-3">
        <div className="flex items-center gap-2 px-2 mb-3">
          <Users className={`w-3.5 h-3.5 ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
          <span className={`text-[10px] font-bold uppercase tracking-widest ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
            Contacts ({friends.length})
          </span>
        </div>

        {friends.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12 px-4"
          >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 ${isDark ? 'bg-white/5' : 'bg-gray-100'}`}>
              <Hash className={`w-7 h-7 ${isDark ? 'text-gray-700' : 'text-gray-300'}`} />
            </div>
            <p className={`text-sm font-medium ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
              {search ? 'No contacts found' : 'No contacts yet'}
            </p>
            <p className={`text-xs mt-1 ${isDark ? 'text-gray-700' : 'text-gray-300'}`}>
              {search ? 'Try a different search' : 'Waiting for others to join...'}
            </p>
          </motion.div>
        ) : (
          <div className="space-y-1">
            <AnimatePresence>
              {friends.map((friend, i) => (
                <motion.button
                  key={friend.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                  onClick={() => onSelectFriend(friend.username)}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200 group ${
                    selectedFriend === friend.username
                      ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/20'
                      : isDark
                      ? 'hover:bg-white/5 text-gray-300'
                      : 'hover:bg-gray-50 text-gray-700'
                  }`}
                >
                  <div className="relative">
                    <UserAvatar username={friend.username} size={40} />
                    <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 ${
                      selectedFriend === friend.username
                        ? 'bg-emerald-400 border-violet-600'
                        : isDark
                        ? 'bg-emerald-400 border-[#12121a]'
                        : 'bg-emerald-400 border-white'
                    }`} />
                  </div>
                  <div className="flex-1 min-w-0 text-left">
                    <p className={`text-sm font-semibold truncate ${
                      selectedFriend === friend.username ? 'text-white' : isDark ? 'text-gray-200' : 'text-gray-900'
                    }`}>
                      {friend.username}
                    </p>
                    <p className={`text-xs truncate ${
                      selectedFriend === friend.username ? 'text-white/60' : isDark ? 'text-gray-500' : 'text-gray-400'
                    }`}>
                      Click to start chatting
                    </p>
                  </div>
                  <ChevronRight className={`w-4 h-4 transition-opacity ${
                    selectedFriend === friend.username ? 'text-white/50' : 'text-gray-600 opacity-0 group-hover:opacity-100'
                  }`} />
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}

export { UserAvatar };
