import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/daftar-link-undangan.html', destination: '/daftar-link', permanent: true },
    ];
  },
};

export default nextConfig;
