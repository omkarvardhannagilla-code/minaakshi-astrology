import type { Metadata } from 'next';
import { Cinzel, Playfair_Display, Inter } from 'next/font/google';
import './globals.css';

const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-cinzel',
  weight: ['400', '500', '600', '700'],
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Minaakshi — Astrology, Numerology & Tarot',
  description:
    'Discover your path through Vedic astrology, numerology, and tarot with Minaakshi — certified astrologer, numerologist, tarot reader, and Reiki master.',
  keywords: [
    'astrology', 'numerology', 'tarot reading', 'Vedic astrology',
    'Minaakshi', 'tarot card reading', 'birth chart', 'reiki healing',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cinzel.variable} ${playfair.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
