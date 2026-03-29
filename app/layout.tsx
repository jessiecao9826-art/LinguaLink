import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '翻译 — 中英文互译',
  description: '温暖的中英文翻译工具',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh">
      <body>{children}</body>
    </html>
  );
}
