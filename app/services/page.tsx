import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import ServicesShowcase from '@/components/services/ServicesShowcase';
import SectionHead from '@/components/SectionHead';
import WorkCard from '@/components/cards/WorkCard';
import Reveal from '@/components/Reveal';
import CTA from '@/components/ui/CTA';
import { getServices, getFeaturedWork } from '@/lib/content';
import styles from './services.module.css';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Strategic communications, government relations, reputation management and crisis management — discreet, high-stakes counsel for Canada’s leaders across their most consequential moments.',
};

export default function ServicesPage() {
  const services = getServices();
  const work = getFeaturedWork().slice(0, 3);

  return (
    <>
      <PageHeader
        eyebrow="What we do"
        title="High-stakes counsel, end to end."
        lead="We advise Canada’s leaders across the full arc of their most consequential moments — shaping major announcements, winning contested decisions, protecting hard-won reputations, and taking command when a crisis hits."
      />

      <section className={styles.showcase}>
        <div className="container">
          <ServicesShowcase services={services} />
        </div>
      </section>

      {/* Proof — anonymised case studies (Oyster's work is discreet) */}
      <section className={styles.work}>
        <div className="container">
          <SectionHead
            eyebrow="Selected work"
            title="What it looks like in practice."
            intro="Our work is discreet, so it’s anonymised by sector — but the outcomes speak plainly."
            linkHref="/work"
            linkLabel="View all work"
          />
          <div className="grid grid-3">
            {work.map((w, i) => (
              <Reveal key={w.slug} delay={i * 70}>
                <WorkCard item={w} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className="container">
          <SectionHead
            eyebrow="Where to begin"
            title="A conversation is the first step."
            intro="Whether you are preparing for what’s around the corner or facing something already at your door, we’re ready to talk."
          />
          <div className={styles.actions}>
            <CTA href="/contact" variant="bordered">
              Get in touch
            </CTA>
          </div>
        </div>
      </section>
    </>
  );
}
