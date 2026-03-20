import crypto from 'crypto';

// Simple password hashing (in production, use bcrypt)
export function hashPassword(password: string): string {
  return crypto
    .createHash('sha256')
    .update(password + process.env.PASSWORD_SALT || 'devtrails-salt')
    .digest('hex');
}

export function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash;
}

// Session management (in production, use secure session library)
const sessions = new Map<string, { userId: number; role: string; expiresAt: number }>();

export function createSession(userId: number, role: string): string {
  const sessionId = crypto.randomBytes(32).toString('hex');
  const expiresAt = Date.now() + 24 * 60 * 60 * 1000; // 24 hours
  sessions.set(sessionId, { userId, role, expiresAt });
  return sessionId;
}

export function getSession(sessionId: string) {
  const session = sessions.get(sessionId);
  if (!session) return null;
  if (session.expiresAt < Date.now()) {
    sessions.delete(sessionId);
    return null;
  }
  return session;
}

export function deleteSession(sessionId: string) {
  sessions.delete(sessionId);
}

// Types
export interface User {
  id: number;
  email: string;
  role: 'worker' | 'admin' | 'insurer';
  full_name: string;
  created_at: string;
}

export interface WorkerProfile {
  id: number;
  user_id: number;
  aadhar_number: string;
  bank_account: string;
  ifsc_code: string;
  location_city: string;
  location_state: string;
  delivery_platforms: string[];
  average_weekly_earnings: number;
  risk_score: number;
  account_verified: boolean;
}
