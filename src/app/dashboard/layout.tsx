import { redirect } from 'next/navigation';
import { hasAdminSession } from '@/lib/admin-session';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  if (!(await hasAdminSession())) redirect('/login');
  return children;
}
