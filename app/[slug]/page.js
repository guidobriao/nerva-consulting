import { notFound } from 'next/navigation';
import TreasuryPage from '@/components/TreasuryPage';
import PaymentsPage from '@/components/PaymentsPage';
import AccountsPage from '@/components/AccountsPage';
import { ProductPage, EditorialPage, Pricing, ResourceHub, Demo } from './ui';
import { productPages, editorial } from '@/lib/data';

export default async function Page({ params }) {
  const { slug } = await params;
  const path = `/${slug}/`;
  if (path === '/treasury/') return <TreasuryPage />;
  if (path === '/payments/') return <PaymentsPage />;
  if (path === '/accounts/') return <AccountsPage />;
  if (productPages[path]) return <ProductPage data={productPages[path]} path={path} slug={slug} />;
  if (editorial[path]) return <EditorialPage data={editorial[path]} career={path === '/careers/'} />;
  if (path === '/pricing/') return <Pricing />;
  if (path === '/tools/') return <ResourceHub />;
  if (path === '/demo/') return <Demo />;
  notFound();
}
