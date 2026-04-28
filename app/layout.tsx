import type { Metadata } from 'next';
import { Inter, Space_Grotesk, Orbitron } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
});

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-digital',
});

export const metadata: Metadata = {
  title: "It's Me - Smart Alarm Assistant",
  description: 'Professional high-end smart alarm and assistant embedded system.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${orbitron.variable}`}>
      <body suppressHydrationWarning className="bg-[#050505] text-white min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
