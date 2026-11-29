import { notFound } from 'next/navigation';
import TreasuryPage from '@/components/TreasuryPage';
import PaymentsPage from '@/components/PaymentsPage';
import AccountsPage from '@/components/AccountsPage';
import InvoicingPage from '@/components/InvoicingPage';
import CardsPage from '@/components/CardsPage';
import PricingPage from '@/components/PricingPage';
import AboutUsPage from '@/components/AboutUsPage';
import AccountantsPage from '@/components/AccountantsPage';
import CompanySetupPage from '@/components/CompanySetupPage';
import GuidoPage from '@/components/GuidoPage';
import BlogPage from '@/components/BlogPage';
import HowItWorksPage from '@/components/HowItWorksPage';
import { OpenPositionsPage, SpontaneousApplicationPage } from '@/components/JobsBoardPage';
import { EditorialPage, ResourceHub } from './ui';
import { editorial } from '@/lib/data';

const ENV_FLAGS = {
  '/treasury/': 'NEXT_PUBLIC_PAGE_TESORERIA',
  '/payments/': 'NEXT_PUBLIC_PAGE_PAGAMENTI',
  '/accounts/': 'NEXT_PUBLIC_PAGE_CONTI',
  '/invoicing/': 'NEXT_PUBLIC_PAGE_FATTURAZIONE',
  '/cards/': 'NEXT_PUBLIC_PAGE_CARTE',
  '/company-setup/': 'NEXT_PUBLIC_PAGE_APERTURA_AZIENDA',
  '/guido/': 'NEXT_PUBLIC_PAGE_AGENTE_AI',
  '/accountants/': 'NEXT_PUBLIC_PAGE_COMMERCIALISTI',
  '/consulting/': 'NEXT_PUBLIC_PAGE_CONSULTING',
  '/pricing/': 'NEXT_PUBLIC_PAGE_PREZZI',
  '/about-us/': 'NEXT_PUBLIC_PAGE_CHI_SIAMO',
  '/careers/': 'NEXT_PUBLIC_PAGE_LAVORA_CON_NOI',
  '/blog/': 'NEXT_PUBLIC_PAGE_BLOG',
  '/tools/': 'NEXT_PUBLIC_PAGE_RISORSE',
};

export default async function Page({ params, searchParams }) {
  const { slug } = await params;
  const resolvedSearchParams = (await searchParams) || {};
  const path = `/${slug}/`;

  const flag = ENV_FLAGS[path];
  if (flag && process.env[flag] === 'FALSE') notFound();

  if (path === '/treasury/') return <TreasuryPage />;
  if (path === '/payments/') return <PaymentsPage />;
  if (path === '/accounts/') return <AccountsPage />;
  if (path === '/invoicing/') return <InvoicingPage />;
  if (path === '/cards/') return <CardsPage />;
  if (path === '/pricing/') return <PricingPage />;
  if (path === '/about-us/') return <AboutUsPage />;
  if (path === '/accountants/') return <AccountantsPage />;

  if (path === '/company-setup/') return <CompanySetupPage />;
  if (path === '/guido/') return <GuidoPage />;
  if (path === '/blog/') return <BlogPage />;
  if (path === '/open-positions/') return <OpenPositionsPage />;
  if (path === '/spontaneous-application/') {
    return <SpontaneousApplicationPage searchParams={resolvedSearchParams} />;
  }
  if (path === '/how-it-works/') return <HowItWorksPage />;

  if (path === '/consulting/' || path === '/privacy-policy/') {
    return <main style={{ minHeight: '60vh' }} />;
  }

  if (editorial[path]) return <EditorialPage data={editorial[path]} career={path === '/careers/'} />;
  if (path === '/tools/') return <ResourceHub />;
  notFound();
}
