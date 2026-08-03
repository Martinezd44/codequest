import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'CodeQuest — Learn to Engineer',
  description: 'Interactive programming and engineering education platform.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="h-full bg-zinc-950 text-zinc-100 antialiased">
        <Navbar />
        {/* Mobile: offset the fixed top bar. Desktop: offset the fixed sidebar. */}
        <main className="pt-14 md:pt-0 md:ml-56 min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
