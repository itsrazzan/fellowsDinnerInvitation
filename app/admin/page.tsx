import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { logoutAction } from '@/app/admin/actions';
import CopyLinkButton from '@/components/CopyLinkButton';
import DeleteGuestButton from '@/components/DeleteGuestButton';
import GuestForm from '@/components/GuestForm';
import { getSession } from '@/lib/auth';
import { readGuestData } from '@/lib/blob';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin Undangan | Gala Dinner Fellowship 2026',
  robots: { index: false, follow: false },
};

type Props = {
  searchParams: Promise<{ edit?: string }>;
};

export default async function AdminPage({ searchParams }: Props) {
  if (!(await getSession())) {
    redirect('/admin/login');
  }

  const [{ edit }, snapshot] = await Promise.all([searchParams, readGuestData()]);
  const guests = [...snapshot.data.guests].sort((a, b) => a.no - b.no);
  const editing = edit ? guests.find((guest) => guest.id === edit) : undefined;

  return (
    <>
      <div className="admin-topbar">
        <div>
          <p className="admin-eyebrow">Gala Dinner Fellowship 2026</p>
          <h1 className="admin-title">Admin Undangan</h1>
        </div>
        <nav className="admin-nav" aria-label="Navigasi admin">
          <Link className="admin-btn admin-btn--ghost admin-btn--small" href="/daftar-link">
            Daftar link
          </Link>
          <Link className="admin-btn admin-btn--ghost admin-btn--small" href="/">
            Lihat undangan
          </Link>
          <form action={logoutAction}>
            <button className="admin-btn admin-btn--ghost admin-btn--small" type="submit">
              Keluar
            </button>
          </form>
        </nav>
      </div>

      <div className="admin-grid admin-grid--split">
        <section className="admin-card" aria-labelledby="form-title">
          <h2 className="admin-title" id="form-title">
            {editing ? 'Edit tamu' : 'Tambah tamu'}
          </h2>
          <p className="admin-hint" style={{ marginBottom: '1rem' }}>
            {editing
              ? 'Ubah nama, slug, atau sapaan lalu simpan.'
              : 'Isi nama tamu. Slug dan sapaan dapat dibiarkan otomatis.'}
          </p>
          <GuestForm key={editing?.id ?? 'new'} guest={editing} />
          {editing ? (
            <p className="admin-hint" style={{ marginTop: '1rem' }}>
              <Link href="/admin">Batal edit</Link>
            </p>
          ) : null}
        </section>

        <section className="admin-card" aria-labelledby="list-title">
          <h2 className="admin-title" id="list-title">
            Daftar tamu
          </h2>
          <p className="admin-count">{guests.length} undangan</p>

          <div className="admin-scroll">
            <table className="admin-table">
              <thead>
                <tr>
                  <th scope="col">No.</th>
                  <th scope="col">Nama</th>
                  <th scope="col">Slug</th>
                  <th scope="col">Sapaan</th>
                  <th scope="col">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {guests.map((guest) => (
                  <tr key={guest.id}>
                    <td>{String(guest.no).padStart(2, '0')}</td>
                    <td>
                      <Link href={`/${guest.slug}`} target="_blank" rel="noopener noreferrer">
                        {guest.name}
                      </Link>
                    </td>
                    <td className="admin-slug">/{guest.slug}</td>
                    <td>{guest.salutation}</td>
                    <td>
                      <div className="admin-actions">
                        <Link
                          className="admin-btn admin-btn--ghost admin-btn--small"
                          href={`/admin?edit=${encodeURIComponent(guest.id)}`}
                        >
                          Edit
                        </Link>
                        <CopyLinkButton slug={guest.slug} />
                        <DeleteGuestButton id={guest.id} name={guest.name} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {guests.length === 0 ? <p className="admin-empty">Belum ada tamu.</p> : null}
        </section>
      </div>
    </>
  );
}
