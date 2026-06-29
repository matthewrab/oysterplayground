import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import Prose from '@/components/Prose';
import { getSiteSettings } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Accessibility',
  description:
    'Oyster Group’s commitment to an accessible website that meets WCAG 2.2 AA, and how to report a barrier.',
};

export default function AccessibilityPage() {
  const { general } = getSiteSettings();

  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Accessibility."
        lead="Our commitment to a website everyone can use."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Accessibility' }]}
      />
      <section className="section">
        <div className="container">
          <Prose
            blocks={[
              'This accessibility statement is placeholder copy prepared for layout and review purposes only, and should be reviewed and approved by counsel before publication. It sets out Oyster Group’s approach to making this website usable for the widest possible audience.',
              'We are committed to meeting the Web Content Accessibility Guidelines (WCAG) 2.2 at Level AA. In practice, this means semantic structure, clear and consistent navigation, sufficient colour contrast, visible focus states, full keyboard operability, alternative text for meaningful images, and respect for reduced-motion preferences.',
              'Accessibility is treated as an ongoing commitment rather than a one-time effort. We test against assistive technologies and review new content and features as the site evolves, in keeping with our obligations under applicable Canadian accessibility legislation.',
              `If you encounter a barrier on this site, or need information in an alternative format, we want to hear from you. Please contact us at ${general.email} with a description of the issue and the page involved, and we will respond as promptly as we can.`,
            ]}
          />
        </div>
      </section>
    </>
  );
}
