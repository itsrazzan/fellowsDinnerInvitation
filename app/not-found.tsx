import Link from 'next/link';

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: '2rem',
        fontFamily: 'Arial, sans-serif',
        background: '#060d1f',
        color: '#fbf3e0',
        textAlign: 'center',
      }}
    >
      <div>
        <p style={{ letterSpacing: '.2em', textTransform: 'uppercase', color: '#d4a752' }}>
          404
        </p>
        <h1 style={{ fontSize: '1.6rem', margin: '.5rem 0 1rem' }}>
          Undangan tidak ditemukan
        </h1>
        <p style={{ color: '#9fb0cb', marginBottom: '1.5rem' }}>
          Link yang kamu buka mungkin sudah berubah atau tidak lagi tersedia.
        </p>
        <Link
          href="/"
          style={{
            color: '#060d1f',
            background: '#d4a752',
            padding: '.7rem 1.1rem',
            borderRadius: 999,
            textDecoration: 'none',
            fontWeight: 600,
          }}
        >
          Kembali ke undangan
        </Link>
      </div>
    </main>
  );
}
