'use client';

import { useActionState } from 'react';
import { submitNewsletter, type FormResult } from '@/lib/actions';
import styles from './forms.module.css';

export default function NewsletterForm() {
  const [state, action, pending] = useActionState<FormResult | null, FormData>(
    submitNewsletter,
    null,
  );

  if (state?.ok) {
    return <p className={styles.success}>{state.message}</p>;
  }

  return (
    <form action={action} className={styles.form} noValidate style={{ marginTop: '1rem' }}>
      <div className={styles.hp} aria-hidden="true">
        <label>Company<input name="company" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="nl-email">Email</label>
        <input
          id="nl-email"
          name="email"
          type="email"
          className={`${styles.input} ${state?.errors?.email ? styles.invalid : ''}`}
          aria-invalid={Boolean(state?.errors?.email)}
        />
        {state?.errors?.email && <p className={styles.error}>{state.errors.email}</p>}
      </div>

      <label className={styles.consent}>
        <input type="checkbox" name="consent" />
        <span>I agree to receive occasional emails from Oyster Group. Unsubscribe anytime.</span>
      </label>
      {state?.errors?.consent && <p className={styles.error}>{state.errors.consent}</p>}

      <button type="submit" className={styles.submit} disabled={pending}>
        {pending ? 'Subscribing…' : 'Subscribe'}
      </button>
    </form>
  );
}
