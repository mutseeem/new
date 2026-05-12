import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Camera, User, Trash2, Save } from 'lucide-react';
import { useTheme } from '../ThemeProvider';
import { useToast } from './Toast';
import { getProfile, setAvatar, removeAvatar, getAvatarColor } from '../store';

interface ProfileModalProps {
  username: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProfileModal({ username, isOpen, onClose }: ProfileModalProps) {
  const { mode } = useTheme();
  const { showToast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const profile = getProfile(username);
  const [avatar, setAvatarState] = useState(profile.avatar);
  const [displayName, setDisplayName] = useState(profile.displayName || username);
  const [bio, setBio] = useState(profile.bio || '');
  const isDark = mode === 'dark';

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      showToast('Image must be under 2MB', 'warning');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      setAvatarState(result);
      setAvatar(username, result);
      showToast('Profile picture updated!', 'success');
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveAvatar = () => {
    setAvatarState(undefined);
    removeAvatar(username);
    showToast('Profile picture removed', 'info');
  };

  const handleSave = () => {
    // Save display name and bio to localStorage
    const store = JSON.parse(localStorage.getItem('interchat_profiles') || '{}');
    store[username] = { ...store[username], displayName, bio };
    localStorage.setItem('interchat_profiles', JSON.stringify(store));
    showToast('Profile updated!', 'success');
    onClose();
  };

  const color = getAvatarColor(username);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-md rounded-3xl border backdrop-blur-xl shadow-2xl overflow-hidden ${
              isDark
                ? 'bg-[#12121a]/95 border-white/10'
                : 'bg-white/95 border-white/60'
            }`}
          >
            {/* Header */}
            <div className="relative h-32 bg-gradient-to-r from-violet-600 to-indigo-600">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Avatar */}
            <div className="relative px-6 -mt-12 mb-6">
              <div className="relative inline-block">
                <div
                  className="w-24 h-24 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-xl overflow-hidden"
                  style={{
                    background: avatar ? 'transparent' : color,
                  }}
                >
                  {avatar ? (
                    <img src={avatar} alt={username} className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-10 h-10" />
                  )}
                </div>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute -bottom-1 -right-1 w-8 h-8 rounded-lg bg-violet-500 hover:bg-violet-400 flex items-center justify-center text-white shadow-lg transition-colors"
                >
                  <Camera className="w-4 h-4" />
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </div>

              {avatar && (
                <button
                  onClick={handleRemoveAvatar}
                  className="ml-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-red-400 hover:bg-red-500/10 transition-colors"
                >
                  <Trash2 className="w-3 h-3" />
                  Remove
                </button>
              )}
            </div>

            {/* Form */}
            <div className="px-6 pb-6 space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Display Name
                </label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl text-sm transition-all focus:outline-none focus:ring-2 focus:ring-violet-500/50 ${
                    isDark
                      ? 'bg-white/5 border border-white/10 text-white placeholder:text-gray-600'
                      : 'bg-gray-50 border border-gray-200 text-gray-900'
                  }`}
                />
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Username
                </label>
                <input
                  type="text"
                  value={username}
                  disabled
                  className={`w-full px-4 py-3 rounded-xl text-sm ${
                    isDark
                      ? 'bg-white/5 border border-white/10 text-gray-500'
                      : 'bg-gray-100 border border-gray-200 text-gray-500'
                  }`}
                />
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Bio
                </label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Tell us about yourself..."
                  rows={3}
                  className={`w-full px-4 py-3 rounded-xl text-sm transition-all focus:outline-none focus:ring-2 focus:ring-violet-500/50 resize-none ${
                    isDark
                      ? 'bg-white/5 border border-white/10 text-white placeholder:text-gray-600'
                      : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder:text-gray-400'
                  }`}
                />
              </div>

              <motion.button
                onClick={handleSave}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-violet-500 hover:to-indigo-500 flex items-center justify-center gap-2 shadow-lg shadow-violet-500/25"
              >
                <Save className="w-4 h-4" />
                Save Changes
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
