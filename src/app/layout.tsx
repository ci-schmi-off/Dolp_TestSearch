import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dolp Anomaliesearch Core© | DOLP Framework™',
  description: 'DOLP Framework - Anomaliesearch Systems Core by Cindy Schmidt 2026',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
