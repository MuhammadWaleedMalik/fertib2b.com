import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Blog from '@/models/Blog';
import { hasAdminSession } from '@/lib/admin-session';

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    if (!(await hasAdminSession())) return NextResponse.json({ error: 'Administrator access required' }, { status: 403 });
    await dbConnect();
    const { id } = await params;
    const blog = await Blog.findByIdAndDelete(id);
    if (!blog) {
      return NextResponse.json({ error: 'Blog not found' }, { status: 404 });
    }
    return NextResponse.json({ message: 'Blog deleted successfully' }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    if (!(await hasAdminSession())) return NextResponse.json({ error: 'Administrator access required' }, { status: 403 });
    const { title, description } = await req.json();
    await dbConnect();
    
    const { id } = await params;
    const blog = await Blog.findByIdAndUpdate(id, { title, description }, { new: true, runValidators: true });
    if (!blog) {
      return NextResponse.json({ error: 'Blog not found' }, { status: 404 });
    }
    return NextResponse.json({ message: 'Blog updated successfully', blog }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
