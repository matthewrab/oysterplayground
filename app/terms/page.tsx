import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import Prose from '@/components/Prose';

export const metadata: Metadata = {
  title: 'Terms',
  description: 'The terms governing your use of the Oyster Group website.',
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms."
        lead="The terms that govern your use of this website."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Terms' }]}
      />
      <section className="section">
        <div className="container">
          <Prose
            blocks={[
              'These terms of use are placeholder copy prepared for layout and review purposes only, and must be reviewed and approved by legal counsel before publication. By accessing this website, you agree to be bound by the terms set out here, as they may be updated from time to time.',
              'The content on this site is provided for general information about Oyster Group and its services. It does not constitute professional, legal, or strategic advice, and should not be relied upon as a substitute for a direct engagement with our team. Nothing on this site creates an advisory relationship.',
              'All text, graphics, the Oyster Group name and wordmark, and other materials on this site are owned by or licensed to Oyster Group and are protected by applicable intellectual property laws. You may not reproduce, distribute, or otherwise use them without our prior written permission.',
              'We make reasonable efforts to keep the information on this site current and accurate, but we provide it on an “as is” basis without warranties of any kind. To the fullest extent permitted by law, Oyster Group is not liable for any loss arising from your use of, or reliance on, this site.',
              'These terms are governed by the laws of the Province of Ontario and the federal laws of Canada applicable therein. If any provision is found unenforceable, the remaining provisions continue in full effect.',
            ]}
          />
        </div>
      </section>
    </>
  );
}
