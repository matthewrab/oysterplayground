'use client';

import { useActionState } from 'react';
import { submitContact, type FormResult } from '@/lib/actions';
import styles from './forms.module.css';

export default function ContactForm() {
  const [state, action, pending] = useActionState<FormResult | null, FormData>(
    submitContact,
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
        <label className={styles.label} htmlFor="c-name">Name</label>
        <input
          id="c-name" name="name" type="text"
          className={`${styles.input} ${state?.errors?.name ? styles.invalid : ''}`}
          aria-invalid={Boolean(state?.errors?.name)}
        />
        {state?.errors?.name && <p className={styles.error}>{state.errors.name}</p>}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="c-org">Organisation <span className={styles.notice}>(optional)</span></label>
        <input id="c-org" name="organisation" type="text" className={styles.input} />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="c-email">Email</label>
        <input
          id="c-email" name="email" type="email"
          className={`${styles.input} ${state?.errors?.email ? styles.invalid : ''}`}
          aria-invalid={Boolean(state?.errors?.email)}
        />
        {state?.errors?.email && <p className={styles.error}>{state.errors.email}</p>}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="c-message">How can we help?</label>
        <textarea
          id="c-message" name="message"
          className={`${styles.textarea} ${state?.errors?.message ? styles.invalid : ''}`}
          aria-invalid={Boolean(state?.errors?.message)}
        />
        {state?.errors?.message && <p className={styles.error}>{state.errors.message}</p>}
      </div>

      <label className={styles.consent}>
        <input type="checkbox" name="consent" />
        <span>I consent to Oyster Group contacting me about my enquiry, per the privacy policy.</span>
      </label>
      {state?.errors?.consent && <p className={styles.error}>{state.errors.consent}</p>}

      {state && !state.ok && !state.errors && <p className={styles.error}>{state.message}</p>}

      <button type="submit" className={styles.submit} disabled={pending}>
        {pending ? 'Sending…' : 'Send message'}
      </button>
    </form>
  );
}
