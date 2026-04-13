import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';
import Providers from './providers';
import { TopBar } from '@/components/top-bar';
import { Footer } from '@/components/footer';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'HobbyFind — 당신에게 딱 맞는 취미를 발견하세요',
  description: '운동형, 지능형, 예술형 중 나에게 맞는 취미를 찾아보세요. 새로운 일상의 시작, HobbyFind.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html suppressHydrationWarning lang="ko">
      <body className={`${geistSans.variable} antialiased bg-white`}>
        <Providers>
          <TopBar />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
