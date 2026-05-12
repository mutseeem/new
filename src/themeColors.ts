export type ThemeMode = 'dark' | 'light';

export function getThemeColors(mode: ThemeMode) {
  const isDark = mode === 'dark';
  return {
    bg: isDark ? '#0a0a0f' : '#f8f7fc',
    bgSecondary: isDark ? '#12121a' : '#ffffff',
    bgTertiary: isDark ? '#1a1a28' : '#f0eef7',
    surface: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.7)',
    surfaceHover: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.9)',
    border: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
    text: isDark ? '#e8e8f0' : '#1a1a2e',
    textSecondary: isDark ? '#8b8ba7' : '#6b6b8a',
    textMuted: isDark ? '#5a5a78' : '#a0a0b8',
    accent: '#8b5cf6',
    accentLight: '#a78bfa',
    accentDark: '#7c3aed',
    accentGlow: isDark ? 'rgba(139,92,246,0.3)' : 'rgba(139,92,246,0.15)',
    success: '#10b981',
    error: '#ef4444',
    warning: '#f59e0b',
    info: '#3b82f6',
    myBubble: isDark
      ? 'linear-gradient(135deg, #7c3aed 0%, #6366f1 100%)'
      : 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
    otherBubble: isDark ? '#1e1e2e' : '#f0eef7',
    sidebarBg: isDark ? 'rgba(18,18,26,0.8)' : 'rgba(255,255,255,0.8)',
    glass: isDark
      ? 'rgba(18,18,26,0.7)'
      : 'rgba(255,255,255,0.7)',
    glassBorder: isDark
      ? 'rgba(255,255,255,0.08)'
      : 'rgba(255,255,255,0.5)',
    shadow: isDark
      ? '0 8px 32px rgba(0,0,0,0.4)'
      : '0 8px 32px rgba(0,0,0,0.08)',
  };
}
