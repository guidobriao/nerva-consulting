import { notFound } from 'next/navigation';
import TreasuryPage from '@/components/TreasuryPage';
import PaymentsPage from '@/components/PaymentsPage';
import AccountsPage from '@/components/AccountsPage';
import InvoicingPage from '@/components/InvoicingPage';
import CardsPage from '@/components/CardsPage';
import CompanySetupPage from '@/components/CompanySetupPage';
import PerlaPage from '@/components/PerlaPage';
import AccountantsPage from '@/components/AccountantsPage';
import PricingPage from '@/components/PricingPage';
import AboutUsPage from '@/components/AboutUsPage';
import CareersPage from '@/components/CareersPage';
import BlogPage from '@/components/BlogPage';
import { OpenPositionsPage, SpontaneousApplicationPage } from '@/components/JobsBoardPage';
import { ProductPage, EditorialPage, ResourceHub, Demo } from './ui';
import { productPages, editorial } from '@/lib/data';

export default async function Page({ params, searchParams }) {
  const { slug } = await params;
  const resolvedSearchParams = (await searchParams) || {};
  const path = `/${slug}/`;
  if (path === '/treasury/') return <TreasuryPage />;
  if (path === '/payments/') return <PaymentsPage />;
  if (path === '/accounts/') return <AccountsPage />;
  if (path === '/invoicing/') return <InvoicingPage />;
  if (path === '/cards/') return <CardsPage />;
  if (path === '/company-setup/') return <CompanySetupPage />;
  if (path === '/perla/') return <PerlaPage />;
  if (path === '/accountants/') return <AccountantsPage />;
  if (path === '/pricing/') return <PricingPage />;
  if (path === '/about-us/') return <AboutUsPage />;
  if (path === '/careers/') return <CareersPage />;
  if (path === '/blog/') return <BlogPage />;
  if (path === '/open-positions/') return <OpenPositionsPage />;
  if (path === '/spontaneous-application/') {
    return <SpontaneousApplicationPage searchParams={resolvedSearchParams} />;
  }
  if (path === '/consulting/') {
    return <main style={{ minHeight: '60vh' }} />;
  }
  if (productPages[path]) return <ProductPage data={productPages[path]} path={path} slug={slug} />;
  if (editorial[path]) return <EditorialPage data={editorial[path]} career={false} />;
  if (path === '/tools/') return <ResourceHub />;
  if (path === '/demo/') return <Demo />;
  notFound();
}
