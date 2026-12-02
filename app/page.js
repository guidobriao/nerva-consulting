import ConsultingPage from '@/components/ConsultingPage';
import { isPageEnabled } from '@/config/pages';

export default function HomePage() {
  if (!isPageEnabled('home')) {
    return <ConsultingPage />;
  }
  // Qui puoi renderizzare la tua Home completa quando NEXT_PUBLIC_PAGE_HOME=TRUE in .env.local
  return <ConsultingPage />;
}
