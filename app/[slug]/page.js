import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { isPageEnabled } from '@/config/pages';
import TreasuryPage from '@/components/TreasuryPage';
import PaymentsPage from '@/components/PaymentsPage';
import AccountsPage from '@/components/AccountsPage';
import InvoicingPage from '@/components/InvoicingPage';
import CardsPage from '@/components/CardsPage';
import CompanySetupPage from '@/components/CompanySetupPage';
import PerlaPage from '@/components/PerlaPage';
import GuidoPage from '@/components/GuidoPage';
import AccountantsPage from '@/components/AccountantsPage';
import PricingPage from '@/components/PricingPage';
import AboutUsPage from '@/components/AboutUsPage';
import CareersPage from '@/components/CareersPage';
import BlogPage from '@/components/BlogPage';
import ToolsPage from '@/components/ToolsPage';
import JourneyPage from '@/components/JourneyPage';
import ConsultingPage from '@/components/ConsultingPage';
import HowItWorksPage from '@/components/HowItWorksPage';
import { OpenPositionsPage, SpontaneousApplicationPage } from '@/components/JobsBoardPage';
import { EditorialPage, Demo } from './ui';
import { editorial } from '@/lib/data';

const PATH_TO_KEY = {
  '/treasury/': 'treasury',
  '/payments/': 'payments',
  '/accounts/': 'accounts',
  '/invoicing/': 'invoicing',
  '/cards/': 'cards',
  '/company-setup/': 'company-setup',
  '/guido/': 'guido',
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
  if (pageKey && !isPageEnabled(pageKey)) {
    notFound();
  }

  if (path === '/treasury/') return <TreasuryPage />;
  if (path === '/payments/') return <PaymentsPage />;
  if (path === '/accounts/') return <AccountsPage />;
  if (path === '/invoicing/') return <InvoicingPage />;
  if (path === '/cards/') return <CardsPage />;
  if (path === '/company-setup/') return <CompanySetupPage />;
  if (path === '/perla/') return <PerlaPage />;
  if (path === '/guido/') return <GuidoPage />;
  if (path === '/accountants/') return <AccountantsPage />;
  if (path === '/pricing/') return <PricingPage />;
  if (path === '/about-us/') return <AboutUsPage />;
  if (path === '/careers/') return <CareersPage />;
  if (path === '/blog/') return <BlogPage />;
  if (path === '/tools/') return <ToolsPage />;
  if (path === '/journey/') return <JourneyPage />;
  if (path === '/consulting/') return <ConsultingPage />;
  if (path === '/how-it-works/') return <HowItWorksPage />;
  if (path === '/open-positions/') return <OpenPositionsPage />;
  if (path === '/spontaneous-application/') {
    return <SpontaneousApplicationPage searchParams={resolvedSearchParams} />;
  }
  if (editorial[path]) return <EditorialPage data={editorial[path]} career={false} />;
  if (path === '/demo/') return <Demo />;
  notFound();
}

export default function Page(props) {
  return (
    <Suspense fallback={null}>
      <SlugResolver {...props} />
    </Suspense>
  );
}
