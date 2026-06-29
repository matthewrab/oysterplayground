'use client';

import { useActionState } from 'react';
import { submitCareers, type FormResult } from '@/lib/actions';
import styles from './forms.module.css';

/* General application form (§7A.4, careers). Mirrors ContactForm: useActionState
   over submitCareers, inline field errors, honeypot, pending submit. */

export default function CareersForm() {
  const [state, action, pending] = useActionState<FormResult | null, FormData>(
    submitCareers,
    null,
  );

  if (state?.ok) {
    return (
      <div className={styles.success} role="status">
        {state.message}
      </div>
    );
  }

  return (
    <form action={action} className={styles.form} noValidate>
      <div className={styles.hp} aria-hidden="true">
        <label>Company<input name="company" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="cr-name">Name</label>
        <input
          id="cr-name" name="name" type="text"
          className={`${styles.input} ${state?.errors?.name ? styles.invalid : ''}`}
          aria-invalid={Boolean(state?.errors?.name)}
        />
        {state?.errors?.name && <p className={styles.error}>{state.errors.name}</p>}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="cr-email">Email</label>
        <input
          id="cr-email" name="email" type="email"
          className={`${styles.input} ${state?.errors?.email ? styles.invalid : ''}`}
          aria-invalid={Boolean(state?.errors?.email)}
        />
        {state?.errors?.email && <p className={styles.error}>{state.errors.email}</p>}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="cr-role">Role of interest <span className={styles.notice}>(optional)</span></label>
        <input id="cr-role" name="role" type="text" className={styles.input} />
      </div>

      <label className={styles.consent}>
        <input type="checkbox" name="consent" />
        <span>I consent to Oyster Group contacting me about my application, per the privacy policy.</span>
      </label>
      {state?.errors?.consent && <p className={styles.error}>{state.errors.consent}</p>}

      {state && !state.ok && !state.errors && <p className={styles.error}>{state.message}</p>}

      <button type="submit" className={styles.submit} disabled={pending}>
        {pending ? 'Sending…' : 'Send application'}
      </button>
    </form>
  );
}
