const keep = [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }];
export default {
  images: { unoptimized: true }, devIndicators: false, poweredByHeader: false,
  headers: async () => [{ source: '/img/:path*', headers: keep }, { source: '/fonts/:path*', headers: keep }],
};
