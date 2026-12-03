import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { readGuestData } from '@/lib/blob';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Daftar Link Undangan | Gala Dinner Fellowship 2026',
};

export default async function DaftarLinkPage() {
  const { data } = await readGuestData();
  const headerList = await headers();
  const host = headerList.get('x-forwarded-host') ?? headerList.get('host') ?? '';
  const protocol = headerList.get('x-forwarded-proto') ?? 'https';
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || (host ? `${protocol}://${host}` : '');
  const guests = [...data.guests].sort((a, b) => a.no - b.no);

  return (
    <main
      style={{
        fontFamily: 'Arial, sans-serif',
        margin: '2rem auto',
        padding: '0 1rem',
        maxWidth: 900,
        color: '#182033',
        background: '#f5f7fb',
      }}
    >
      <h1 style={{ fontSize: '1.6rem' }}>Daftar Link Undangan</h1>
      <p style={{ color: '#596579' }}>
        Gala Dinner Fellowship 2026 — {guests.length} undangan
      </p>
      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          background: 'white',
          boxShadow: '0 4px 18px #18203312',
        }}
      >
        <thead>
          <tr>
            <th style={thStyle}>No.</th>
            <th style={thStyle}>Nama Penerima</th>
            <th style={thStyle}>Link</th>
          </tr>
        </thead>
        <tbody>
          {guests.map((guest) => (
            <tr key={guest.id}>
              <td style={tdStyle}>{String(guest.no).padStart(2, '0')}</td>
              <td style={tdStyle}>{guest.name}</td>
              <td style={tdStyle}>
                <a
                  href={`/${guest.slug}`}
                  style={{ color: '#174f8c', fontWeight: 600 }}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Buka undangan
                </a>
                {baseUrl ? (
                  <div style={{ color: '#7a8496', fontSize: 12, marginTop: 4 }}>
                    {baseUrl}/{guest.slug}
                  </div>
                ) : null}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}

const thStyle = {
  padding: '.7rem .8rem',
  borderBottom: '1px solid #e5e9f0',
  textAlign: 'left' as const,
  background: '#dce9f5',
};

const tdStyle = {
  padding: '.7rem .8rem',
  borderBottom: '1px solid #e5e9f0',
  textAlign: 'left' as const,
};
