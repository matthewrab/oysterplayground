import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import CrisisQuiz from '@/components/crisis/CrisisQuiz';
import { getCrisisQuiz, getSiteSettings, getServices } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Crisis Readiness Quiz',
  description:
    'A two-minute, self-scoring readiness check. Six yes/no questions reveal where your organization is exposed — and what to do about it.',
};

export default function ReadinessQuizPage() {
  const quiz = getCrisisQuiz();
  const s = getSiteSettings();
  const serviceTitleBySlug = Object.fromEntries(
    getServices().map((sv) => [sv.slug, sv.title]),
  );

  return (
    <>
      <PageHeader
        eyebrow="Crisis Management"
        title="The readiness check."
        lead="Six quick questions for an honest read on how prepared your organization really is. Two minutes, no account, answers stay on your device."
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Crisis', href: '/crisis' },
          { label: 'Readiness quiz' },
        ]}
      />
      <section className="section">
        <div className="container">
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
