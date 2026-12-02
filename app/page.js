import ConsultingPage from '@/components/ConsultingPage';
import HomePageContent from '@/components/HomePageContent';
import { isPageEnabled } from '@/config/pages';

export default function HomePage() {
  if (!isPageEnabled('home')) {
    return <ConsultingPage />;
  }
  return <HomePageContent />;
}
