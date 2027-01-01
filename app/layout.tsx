import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Conversational Website Platform',
  description:
    'AI-powered conversational websites for service-based businesses.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${geistSans.className} bg-background text-foreground antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
