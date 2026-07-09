'use client';

import { useActionState, useMemo, useState } from 'react';
import Link from 'next/link';
import Statement from '../brand/GoldDot';
import CTA from '../ui/CTA';
import { submitQuizResult, type FormResult } from '@/lib/actions';
import type { CrisisQuiz as QuizData } from '@/lib/types';
import styles from './CrisisQuiz.module.css';

/* Crisis readiness quiz (§7A.12C). All six yes/no questions show at once as
   checkboxes (checked = Yes = 1). The score and result update live as the
   visitor answers — no click-through. Each question is tagged to a service so
   the result can name the weakest area (most "No" answers). Pure client-side. */

export default function CrisisQuiz({
  quiz,
  crisisEmail,
  serviceTitleBySlug,
}: {
  quiz: QuizData;
  crisisEmail: string;
  serviceTitleBySlug: Record<string, string>;
}) {
  const total = quiz.questions.length;
  const [answers, setAnswers] = useState<boolean[]>(Array(total).fill(false));
  const [touched, setTouched] = useState(false);

  const toggle = (idx: number) => {
    setTouched(true);
    setAnswers((prev) => {
      const next = [...prev];
      next[idx] = !next[idx];
      return next;
    });
  };

  const score = answers.filter(Boolean).length;

  const { band, weakest, routeSlug } = useMemo(() => {
    const b = quiz.bands.find((x) => score >= x.min && score <= x.max) ?? quiz.bands[0];
    const noByService: Record<string, number> = {};
    quiz.questions.forEach((q, idx) => {
      if (!answers[idx]) noByService[q.serviceTag] = (noByService[q.serviceTag] ?? 0) + 1;
    });
    let weak: string | null = null;
    let max = 0;
    for (const [slug, n] of Object.entries(noByService)) {
      if (n > max) { max = n; weak = slug; }
    }
    const route = b.routesTo === 'weakest' ? weak ?? 'crisis-and-issues-management' : b.routesTo;
    return { band: b, weakest: weak, routeSlug: route };
  }, [score, answers, quiz]);

  const routeTitle = serviceTitleBySlug[routeSlug] ?? 'Crisis & Issues Management';
  const weakestTitle = weakest ? serviceTitleBySlug[weakest] : null;

  return (
    <div className={styles.quiz}>
      {/* Questions — all six, as checkboxes */}
      <fieldset className={styles.questions}>
        <legend className={styles.legend}>
          Tick every statement that is true for your organization today.
        </legend>
        {quiz.questions.map((q, idx) => (
          <label key={q.id} className={`${styles.row} ${answers[idx] ? styles.rowOn : ''}`}>
            <input
              type="checkbox"
              className={styles.checkbox}
              checked={answers[idx]}
              onChange={() => toggle(idx)}
            />
            <span className={styles.qText}>
              <span className={styles.qPrompt}>{q.prompt}</span>
              <span className={styles.qTag}>{q.serviceLabel}</span>
            </span>
          </label>
        ))}
      </fieldset>

      {/* Live result */}
      <aside className={styles.result} aria-live="polite">
        <div className={styles.scoreCard}>
          <p className={styles.scoreLabel}>Your readiness</p>
          <p className={styles.scoreValue}>
            <span className={styles.scoreNum}>{score}</span>
            <span className={styles.scoreOf}> / {total}</span>
          </p>
          <div className={styles.meter} aria-hidden="true">
            <div className={styles.meterFill} style={{ width: `${(score / total) * 100}%` }} />
          </div>

          <h3 className={`h3 ${styles.bandTitle}`}>
            <Statement>{`${band.label}.`}</Statement>
          </h3>
          <p className={styles.bandCopy}>{band.copy}</p>

          {band.routesTo === 'weakest' && weakestTitle && touched && (
            <p className={styles.weak}>
              Your biggest exposure is <strong>{weakestTitle}</strong>.
            </p>
          )}

          <div className={styles.actions}>
            {band.showHotline ? (
              <CTA href={`mailto:${crisisEmail}`} variant="gold" external>
                Reach the crisis line
              </CTA>
            ) : (
              <CTA href="/contact" variant="gold">
                Book a readiness consult
              </CTA>
            )}
            <Link href={`/services#${routeSlug}`} className={styles.routeLink}>
              Explore {routeTitle} →
            </Link>
          </div>

          <Link href="/insights/crisis-readiness-briefing-2026" className={styles.briefingLink}>
            Or read the Oyster Group Expectations Report <span aria-hidden="true">→</span>
          </Link>

          <EmailResult />
          <p className={styles.privacy}>
            Your answers stay on your device. We only see an email if you choose to share one.
          </p>
        </div>
      </aside>
    </div>
  );
}

function EmailResult() {
  const [open, setOpen] = useState(false);
  const [state, action, pending] = useActionState<FormResult | null, FormData>(
    submitQuizResult,
    null,
  );

  if (state?.ok) return <p className={styles.emailDone}>{state.message}</p>;
  if (!open) {
    return (
      <button type="button" className={styles.textBtn} onClick={() => setOpen(true)}>
        Email me my result
      </button>
    );
  }
  return (
    <form action={action} className={styles.emailForm} noValidate>
      <div className={styles.hp} aria-hidden="true">
        <input name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <input
        type="email"
        name="email"
        placeholder="you@organisation.ca"
        className={styles.emailInput}
        aria-label="Your email"
      />
      <label className={styles.emailConsent}>
        <input type="checkbox" name="consent" /> Consent to be emailed.
      </label>
      {state?.errors && <span className={styles.emailErr}>Please check the form.</span>}
      <button type="submit" className={styles.emailSubmit} disabled={pending}>
        {pending ? 'Sending…' : 'Send'}
      </button>
    </form>
  );
}
