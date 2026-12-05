import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        // Aset statis tidak berubah isinya; tanpa ini Next mengirim
        // "max-age=0, must-revalidate" sehingga setiap kunjungan ulang
        // melakukan revalidasi untuk semua gambar, font, CSS, dan audio.
        source: '/assets/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/daftar-link-undangan.html', destination: '/daftar-link', permanent: true },
    ];
  },
};

export default nextConfig;
