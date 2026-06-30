import type { Metadata } from 'next';
import Link from 'next/link';
import SectionHead from '@/components/SectionHead';
import Statement, { GoldDot } from '@/components/brand/GoldDot';
import PeopleGrid from '@/components/people/PeopleGrid';
import CTA from '@/components/ui/CTA';
import { getPeople, getServices } from '@/lib/content';
import styles from './about.module.css';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Oyster Group drives narratives and protects reputations when it matters most — a strategic communications, government relations and crisis management firm founded by industry veterans.',
};

const PRINCIPLES = [
  { word: 'Strategic', body: 'Every move serves the outcome. We see around corners and plan three steps ahead.' },
  { word: 'Discreet', body: 'We work behind the scenes, on the most sensitive matters. Confidence is quiet.' },
  { word: 'Driven', body: 'We measure ourselves by results — reputations protected, narratives reshaped.' },
];

export default function AboutPage() {
  const people = getPeople();
  const services = getServices();

  return (
    <>
      {/* Opening — the page title and the positioning statement, combined. */}
      <section className={styles.opening}>
        <div className="container">
          <p className={styles.eyebrow}>About</p>
          <h1 className={`display ${styles.title}`}>
            <Statement>
              Oyster Group drives narratives and protects reputations when it matters most.
            </Statement>
          </h1>

          <div className={styles.lede}>
            <p className={styles.support}>
              We are a strategic communications, government relations and crisis management firm,
              founded by industry veterans with decades of experience in business, government, law,
              and media. Our team has been on the front lines for many of Canada&rsquo;s most
              high-stakes, high-profile issues &mdash; trusted advisors to many of Canada&rsquo;s
              most prominent leaders in business and politics.
            </p>

            <div className={styles.disciplines}>
              <p className={styles.disciplinesLabel}>What we do</p>
              <ul>
                {services.map((s) => (
                  <li key={s.slug}>
                    <span className={styles.dot} aria-hidden="true" />
                    <Link href={`/services#${s.slug}`} className={styles.disciplineLink}>
                      {s.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <span className={styles.dot} aria-hidden="true" />
                  <Link href="/services" className={styles.disciplineLink}>
                    Explore our services <span aria-hidden="true">→</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Team — flat list, full colour, bios open in a pop-up */}
      <section id="team" className={styles.team}>
        <div className="container">
          <SectionHead eyebrow="The team" title="Senior counsel with front-lines experience." />
          <PeopleGrid people={people} small fullColor />
        </div>
      </section>

      {/* Our principles — gold dot closes each word */}
      <section className={styles.principles}>
        <div className="container">
          <p className={styles.principlesEyebrow}>Our principles</p>
          <h2 className={`h2 ${styles.principlesTitle}`}>
            {PRINCIPLES.map((p) => (
              <span key={p.word}>
                {p.word}
                <GoldDot />{' '}
              </span>
            ))}
          </h2>
          <div className={styles.principleGrid}>
            {PRINCIPLES.map((p) => (
              <div key={p.word} className={styles.principle}>
                <h3 className={styles.principleWord}>{p.word}</h3>
                <p className={styles.principleBody}>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.close}>
        <div className="container">
          <div className={styles.closeInner}>
            <h2 className={`h2 ${styles.closeTitle}`}>
              <Statement>We’re ready when you are.</Statement>
            </h2>
            <CTA href="/contact" variant="bordered">
              Get in touch
            </CTA>
          </div>
        </div>
      </section>
    </>
  );
}
