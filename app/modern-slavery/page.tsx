import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import Prose from '@/components/Prose';
import { getSiteSettings } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Modern slavery statement',
  description:
    'Oyster Group’s statement on its approach to preventing forced labour and human trafficking in its operations and supply chains.',
};

export default function ModernSlaveryPage() {
  const { general } = getSiteSettings();

  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Modern slavery statement."
        lead="Our approach to forced labour and human trafficking."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Modern slavery' }]}
      />
      <section className="section">
        <div className="container">
          <Prose
            blocks={[
              'This modern slavery statement is placeholder copy prepared for layout and review purposes only, and must be reviewed and approved by legal counsel before publication. It is intended to reflect Oyster Group’s commitment against forced labour, child labour, and human trafficking in its operations and supply chains.',
              'As a professional services firm, Oyster Group’s direct exposure to these risks is limited. Nonetheless, we do not tolerate any form of forced or compulsory labour, and we expect the suppliers and partners we work with to uphold the same standard.',
              'We seek to engage suppliers who share our values, and we are committed to taking reasonable steps to understand and address risks within our supply chain as our practices mature, consistent with applicable Canadian reporting requirements.',
              `Questions about this statement, or concerns about our practices, can be directed to ${general.email}. We review this statement periodically and will update it as our policies develop.`,
            ]}
          />
        </div>
      </section>
    </>
  );
}
