import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import LoginForm from '@/components/LoginForm';
import { getSession } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Masuk Admin | Gala Dinner Fellowship 2026',
  robots: { index: false, follow: false },
};

type Props = {
  searchParams: Promise<{ next?: string }>;
};

export default async function AdminLoginPage({ searchParams }: Props) {
  if (await getSession()) {
    redirect('/admin');
  }

  const { next } = await searchParams;
  const target = next && next.startsWith('/admin') ? next : '/admin';

  return (
    <div className="admin-login">
      <div className="admin-card">
        <p className="admin-eyebrow">Gala Dinner Fellowship 2026</p>
        <h1 className="admin-login__title">Admin Undangan</h1>
        <p className="admin-hint" style={{ marginBottom: '1.25rem' }}>
          Masukkan password untuk mengelola daftar tamu.
        </p>
        <LoginForm next={target} />
        <div className="admin-divider" />
        <p className="admin-hint">
          <Link href="/">← Kembali ke undangan</Link>
        </p>
      </div>
    </div>
  );
}
