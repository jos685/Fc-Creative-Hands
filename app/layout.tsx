import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';

const geist = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://creativehands.fc'),
  title: {
    default: 'Creative Hands FC — Built from Passion, Driven by Unity',
    template: '%s | Creative Hands FC',
  },
  description:
    'Official website of Creative Hands Football Club. Follow fixtures, results, squad and shop the latest merchandise.',
  keywords: ['Creative Hands FC', 'football', 'Kenya football', 'FKF Division Two', 'Nairobi', 'Mukuru', 'Embakasi'],
  openGraph: {
    siteName: 'Creative Hands FC',
    type: 'website',
    locale: 'en_GB',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${geist.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-black text-white antialiased">
        <Navbar />
        <div className="flex-1 bg-gray-900">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
