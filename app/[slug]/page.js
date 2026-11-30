import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { isPageEnabled } from '@/config/pages';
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

const PATH_TO_KEY = {
  '/treasury/': 'treasury',
  '/payments/': 'payments',
  '/accounts/': 'accounts',
  '/invoicing/': 'invoicing',
  '/cards/': 'cards',
  '/company-setup/': 'company-setup',
  '/guido/': 'guido',
  '/perla/': 'guido',
  '/accountants/': 'accountants',
  '/consulting/': 'consulting',
  '/pricing/': 'pricing',
  '/about-us/': 'about-us',
  '/careers/': 'careers',
  '/blog/': 'blog',
  '/tools/': 'tools',
};

async function SlugResolver({ params, searchParams }) {
  const { slug } = await params;
  const resolvedSearchParams = (await searchParams) || {};
  const path = `/${slug}/`;

  const pageKey = PATH_TO_KEY[path];
  if (pageKey && !isPageEnabled(pageKey)) notFound();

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

export default function Page(props) {
  return (
    <Suspense fallback={null}>
      <SlugResolver {...props} />
    </Suspense>
  );
}
