import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import { hasAdminSession } from '@/lib/admin-session';

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    if (!(await hasAdminSession())) return NextResponse.json({ error: 'Administrator access required' }, { status: 403 });
    await dbConnect();
    const { id } = await params;
    const user = await User.findOneAndDelete({ _id: id, role: { $ne: 'admin' } });
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }
    return NextResponse.json({ message: 'User deleted successfully' }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    if (!(await hasAdminSession())) return NextResponse.json({ error: 'Administrator access required' }, { status: 403 });
    const { action } = await req.json();
    if (action !== 'ban' && action !== 'unban') return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
    await dbConnect();
    const { id } = await params;
    const user = await User.findOneAndUpdate({ _id: id, role: { $ne: 'admin' } }, {
      $set: { isBanned: action === 'ban' }, $inc: { sessionVersion: 1 },
    }, { new: true }).select('name email age description isBanned role');
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });
    return NextResponse.json({ message: 'User updated', user });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
