import type { Metadata } from 'next';
import CrisisHero from '@/components/crisis/CrisisHero';
import CrisisHotline from '@/components/crisis/CrisisHotline';
import CrisisQuiz from '@/components/crisis/CrisisQuiz';
import SectionHead from '@/components/SectionHead';
import Reveal from '@/components/Reveal';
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

const APPROACH = [
  {
    step: 'Take command',
    body: 'Within the first hour we build the decision-making structure — who is in the room, who speaks, and what we actually know. Calm replaces chaos.',
  },
  {
    step: 'Control the narrative',
    body: 'We align legal, communications and stakeholder strategy so every audience — media, regulators, employees, the public — hears one clear, credible account.',
  },
  {
    step: 'Protect what matters',
    body: 'Your reputation, your relationships, and your licence to operate — defended through the worst of it, and rebuilt once the pressure lifts.',
  },
  {
    step: 'Fortify for next time',
    body: 'When the dust settles we pressure-test what happened, so the organization comes through stronger and readier than before.',
  },
];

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

      {/* Intro + hotline */}
      <section className={styles.intro}>
        <div className="container">
          <div className={styles.split}>
            <div>
              <hr className="gold-rule" />
              <h2 className={`h2 ${styles.h2}`}>Calm command when it counts.</h2>
              <p className={styles.lead}>{crisisService?.summary}</p>
              <ul className={styles.caps}>
                {crisisService?.subCapabilities.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <aside className={styles.hotline}>
              <CrisisHotline crisis={s.crisis} />
            </aside>
          </div>
        </div>
      </section>

      {/* Our approach */}
      <section className={styles.approach}>
        <div className="container">
          <SectionHead
            eyebrow="Our approach"
            title="How we take command."
            intro="Crises move fast. Our method is built to move faster — and to keep you steady while it does."
          />
          <ol className={styles.timeline}>
            {APPROACH.map((a, i) => (
              <Reveal as="li" key={a.step} delay={i * 120} className={styles.tStep}>
                <span className={styles.tDot} aria-hidden="true" />
                <span className={styles.tNum}>{String(i + 1).padStart(2, '0')}</span>
                <h3 className={styles.tTitle}>{a.step}</h3>
                <p className={styles.tBody}>{a.body}</p>
              </Reveal>
            ))}
          </ol>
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
