import { cookies } from 'next/headers';
import { Plus_Jakarta_Sans, Inter } from 'next/font/google';
import './globals.css';
import { SiteProvider } from '@/components/SiteProvider';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { DEFAULT_LANG, LANG_COOKIE, isSupportedLang } from '@/lib/locale';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-headline'
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-body'
});

export const metadata = {
  title: 'Nerva: Business Financial Management',
  description: 'Turn cash into decisions.'
};

// La lingua arriva dal cookie, quindi l'intero albero va renderizzato a richiesta.
export const instant = false;

export default async function RootLayout({ children }) {
  const cookieLang = (await cookies()).get(LANG_COOKIE)?.value;
  const lang = isSupportedLang(cookieLang) ? cookieLang : DEFAULT_LANG;

  return (
    <html lang={lang} className={`${plusJakarta.variable} ${inter.variable}`}>
      <body>
        <SiteProvider initialLang={lang}>
          <Header />
          {children}
          <Footer />
        </SiteProvider>
      </body>
    </html>
  );
}
