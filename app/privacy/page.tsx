import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import Prose from '@/components/Prose';
import { getSiteSettings } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Privacy',
  description:
    'How Oyster Group collects, uses, and safeguards personal information, in line with Canadian privacy law (PIPEDA).',
};

export default function PrivacyPage() {
  const { general } = getSiteSettings();

  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy."
        lead="How we handle the personal information you share with us."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Privacy' }]}
      />
      <section className="section">
        <div className="container">
          <Prose
            blocks={[
              'This privacy policy is placeholder copy prepared for layout and review purposes only, and must be reviewed and approved by legal counsel before publication. It is intended to reflect Oyster Group’s obligations under Canada’s Personal Information Protection and Electronic Documents Act (PIPEDA) and applicable provincial privacy legislation.',
              'We collect personal information only when you choose to provide it — for example, when you submit our contact form, sign up for our newsletter, apply for a role, or reach our crisis line. The information may include your name, organization, email address, and the contents of your message. We do not collect more than we need.',
              'We use this information solely to respond to your enquiry, to provide the services you have requested, and to send communications you have consented to receive. We do not sell personal information. Where we rely on consent, you may withdraw it at any time, and you may unsubscribe from any newsletter using the link in each message.',
              'We retain personal information only for as long as necessary to fulfil the purpose for which it was collected or as required by law, and we apply reasonable administrative and technical safeguards to protect it against loss, misuse, and unauthorized access.',
              `You have the right to access and correct the personal information we hold about you, and to ask questions about how it is handled. To make a request or raise a concern, contact us at ${general.email}.`,
            ]}
          />
        </div>
      </section>
    </>
  );
}
