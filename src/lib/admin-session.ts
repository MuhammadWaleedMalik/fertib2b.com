import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';

export async function hasAdminSession() {
  const secret = process.env.JWT_SECRET;
  const token = (await cookies()).get('token')?.value;
  if (!secret || !token) return false;
  try {
    const claims = jwt.verify(token, secret, { algorithms: ['HS256'] });
    return typeof claims !== 'string' && claims.id === 'admin' && claims.role === 'admin' &&
      typeof claims.email === 'string' && claims.email === process.env.ADMIN_EMAIL;
  } catch {
    return false;
  }
}
