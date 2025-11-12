import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'StaySense · Property Finder',
  description:
    'Discover beautifully curated stays across Bangalore with an interactive map-first property finder.',
  openGraph: {
    title: 'StaySense · Property Finder',
    description:
      'Discover beautifully curated stays across Bangalore with an interactive map-first property finder.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'StaySense · Property Finder',
    description:
      'Discover beautifully curated stays across Bangalore with an interactive map-first property finder.',
  },
};

const RootLayout = ({ children }: { children: React.ReactNode }) => (
  <html lang="en">
    <body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body>
  </html>
);

export default RootLayout;

