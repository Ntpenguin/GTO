import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'GTO Beginner Trainer',
  description: 'Beginner-friendly GTO poker drills for Cash and Tournament formats.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
