import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import { hasAdminSession } from '@/lib/admin-session';

export async function GET() {
  try {
    if (!(await hasAdminSession())) return NextResponse.json({ error: 'Administrator access required' }, { status: 403 });
    await dbConnect();
    const users = await User.find({ role: { $ne: 'admin' } }).select('name email age description isBanned role').sort({ createdAt: -1 });
    return NextResponse.json({ users }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
