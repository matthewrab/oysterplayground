'use server';

/* Server Actions for forms (§7A.4). These validate, honeypot-check, and
   return a typed result. The actual send is a PLACEHOLDER — wire to email/CRM
   later (info@ / join@ / urgent@ routing is known, §12). */

export interface FormResult {
  ok: boolean;
  message: string;
  errors?: Record<string, string>;
}

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

async function pretendSend(_payload: Record<string, unknown>) {
  // Placeholder: in production this routes to email/CRM.
  await new Promise((r) => setTimeout(r, 400));
}

export async function submitContact(_prev: FormResult | null, formData: FormData): Promise<FormResult> {
  if (formData.get('company')) return { ok: true, message: 'Thank you.' }; // honeypot
  const name = String(formData.get('name') ?? '').trim();
  const email = String(formData.get('email') ?? '').trim();
  const message = String(formData.get('message') ?? '').trim();
  const consent = formData.get('consent') === 'on';

  const errors: Record<string, string> = {};
  if (!name) errors.name = 'Please enter your name.';
  if (!isEmail(email)) errors.email = 'Please enter a valid email.';
  if (message.length < 10) errors.message = 'A little more detail helps us route your note.';
  if (!consent) errors.consent = 'Please confirm you consent to be contacted.';
  if (Object.keys(errors).length) return { ok: false, message: 'Please check the highlighted fields.', errors };

  await pretendSend({ to: 'info@oystergroup.ca', name, email, message });
  return { ok: true, message: 'Thank you. We’ll be in touch shortly.' };
}

export async function submitNewsletter(_prev: FormResult | null, formData: FormData): Promise<FormResult> {
  if (formData.get('company')) return { ok: true, message: 'Subscribed.' };
  const email = String(formData.get('email') ?? '').trim();
  const consent = formData.get('consent') === 'on';
  const errors: Record<string, string> = {};
  if (!isEmail(email)) errors.email = 'Please enter a valid email.';
  if (!consent) errors.consent = 'Please confirm consent.';
  if (Object.keys(errors).length) return { ok: false, message: 'Please check the form.', errors };

  await pretendSend({ list: 'newsletter', email });
  return { ok: true, message: 'You’re on the list.' };
}

export async function submitCareers(_prev: FormResult | null, formData: FormData): Promise<FormResult> {
  if (formData.get('company')) return { ok: true, message: 'Received.' };
  const name = String(formData.get('name') ?? '').trim();
  const email = String(formData.get('email') ?? '').trim();
  const role = String(formData.get('role') ?? '').trim();
  const consent = formData.get('consent') === 'on';
  const errors: Record<string, string> = {};
  if (!name) errors.name = 'Please enter your name.';
  if (!isEmail(email)) errors.email = 'Please enter a valid email.';
  if (!consent) errors.consent = 'Please confirm consent.';
  if (Object.keys(errors).length) return { ok: false, message: 'Please check the form.', errors };

  await pretendSend({ to: 'join@oystergroup.ca', name, email, role });
  return { ok: true, message: 'Thank you for your interest. We review every application.' };
}

export async function submitQuizResult(_prev: FormResult | null, formData: FormData): Promise<FormResult> {
  if (formData.get('company')) return { ok: true, message: 'Sent.' };
  const email = String(formData.get('email') ?? '').trim();
  const consent = formData.get('consent') === 'on';
  const errors: Record<string, string> = {};
  if (!isEmail(email)) errors.email = 'Please enter a valid email.';
  if (!consent) errors.consent = 'Please confirm consent.';
  if (Object.keys(errors).length) return { ok: false, message: 'Please check the form.', errors };

  await pretendSend({ to: 'info@oystergroup.ca', email, kind: 'quiz-result' });
  return { ok: true, message: 'Sent — check your inbox.' };
}
