import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_fertib2b_key';

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    const decoded = jwt.verify(token, JWT_SECRET) as any;

    if (decoded.role === 'admin') {
      return NextResponse.json({ 
        authenticated: true, 
        user: { name: 'Admin', role: 'admin', email: decoded.email } 
      }, { status: 200 });
    }

    await dbConnect();
    const user = await User.findById(decoded.id);

    if (!user) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    return NextResponse.json({ 
      authenticated: true, 
      user: { name: user.name, role: user.role, email: user.email } 
    }, { status: 200 });

  } catch (error: any) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
}
