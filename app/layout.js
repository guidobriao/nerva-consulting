import { Plus_Jakarta_Sans, Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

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
  title: 'Nerva — Gestione finanziaria, tesoreria e contabilità AI',
  description: 'Piattaforma AI per aziende e commercialisti: tesoreria, pagamenti, conti, fatturazione, carte e contabilità.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="it" className={`${plusJakarta.variable} ${inter.variable}`}>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
