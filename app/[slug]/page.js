import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { PAGE_BY_PATH, PAGE_SLUGS, isPageEnabled } from '@/config/pages';
import TreasuryPage from '@/components/TreasuryPage';
import PaymentsPage from '@/components/PaymentsPage';
import AccountsPage from '@/components/AccountsPage';
import InvoicingPage from '@/components/InvoicingPage';
import CardsPage from '@/components/CardsPage';
import CompanySetupPage from '@/components/CompanySetupPage';
import GuidoPage from '@/components/GuidoPage';
import AccountantsPage from '@/components/AccountantsPage';
import PricingPage from '@/components/PricingPage';
import AboutUsPage from '@/components/AboutUsPage';
import CareersPage from '@/components/CareersPage';
import BlogPage, { BlogPostPage } from '@/components/BlogPage';
import ToolsPage from '@/components/ToolsPage';
import JourneyPage from '@/components/JourneyPage';
import ConsultingPage from '@/components/ConsultingPage';
import HowItWorksPage from '@/components/HowItWorksPage';
import { OpenPositionsPage, SpontaneousApplicationPage } from '@/components/JobsBoardPage';
import { EditorialPage } from './ui';
import { editorial } from '@/lib/data';

const PAGE_COMPONENTS = {
  treasury: TreasuryPage,
  payments: PaymentsPage,
  accounts: AccountsPage,
  invoicing: InvoicingPage,
  cards: CardsPage,
  'company-setup': CompanySetupPage,
  guido: GuidoPage,
  accountants: AccountantsPage,
  pricing: PricingPage,
  'about-us': AboutUsPage,
  careers: CareersPage,
  blog: BlogPage,
  'blog-post': BlogPostPage,
  tools: ToolsPage,
  journey: JourneyPage,
  consulting: ConsultingPage,
  'how-it-works': HowItWorksPage,
  'open-positions': OpenPositionsPage,
  'spontaneous-application': SpontaneousApplicationPage,
};

const PAGES_READING_SEARCH_PARAMS = new Set(['spontaneous-application']);

export function generateStaticParams() {
  const slugs = new Set(PAGE_SLUGS);
  slugs.add('blog-post');
  return Array.from(slugs).map((slug) => ({ slug }));
}

async function DynamicSearchParamsWrapper({ Component, searchParams }) {
  const resolved = (await searchParams) || {};
  return <Component searchParams={resolved} />;
}

async function SlugResolver({ params, searchParams }) {
  const { slug } = await params;
  const path = `/${slug}/`;

  if (path === '/blog-post/') {
    return <BlogPostPage />;
  }

  const page = PAGE_BY_PATH.get(path);

  if (page) {
    if (!isPageEnabled(page.key)) notFound();

    const Component = PAGE_COMPONENTS[page.key];
    if (Component) {
      if (PAGES_READING_SEARCH_PARAMS.has(page.key)) {
        return <DynamicSearchParamsWrapper Component={Component} searchParams={searchParams} />;
      }
      return <Component />;
    }
  }

  if (editorial[path]) return <EditorialPage data={editorial[path]} career={false} />;
  notFound();
}

export default function Page(props) {
  return (
    <Suspense fallback={null}>
      <SlugResolver {...props} />
    </Suspense>
  );
}
