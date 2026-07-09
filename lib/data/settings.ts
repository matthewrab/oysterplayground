import type { SiteSettings, CrisisQuiz } from '../types';

/* siteSettings singleton (§7A.1). Crisis hotline, contact, social, nav.
   Editable without a deploy once wired to Sanity. */

export const siteSettings: SiteSettings = {
  primaryNav: [
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Insights', href: '/insights' },
    { label: 'Crisis', href: '/crisis' },
    { label: 'Contact', href: '/contact' },
    { label: 'Careers', href: '/careers' },
  ],
  footerNav: [
    {
      heading: 'Firm',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Team', href: '/about#team' },
        { label: 'Careers', href: '/careers' },
      ],
    },
    {
      heading: 'Work',
      links: [
        { label: 'Services', href: '/services' },
        { label: 'Crisis Management', href: '/crisis' },
        { label: 'Insights', href: '/insights' },
      ],
    },
    {
      heading: 'Connect',
      links: [
        { label: 'Contact', href: '/contact' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/company/oystergroup-ca' },
      ],
    },
    {
      heading: 'Legal',
      links: [
        { label: 'Privacy', href: '/privacy' },
        { label: 'Terms', href: '/terms' },
        { label: 'Accessibility', href: '/accessibility' },
      ],
    },
  ],
  crisis: {
    email: 'urgent@oystergroup.ca',
    phone: undefined, // placeholder until a tel: number is supplied (§12)
    hours: 'Monitored around the clock',
    note: 'Reaches Oyster’s three Partners directly. A partner will respond.',
  },
  general: {
    email: 'info@oystergroup.ca',
    address: '33 Bloor Street East, Toronto, ON M4W 3H1',
  },
  careersEmail: 'join@oystergroup.ca',
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/oystergroup-ca' },
  ],
  newsletter: {
    heading: 'Stay close to the issues',
    note: 'Occasional notes on the moments that matter. No noise.',
  },
};

/* crisisQuiz singleton — final content per §7A.12C. Yes = 1, No = 0,
   range 0–6. Each question tagged to a service so the result can name
   the weakest area. Editor-tunable without a deploy. */

export const crisisQuiz: CrisisQuiz = {
  /* Institutional scenarios only. The word sits in bold gold display type, which
     amplifies it — so these are kept sharp but not lurid (e.g. no "workplace
     fatality"): the register is grave, not fear-marketing. */
  cyclingWords: [
    'lawsuit',
    'data breach',
    'investigation',
    'leadership transition',
    'smear campaign',
    'class action',
  ],
  questions: [
    {
      id: 1,
      prompt:
        'Does your organization have a written crisis plan that’s been updated in the last 12 months?',
      serviceTag: 'crisis-and-issues-management',
      serviceLabel: 'Crisis & Issues Management',
    },
    {
      id: 2,
      prompt:
        'If a serious incident broke right now, do you know who would be in the room making decisions in the first hour?',
      serviceTag: 'crisis-and-issues-management',
      serviceLabel: 'Crisis & Issues Management',
    },
    {
      id: 3,
      prompt:
        'Is there a designated, media-trained spokesperson ready to respond on short notice?',
      serviceTag: 'corporate-communications',
      serviceLabel: 'Corporate Communications',
    },
    {
      id: 4,
      prompt:
        'Do you have holding statements or message frameworks drafted for your most likely scenarios?',
      serviceTag: 'corporate-communications',
      serviceLabel: 'Corporate Communications',
    },
    {
      id: 5,
      prompt:
        'Would you know within an hour if a damaging story or post about you started gaining traction?',
      serviceTag: 'reputation-management',
      serviceLabel: 'Reputation Management',
    },
    {
      id: 6,
      prompt:
        'Have you mapped the regulators, government contacts, and key stakeholders you’d need to reach in a crisis?',
      serviceTag: 'government-advocacy',
      serviceLabel: 'Government Advocacy',
    },
  ],
  bands: [
    {
      label: 'Well prepared',
      min: 5,
      max: 6,
      copy:
        'Strong foundations. The organizations that weather crises best keep their plans live — pressure-testing, refreshing, rehearsing. Oyster can stress-test what you’ve built and stand beside you when it counts.',
      routesTo: 'crisis-and-issues-management',
    },
    {
      label: 'Some gaps',
      min: 3,
      max: 4,
      copy:
        'You have pieces in place, but gaps remain — and in a crisis, the gaps are where the damage happens. The good news: these are fixable before you need them.',
      routesTo: 'weakest',
    },
    {
      label: 'High exposure',
      min: 0,
      max: 2,
      copy:
        'Right now, a serious issue could catch your organization flat-footed. This isn’t unusual — most organizations are underprepared until they aren’t. The fastest path to readiness is a conversation.',
      routesTo: 'crisis-and-issues-management',
      showHotline: true,
    },
  ],
};
