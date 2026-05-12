// API base URL — change this to your Spring Boot backend URL
const API_BASE = (import.meta as any).env?.VITE_API_URL || '';

export async function apiRegister(user: string, pass: string): Promise<string> {
  const res = await fetch(`${API_BASE}/api/auth/register?user=${encodeURIComponent(user)}&pass=${encodeURIComponent(pass)}`, {
    method: 'POST',
  });
  return res.text();
}

export async function apiLogin(user: string, pass: string): Promise<string> {
  const res = await fetch(`${API_BASE}/api/auth/login?user=${encodeURIComponent(user)}&pass=${encodeURIComponent(pass)}`, {
    method: 'POST',
  });
  return res.text();
}

export interface UserDTO {
  id: number;
  username: string;
}

export async function apiGetUsers(): Promise<UserDTO[]> {
  const res = await fetch(`${API_BASE}/api/auth/users`);
  return res.json();
}

export async function apiSendMessage(from: string, to: string, message: string): Promise<string> {
  const encoded = btoa(message);
  const res = await fetch(
    `${API_BASE}/api/chat/send?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&message=${encodeURIComponent(encoded)}`,
    { method: 'POST' }
  );
  return res.text();
}

export interface ParsedMessage {
  sender: string;
  content: string;
  isMe: boolean;
}

export async function apiGetMessages(user1: string, user2: string): Promise<ParsedMessage[]> {
  const res = await fetch(
    `${API_BASE}/api/chat/get?user1=${encodeURIComponent(user1)}&user2=${encodeURIComponent(user2)}`
  );
  const data: string[] = await res.json();

  return data.map((m) => {
    const colonIndex = m.indexOf(':');
    const sender = m.substring(0, colonIndex).trim();
    const rawContent = m.substring(colonIndex + 1).trim();
    let content: string;
    try {
      content = atob(rawContent);
    } catch {
      content = rawContent;
    }
    return {
      sender,
      content,
      isMe: sender === user1,
    };
  });
}
