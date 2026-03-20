import { NextRequest, NextResponse } from 'next/server';
import { hashPassword, createSession } from '@/lib/auth';

// Mock database (in production, use real DB)
const mockUsers = [
  {
    id: 1,
    email: 'worker@demo.com',
    password_hash: hashPassword('demo123'),
    role: 'worker',
    full_name: 'Amit Kumar',
  },
  {
    id: 2,
    email: 'admin@demo.com',
    password_hash: hashPassword('demo123'),
    role: 'admin',
    full_name: 'Admin User',
  },
];

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ message: 'Email and password are required' }, { status: 400 });
    }

    const user = mockUsers.find((u) => u.email === email);

    if (!user || user.password_hash !== hashPassword(password)) {
      return NextResponse.json({ message: 'Invalid email or password' }, { status: 401 });
    }

    const sessionId = createSession(user.id, user.role);

    return NextResponse.json({
      success: true,
      sessionId,
      role: user.role,
      user: {
        id: user.id,
        email: user.email,
        full_name: user.full_name,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
