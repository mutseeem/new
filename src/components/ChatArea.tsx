import { useEffect, useRef, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send,
  MessageSquare,
  Smile,
  Paperclip,
  MoreVertical,
  Phone,
  Video,
  ArrowDown,
  Search,
  X,
  CheckCheck,
} from 'lucide-react';
import { useTheme } from '../ThemeProvider';
import type { ParsedMessage } from '../api';
import { getAvatarColor } from '../store';
import { UserAvatar } from './Sidebar';

interface ChatAreaProps {
  selectedFriend: string | null;
  messages: ParsedMessage[];
  onSendMessage: (message: string) => void;
}

const quickEmojis = ['😀', '😂', '❤️', '👍', '🎉', '🔥', '😍', '🤔', '👋', '✨', '💯', '🙏', '😭', '🥳', '🤝'];

function formatTime(date: Date): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function formatDate(date: Date): string {
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  if (date.toDateString() === today.toDateString()) return 'Today';
  if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';
  return date.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' });
}

function shouldShowDateSeparator(current: Date, previous: Date | null): boolean {
  if (!previous) return false;
  return current.toDateString() !== previous.toDateString();
}

export default function ChatArea({ selectedFriend, messages, onSendMessage }: ChatAreaProps) {
  const { mode } = useTheme();
  const isDark = mode === 'dark';
  const [input, setInput] = useState('');
  const [showEmoji, setShowEmoji] = useState(false);
  const [showScrollBtn, setShowScrollBtn] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = (smooth = true) => {
    messagesEndRef.current?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' });
  };

  useEffect(() => {
    scrollToBottom(false);
  }, [messages.length, selectedFriend]);

  const handleScroll = () => {
    const el = messagesContainerRef.current;
    if (!el) return;
    const atBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 100;
    setShowScrollBtn(!atBottom);
  };

  const handleSend = () => {
    if (!input.trim() || !selectedFriend) return;
    onSendMessage(input.trim());
    setInput('');
    setShowEmoji(false);
    if (inputRef.current) inputRef.current.style.height = 'auto';
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Group messages
  const groupedMessages = useMemo(() => {
    return messages.map((msg, i) => {
      const prevMsg = i > 0 ? messages[i - 1] : null;
      const nextMsg = i < messages.length - 1 ? messages[i + 1] : null;
      const isFirst = !prevMsg || prevMsg.sender !== msg.sender;
      const isLast = !nextMsg || nextMsg.sender !== msg.sender;
      const showDate = i === 0 || (prevMsg && shouldShowDateSeparator(new Date(), new Date()));
      return { ...msg, isFirst, isLast, showDate, index: i };
    });
  }, [messages]);

  const filteredMessages = searchQuery
    ? groupedMessages.filter((m) => m.content.toLowerCase().includes(searchQuery.toLowerCase()))
    : groupedMessages;

  // Empty state
  if (!selectedFriend) {
    return (
      <div className="flex-1 flex items-center justify-center relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-sm px-6"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="w-28 h-28 rounded-3xl bg-gradient-to-br from-violet-500/20 to-indigo-500/20 flex items-center justify-center mx-auto mb-8 border border-violet-500/20"
          >
            <MessageSquare className="w-12 h-12 text-violet-400" />
          </motion.div>
          <h2 className={`text-2xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Start a Conversation
          </h2>
          <p className={`leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            Select a contact from the sidebar to begin chatting. Your messages are encrypted and private.
          </p>
          <div className="mt-8 flex items-center justify-center gap-2 text-xs">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            <span className={isDark ? 'text-gray-600' : 'text-gray-400'}>Connected to server</span>
          </div>
        </motion.div>
      </div>
    );
  }

  const friendColor = getAvatarColor(selectedFriend);

  return (
    <div className="flex-1 flex flex-col h-full relative">
      {/* Chat header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`px-5 py-3.5 border-b flex items-center justify-between backdrop-blur-sm ${
          isDark ? 'border-white/5 bg-[#12121a]/50' : 'border-gray-200/50 bg-white/50'
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="relative">
            <UserAvatar username={selectedFriend} size={40} />
            <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 ${
              isDark ? 'bg-emerald-400 border-[#12121a]' : 'bg-emerald-400 border-white'
            }`} />
          </div>
          <div>
            <h3 className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{selectedFriend}</h3>
            <p className="text-xs text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full inline-block animate-pulse" />
              Online
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {showSearch && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 'auto', opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="relative">
                <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                <input
                  autoFocus
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search messages..."
                  className={`w-48 pl-9 pr-8 py-2 rounded-xl text-sm ${
                    isDark
                      ? 'bg-white/5 border border-white/10 text-white placeholder:text-gray-600'
                      : 'bg-gray-50 border border-gray-200 text-gray-900'
                  }`}
                />
                <button
                  onClick={() => { setShowSearch(false); setSearchQuery(''); }}
                  className={`absolute right-2 top-1/2 -translate-y-1/2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowSearch(!showSearch)}
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
              isDark ? 'hover:bg-white/10 text-gray-400' : 'hover:bg-gray-100 text-gray-500'
            }`}
          >
            <Search className="w-4 h-4" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
              isDark ? 'hover:bg-white/10 text-gray-400' : 'hover:bg-gray-100 text-gray-500'
            }`}
          >
            <Phone className="w-4 h-4" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
              isDark ? 'hover:bg-white/10 text-gray-400' : 'hover:bg-gray-100 text-gray-500'
            }`}
          >
            <Video className="w-4 h-4" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
              isDark ? 'hover:bg-white/10 text-gray-400' : 'hover:bg-gray-100 text-gray-500'
            }`}
          >
            <MoreVertical className="w-4 h-4" />
          </motion.button>
        </div>
      </motion.div>

      {/* Messages area */}
      <div
        ref={messagesContainerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto px-5 py-4 relative"
      >
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 ${
                isDark ? 'bg-violet-500/10' : 'bg-violet-50'
              }`}>
                <span className="text-3xl">👋</span>
              </div>
              <p className={`font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                No messages yet with {selectedFriend}
              </p>
              <p className={`text-xs mt-1 ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
                Send a message to start the conversation!
              </p>
            </motion.div>
          </div>
        ) : (
          <div className="space-y-1">
            <AnimatePresence>
              {filteredMessages.map((msg, i) => (
                <div key={i}>
                  {msg.showDate && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex justify-center my-4"
                    >
                      <span className={`text-[10px] uppercase tracking-widest px-3 py-1 rounded-full ${
                        isDark ? 'bg-white/5 text-gray-500' : 'bg-gray-100 text-gray-400'
                      }`}>
                        {formatDate(new Date())}
                      </span>
                    </motion.div>
                  )}
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.3, delay: i * 0.02 }}
                    className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'} ${msg.isFirst ? 'mt-3' : ''}`}
                  >
                    <div className={`flex items-end gap-2 max-w-[75%] ${msg.isMe ? 'flex-row-reverse' : ''}`}>
                      {!msg.isMe && (
                        <div className={`shrink-0 ${msg.isLast ? 'visible' : 'invisible'}`}>
                          <UserAvatar username={msg.sender} size={28} />
                        </div>
                      )}

                      <div className="flex flex-col items-end">
                        <div
                          className={`px-4 py-2.5 text-sm leading-relaxed relative ${
                            msg.isMe
                              ? `bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/20 ${
                                  msg.isFirst && msg.isLast
                                    ? 'rounded-2xl'
                                    : msg.isFirst
                                    ? 'rounded-2xl rounded-br-md'
                                    : msg.isLast
                                    ? 'rounded-2xl rounded-tr-md'
                                    : 'rounded-2xl rounded-r-md'
                                }`
                              : `${isDark ? 'bg-[#1e1e2e] text-gray-200 border border-white/5' : 'bg-gray-100 text-gray-800 border border-gray-200/50'} ${
                                  msg.isFirst && msg.isLast
                                    ? 'rounded-2xl'
                                    : msg.isFirst
                                    ? 'rounded-2xl rounded-bl-md'
                                    : msg.isLast
                                    ? 'rounded-2xl rounded-tl-md'
                                    : 'rounded-2xl rounded-l-md'
                                }`
                          }`}
                        >
                          {msg.isFirst && !msg.isMe && (
                            <p className="text-[10px] font-semibold mb-1" style={{ color: friendColor }}>
                              {msg.sender}
                            </p>
                          )}
                          <p className="break-words whitespace-pre-wrap">{msg.content}</p>
                        </div>
                        {msg.isLast && (
                          <div className={`flex items-center gap-1 mt-1 px-1 ${msg.isMe ? 'flex-row' : 'flex-row-reverse'}`}>
                            <span className={`text-[10px] ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
                              {formatTime(new Date())}
                            </span>
                            {msg.isMe && (
                              <CheckCheck className="w-3 h-3 text-emerald-400" />
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </div>
              ))}
            </AnimatePresence>
            <div ref={messagesEndRef} />
          </div>
        )}

        {/* Scroll to bottom */}
        <AnimatePresence>
          {showScrollBtn && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => scrollToBottom()}
              className={`absolute bottom-4 right-6 w-10 h-10 rounded-full shadow-xl flex items-center justify-center transition-all ${
                isDark
                  ? 'bg-[#1e1e2e] border border-white/10 text-gray-400 hover:text-violet-400'
                  : 'bg-white border border-gray-200 text-gray-500 hover:text-violet-500'
              }`}
            >
              <ArrowDown className="w-4 h-4" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Emoji picker */}
      <AnimatePresence>
        {showEmoji && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`px-5 py-3 border-t overflow-hidden ${
              isDark ? 'border-white/5 bg-[#12121a]/50' : 'border-gray-200/50 bg-gray-50/50'
            }`}
          >
            <div className="flex items-center gap-1 flex-wrap">
              {quickEmojis.map((emoji) => (
                <motion.button
                  key={emoji}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    setInput((prev) => prev + emoji);
                    inputRef.current?.focus();
                  }}
                  className={`w-9 h-9 rounded-lg flex items-center justify-center text-lg transition-all hover:bg-white/10 ${
                    isDark ? 'hover:bg-white/10' : 'hover:bg-gray-100'
                  }`}
                >
                  {emoji}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Input area */}
      <div className={`px-5 py-4 border-t ${isDark ? 'border-white/5 bg-[#12121a]/30' : 'border-gray-200/50 bg-white/50'}`}>
        <div className="flex items-end gap-2">
          <div className="flex items-center gap-1">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowEmoji(!showEmoji)}
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                showEmoji
                  ? 'bg-violet-500/20 text-violet-400'
                  : isDark
                  ? 'hover:bg-white/5 text-gray-500 hover:text-gray-300'
                  : 'hover:bg-gray-100 text-gray-400 hover:text-gray-600'
              }`}
            >
              <Smile className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                isDark ? 'hover:bg-white/5 text-gray-500 hover:text-gray-300' : 'hover:bg-gray-100 text-gray-400 hover:text-gray-600'
              }`}
            >
              <Paperclip className="w-5 h-5" />
            </motion.button>
          </div>

          <div className="flex-1 relative">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                e.target.style.height = 'auto';
                e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px';
              }}
              onKeyDown={handleKeyDown}
              placeholder={`Message ${selectedFriend}...`}
              rows={1}
              className={`w-full px-4 py-3 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/30 resize-none transition-all ${
                isDark
                  ? 'bg-white/5 border border-white/10 text-white placeholder:text-gray-600 focus:border-violet-500/30'
                  : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder:text-gray-400 focus:border-violet-500'
              }`}
              style={{ minHeight: '44px', maxHeight: '120px' }}
            />
          </div>

          <motion.button
            onClick={handleSend}
            disabled={!input.trim()}
            whileHover={input.trim() ? { scale: 1.1 } : {}}
            whileTap={input.trim() ? { scale: 0.9 } : {}}
            className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all shrink-0 ${
              input.trim()
                ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/30'
                : isDark
                ? 'bg-white/5 text-gray-600 cursor-not-allowed'
                : 'bg-gray-100 text-gray-300 cursor-not-allowed'
            }`}
          >
            <Send className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
