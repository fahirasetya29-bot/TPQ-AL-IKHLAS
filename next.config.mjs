/** @type {import('next').NextConfig} */
const nextConfig = {
  // Docker memakai build "standalone" (STANDALONE=true diatur di Dockerfile); lokal/hosting Node biasa memakai `next start`.
  output: process.env.STANDALONE === 'true' ? 'standalone' : undefined,
  poweredByHeader: false,
  experimental: {
    // Formulir pendaftaran: foto (1 MB) + berkas (3 MB) + isian
    serverActions: { bodySizeLimit: '4.5mb' },
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'same-origin' },
        ],
      },
    ];
  },
};
export default nextConfig;
