import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const interLocal = localFont({
  src: '../fonts/Inter_18pt-Regular.ttf',
  weight: '400',
  style: 'normal',
});

export const metadata: Metadata = {
  title: 'JAO',
  description: 'Shop, Gallery, and Info',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${interLocal.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}