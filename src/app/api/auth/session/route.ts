import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get('auth-token')?.value;

    if (!token) {
      return NextResponse.json({ session: null });
    }

    const payload = await verifyToken(token);
    if (!payload) {
      return NextResponse.json({ session: null });
    }

    return NextResponse.json({
      session: {
        userId: payload.userId,
        role: payload.role,
        name: payload.userId === 'ADMIN' ? 'Administrator' : `Customer ${payload.userId}`,
      },
    });
  } catch (error) {
    return NextResponse.json({ session: null });
  }
}
