export function generateStaticParams() {
  return [
    { slug: "consulting" },
    { slug: "about-us" },
    { slug: "how-it-works" },
    { slug: "privacy-policy" },
    { slug: "cookie-policy" },
    { slug: "terms" },
    { slug: "security" },
    { slug: "demo" },
  ];
}

import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { PAGE_BY_PATH, isPageEnabled } from '@/config/pages';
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
import BlogPage from '@/components/BlogPage';
import ToolsPage from '@/components/ToolsPage';
import JourneyPage from '@/components/JourneyPage';
import ConsultingPage from '@/components/ConsultingPage';
import HowItWorksPage from '@/components/HowItWorksPage';
import { OpenPositionsPage, SpontaneousApplicationPage } from '@/components/JobsBoardPage';
import { EditorialPage } from './ui';
import { editorial } from '@/lib/data';

// key (see config/pages.js) -> page component. Keeps routing and the page
// registry in sync: adding a page is one entry there plus one line here.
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
  tools: ToolsPage,
  journey: JourneyPage,
  consulting: ConsultingPage,
  'how-it-works': HowItWorksPage,
  'open-positions': OpenPositionsPage,
  'spontaneous-application': SpontaneousApplicationPage,
};

// Pages that need the raw query string at render time.
const PAGES_READING_SEARCH_PARAMS = new Set(['spontaneous-application']);

async function SlugResolver({ params, searchParams }) {
  const { slug } = await params;
  const path = `/${slug}/`;
  const page = PAGE_BY_PATH.get(path);

  if (page) {
    if (!isPageEnabled(page.key)) notFound();

    const Component = PAGE_COMPONENTS[page.key];
    if (Component) {
      if (PAGES_READING_SEARCH_PARAMS.has(page.key)) {
        const resolvedSearchParams = {};
        return <Component searchParams={resolvedSearchParams} />;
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
