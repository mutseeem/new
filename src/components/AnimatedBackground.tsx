import { motion } from 'framer-motion';
import { useTheme } from '../ThemeProvider';

export default function AnimatedBackground() {
  const { mode } = useTheme();
  const isDark = mode === 'dark';

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
      {/* Base gradient */}
      <div
        className={`absolute inset-0 transition-colors duration-700 ${
          isDark
            ? 'bg-[#0a0a0f]'
            : 'bg-gradient-to-br from-violet-50/50 via-white to-indigo-50/50'
        }`}
      />

      {/* Animated blobs */}
      {isDark && (
        <>
          <motion.div
            className="absolute w-[600px] h-[600px] rounded-full opacity-20"
            style={{
              background: 'radial-gradient(circle, #7c3aed 0%, transparent 70%)',
              filter: 'blur(80px)',
              top: '10%',
              left: '10%',
            }}
            animate={{
              x: [0, 50, -30, 0],
              y: [0, -40, 30, 0],
              scale: [1, 1.1, 0.9, 1],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute w-[500px] h-[500px] rounded-full opacity-15"
            style={{
              background: 'radial-gradient(circle, #6366f1 0%, transparent 70%)',
              filter: 'blur(80px)',
              top: '50%',
              right: '5%',
            }}
            animate={{
              x: [0, -60, 40, 0],
              y: [0, 50, -40, 0],
              scale: [1, 0.9, 1.1, 1],
            }}
            transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut', delay: 5 }}
          />
          <motion.div
            className="absolute w-[400px] h-[400px] rounded-full opacity-10"
            style={{
              background: 'radial-gradient(circle, #ec4899 0%, transparent 70%)',
              filter: 'blur(80px)',
              bottom: '10%',
              left: '30%',
            }}
            animate={{
              x: [0, 40, -50, 0],
              y: [0, -30, 50, 0],
              scale: [1, 1.2, 0.8, 1],
            }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 10 }}
          />
        </>
      )}

      {/* Grid pattern for dark mode */}
      {isDark && (
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      )}

      {/* Light mode blobs */}
      {!isDark && (
        <>
          <motion.div
            className="absolute w-[500px] h-[500px] rounded-full opacity-30"
            style={{
              background: 'radial-gradient(circle, #c4b5fd 0%, transparent 70%)',
              filter: 'blur(80px)',
              top: '20%',
              left: '20%',
            }}
            animate={{
              x: [0, 30, -20, 0],
              y: [0, -30, 20, 0],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute w-[400px] h-[400px] rounded-full opacity-20"
            style={{
              background: 'radial-gradient(circle, #a5b4fc 0%, transparent 70%)',
              filter: 'blur(80px)',
              bottom: '20%',
              right: '20%',
            }}
            animate={{
              x: [0, -40, 30, 0],
              y: [0, 40, -30, 0],
            }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
          />
        </>
      )}
    </div>
  );
}
