import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { getMessages } from 'next-intl/server';
import "./globals.css"

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>; // ✅ params الآن Promise
};

export default async function LocaleLayout({ children, params }: Props) {
  const resolvedParams = await params; // ✅ نفك الـ Promise
  const { locale } = resolvedParams;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
