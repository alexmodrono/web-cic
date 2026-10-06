import type { Metadata } from 'next';
import LegalPage from '../LegalPage';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Privacy | Comillas Investment Club', alternates: { canonical: '/privacy' } };

export default function Page() {
  return <LegalPage field="privacy" />;
}
