import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu } from 'lucide-react';
import LoginPage from './components/LoginPage';
import Sidebar from './components/Sidebar';
import ChatArea from './components/ChatArea';
import MobileSidebar from './components/MobileSidebar';
import ProfileModal from './components/ProfileModal';
import PasswordModal from './components/PasswordModal';
import AnimatedBackground from './components/AnimatedBackground';
import { ToastProvider } from './components/Toast';
import { ThemeProvider } from './ThemeProvider';
import { apiGetUsers, apiGetMessages, apiSendMessage } from './api';
import type { UserDTO, ParsedMessage } from './api';

function AppContent() {
  const [currentUser, setCurrentUser] = useState<string | null>(() => {
    return localStorage.getItem('interchat_user');
  });
  const [users, setUsers] = useState<UserDTO[]>([]);
  const [selectedFriend, setSelectedFriend] = useState<string | null>(null);
  const [messages, setMessages] = useState<ParsedMessage[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [passwordOpen, setPasswordOpen] = useState(false);

  const loadUsers = useCallback(async () => {
    if (!currentUser) return;
    try {
      const data = await apiGetUsers();
      setUsers(data);
    } catch {
      // silent fail
    }
  }, [currentUser]);

  const loadMessages = useCallback(async () => {
    if (!currentUser || !selectedFriend) return;
    try {
      const data = await apiGetMessages(currentUser, selectedFriend);
      setMessages(data);
    } catch {
      // silent fail
    }
  }, [currentUser, selectedFriend]);

  useEffect(() => {
    if (!currentUser) return;
    loadUsers();
    const interval = setInterval(loadUsers, 5000);
    return () => clearInterval(interval);
  }, [currentUser, loadUsers]);

  useEffect(() => {
    if (!currentUser || !selectedFriend) return;
    loadMessages();
    const interval = setInterval(loadMessages, 2000);
    return () => clearInterval(interval);
  }, [currentUser, selectedFriend, loadMessages]);

  const handleLogin = (username: string) => {
    setCurrentUser(username);
    localStorage.setItem('interchat_user', username);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setSelectedFriend(null);
    setMessages([]);
    setUsers([]);
    localStorage.removeItem('interchat_user');
  };

  const handleSelectFriend = (username: string) => {
    setSelectedFriend(username);
    setMessages([]);
  };

  const handleSendMessage = async (message: string) => {
    if (!currentUser || !selectedFriend) return;
    try {
      await apiSendMessage(currentUser, selectedFriend, message);
      setMessages((prev) => [...prev, { sender: currentUser, content: message, isMe: true }]);
      setTimeout(loadMessages, 500);
    } catch {
      // silent fail
    }
  };

  if (!currentUser) {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key="login"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <LoginPage onLogin={handleLogin} />
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex h-screen overflow-hidden relative"
    >
      <AnimatedBackground />

      {/* Desktop sidebar */}
      <div className="hidden lg:block relative z-10">
        <Sidebar
          currentUser={currentUser}
          users={users}
          selectedFriend={selectedFriend}
          onSelectFriend={handleSelectFriend}
          onLogout={handleLogout}
          onOpenProfile={() => setProfileOpen(true)}
          onOpenPassword={() => setPasswordOpen(true)}
        />
      </div>

      {/* Mobile sidebar */}
      <MobileSidebar
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        currentUser={currentUser}
        users={users}
        selectedFriend={selectedFriend}
        onSelectFriend={handleSelectFriend}
        onLogout={handleLogout}
        onOpenProfile={() => setProfileOpen(true)}
        onOpenPassword={() => setPasswordOpen(true)}
      />

      {/* Main chat area */}
      <div className="flex-1 flex flex-col min-w-0 relative z-10">
        {/* Mobile header */}
        <div className="lg:hidden flex items-center gap-3 px-4 py-3 border-b border-white/5 bg-[#12121a]/80 backdrop-blur-xl">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setMobileMenuOpen(true)}
            className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center text-gray-400 hover:bg-white/10 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </motion.button>
          <h1 className="font-bold text-white">InterChat</h1>
        </div>

        <ChatArea
          selectedFriend={selectedFriend}
          messages={messages}
          onSendMessage={handleSendMessage}
        />
      </div>

      {/* Modals */}
      <ProfileModal
        username={currentUser}
        isOpen={profileOpen}
        onClose={() => setProfileOpen(false)}
      />
      <PasswordModal
        isOpen={passwordOpen}
        onClose={() => setPasswordOpen(false)}
      />
    </motion.div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AppContent />
      </ToastProvider>
    </ThemeProvider>
  );
}
