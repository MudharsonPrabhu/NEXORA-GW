import { NextRequest, NextResponse } from 'next/server';
import { hashPassword, createSession } from '@/lib/auth';

// Mock user storage (in production, use real DB)
const users = new Map([
  [
    'worker@demo.com',
    {
      id: 1,
      email: 'worker@demo.com',
      password_hash: hashPassword('demo123'),
      role: 'worker',
      full_name: 'Amit Kumar',
    },
  ],
  [
    'admin@demo.com',
    {
      id: 2,
      email: 'admin@demo.com',
      password_hash: hashPassword('demo123'),
      role: 'admin',
      full_name: 'Admin User',
    },
  ],
]);

let nextUserId = 3;

export async function POST(request: NextRequest) {
  try {
    const { email, password, fullName, role, location } = await request.json();

    if (!email || !password || !fullName) {
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
    }

    if (users.has(email)) {
      return NextResponse.json({ message: 'Email already registered' }, { status: 409 });
    }

    const newUser = {
      id: nextUserId++,
      email,
      password_hash: hashPassword(password),
      role: role || 'worker',
      full_name: fullName,
    };

    users.set(email, newUser);
    const sessionId = createSession(newUser.id, newUser.role);

    return NextResponse.json({
      success: true,
      sessionId,
      role: newUser.role,
      user: {
        id: newUser.id,
        email: newUser.email,
        full_name: newUser.full_name,
      },
    });
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
