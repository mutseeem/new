// Client-side store for profile data (since backend doesn't support it)

export interface ProfileData {
  avatar?: string; // base64 image
  displayName?: string;
  bio?: string;
  status?: 'online' | 'away' | 'busy' | 'offline';
}

const STORE_KEY = 'interchat_profiles';

function getStore(): Record<string, ProfileData> {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
  } catch {
    return {};
  }
}

function setStore(store: Record<string, ProfileData>) {
  localStorage.setItem(STORE_KEY, JSON.stringify(store));
}

export function getProfile(username: string): ProfileData {
  return getStore()[username] || {};
}

export function setProfile(username: string, data: Partial<ProfileData>) {
  const store = getStore();
  store[username] = { ...store[username], ...data };
  setStore(store);
}

export function getAvatar(username: string): string | undefined {
  return getProfile(username).avatar;
}

export function setAvatar(username: string, avatar: string) {
  setProfile(username, { avatar });
}

export function removeAvatar(username: string) {
  const store = getStore();
  if (store[username]) {
    delete store[username].avatar;
    setStore(store);
  }
}

// Generate a consistent avatar color from username
export function getAvatarColor(username: string): string {
  const colors = [
    '#ef4444', '#f97316', '#f59e0b', '#84cc16',
    '#10b981', '#06b6d4', '#3b82f6', '#6366f1',
    '#8b5cf6', '#a855f7', '#d946ef', '#f43f5e',
    '#14b8a6', '#0ea5e9', '#8b5cf6', '#ec4899',
  ];
  let hash = 0;
  for (let i = 0; i < username.length; i++) {
    hash = username.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

export function getInitials(username: string): string {
  return username.slice(0, 2).toUpperCase();
}
