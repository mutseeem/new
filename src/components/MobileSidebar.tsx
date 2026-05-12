import { X } from 'lucide-react';
import { motion } from 'framer-motion';
import type { UserDTO } from '../api';
import Sidebar from './Sidebar';

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: string;
  users: UserDTO[];
  selectedFriend: string | null;
  onSelectFriend: (username: string) => void;
  onLogout: () => void;
  onOpenProfile: () => void;
  onOpenPassword: () => void;
}

export default function MobileSidebar({
  isOpen,
  onClose,
  currentUser,
  users,
  selectedFriend,
  onSelectFriend,
  onLogout,
  onOpenProfile,
  onOpenPassword,
}: MobileSidebarProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      <motion.div
        initial={{ x: '-100%' }}
        animate={{ x: 0 }}
        exit={{ x: '-100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className="absolute left-0 top-0 h-full w-80 shadow-2xl"
      >
        <div className="relative h-full">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-8 h-8 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center text-gray-400 hover:bg-white/20 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
          <Sidebar
            currentUser={currentUser}
            users={users}
            selectedFriend={selectedFriend}
            onSelectFriend={(username) => {
              onSelectFriend(username);
              onClose();
            }}
            onLogout={onLogout}
            onOpenProfile={() => { onOpenProfile(); onClose(); }}
            onOpenPassword={() => { onOpenPassword(); onClose(); }}
          />
        </div>
      </motion.div>
    </div>
  );
}
