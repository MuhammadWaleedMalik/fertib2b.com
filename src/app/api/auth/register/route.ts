import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';

export async function POST(req: Request) {
  try {
    const { name, email: suppliedEmail, password, age, description } = await req.json();
    const email = typeof suppliedEmail === 'string' ? suppliedEmail.trim().toLowerCase() : '';

    if (!name || !email || typeof password !== 'string' || password.length < 8 || password.length > 72) {
      return NextResponse.json({ error: 'Please provide name, email, and password' }, { status: 400 });
    }
    if (email === process.env.ADMIN_EMAIL?.toLowerCase()) {
      return NextResponse.json({ error: 'Email already exists' }, { status: 409 });
    }

    await dbConnect();

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ error: 'Email already exists' }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      age: Number(age) || null,
      description
    });

    return NextResponse.json({ message: 'User registered successfully' }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
