import type { Metadata } from 'next';
import LegalPage from '../LegalPage';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Legal notice | Comillas Investment Club', alternates: { canonical: '/legal-notice' } };

export default function Page() {
  return <LegalPage field="legalNotice" />;
}
