import type { Metadata } from 'next';
import CrisisHero from '@/components/crisis/CrisisHero';
import CrisisHotline from '@/components/crisis/CrisisHotline';
import CrisisQuiz from '@/components/crisis/CrisisQuiz';
import SectionHead from '@/components/SectionHead';
import CTA from '@/components/ui/CTA';
import {
  getCrisisQuiz,
  getSiteSettings,
  getServices,
  getServiceBySlug,
} from '@/lib/content';
import styles from './crisis.module.css';

export const metadata: Metadata = {
  title: 'Crisis Management',
  description:
    'When it happens, every minute counts. Oyster Group has been on the front lines of Canada’s most high-stakes issues. Reach the crisis line and assess your readiness.',
};

export default function CrisisPage() {
  const quiz = getCrisisQuiz();
  const s = getSiteSettings();
  const crisisService = getServiceBySlug('crisis-and-issues-management');
  const serviceTitleBySlug = Object.fromEntries(
    getServices().map((sv) => [sv.slug, sv.title]),
  );

  return (
    <>
      <CrisisHero words={quiz.cyclingWords} crisisEmail={s.crisis.email} />

      {/* Hotline + supporting approach */}
      <section className="section">
        <div className="container">
          <div className={styles.split}>
            <div>
              <hr className="gold-rule" />
              <h2 className={`h2 ${styles.h2}`}>Calm command when it counts.</h2>
              <p className={styles.lead}>
                {crisisService?.summary}
              </p>
              {crisisService?.body.map((p, i) => (
                <p key={i} className={styles.body}>
                  {p}
                </p>
              ))}
              <ul className={styles.caps}>
                {crisisService?.subCapabilities.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className={styles.cta}>
                <CTA href="/services#crisis-and-issues-management">
                  Crisis &amp; Issues Management
                </CTA>
              </div>
            </div>
            <aside className={styles.hotline}>
              <CrisisHotline crisis={s.crisis} />
            </aside>
          </div>
        </div>
      </section>

      {/* Readiness quiz */}
      <section id="readiness-quiz" className={`bleed ${styles.quizBand}`}>
        <div className="container">
          <SectionHead
            eyebrow="Readiness check"
            title="How prepared are you, really?"
            intro="Six quick questions. An honest read on your readiness — and where the gaps are. Two minutes, no account, answers stay on your device."
          />
          <CrisisQuiz
            quiz={quiz}
            crisisEmail={s.crisis.email}
            serviceTitleBySlug={serviceTitleBySlug}
          />
        </div>
      </section>
    </>
  );
}
