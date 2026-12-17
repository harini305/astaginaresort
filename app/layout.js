import './globals.css';
export const metadata = {
  metadataBase: new URL('https://astaginaresort.vercel.app'),
  title: 'Astagina Resort, Villa & Spa | Garden resort in Legian, Bali',
  description: 'A garden resort in Legian, Bali, with 61 rooms, 13 private villas, two pools, Pangi Bistro, Anjali Spa and garden weddings, 450 metres from Double Six Beach.',
  openGraph: { images: ['/img/hero1-1100.webp'] },
  icons: { icon: '/img/logo.png' },
};
export const viewport = { themeColor: '#2E1A08' };
export default function Layout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/forum.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/figtree.woff2" as="font" type="font/woff2" crossOrigin="" />
        <script dangerouslySetInnerHTML={{ __html: "history.scrollRestoration='manual'" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
