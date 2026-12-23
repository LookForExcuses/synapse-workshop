import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { getCurrentUser } from '@/lib/session';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'SYNAPSE // Мастерская — AI-системы без воды',
  description:
    'Практикум по AI-системам, автоматизации и вайбкодингу на базе labsnotes.xyz. Пять стартовых уроков бесплатно после входа через Telegram.',
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getCurrentUser();

  return (
    <html lang="ru" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body>
        <a href="#content" className="skip-link">
          К содержанию
        </a>
        <SiteHeader
          user={
            user
              ? {
                  name: user.name,
                  telegramUsername: user.telegramUsername,
                }
              : null
          }
        />
        <main id="content" className="min-h-[70vh]">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
