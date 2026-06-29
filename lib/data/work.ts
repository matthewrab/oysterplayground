import type { Work } from '../types';

/* Placeholder case studies (§7.4, §12). Oyster's work is discreet, so
   these are anonymised by sector. Swap for real CMS entries later. */

export const work: Work[] = [
  {
    _id: 'work.energy-sector-regulatory-crisis',
    title: 'Steadying a national operator through a regulatory crisis',
    slug: 'energy-sector-regulatory-crisis',
    sector: 'Energy & Utilities',
    service: ['crisis-and-issues-management', 'government-advocacy'],
    challenge:
      'A major operator faced a fast-moving regulatory investigation with national media attention and mounting political pressure.',
    approach:
      'We stood up a crisis command structure within hours, aligned legal and communications strategy, and managed a disciplined flow of information to regulators, media, and stakeholders.',
    outcome:
      'The organization protected its licence to operate, stabilized coverage within days, and emerged with its key relationships intact.',
    metrics: [
      { label: 'Response stood up', value: '< 4 hrs' },
      { label: 'Coverage stabilized', value: '6 days' },
      { label: 'Licence', value: 'Retained' },
    ],
    relatedPeople: ['mike-van-soelen', 'steve-staley'],
    featured: true,
    anonymised: true,
  },
  {
    _id: 'work.financial-services-merger',
    title: 'Communicating a landmark financial-services merger',
    slug: 'financial-services-merger',
    sector: 'Financial Services',
    service: ['corporate-communications'],
    challenge:
      'Two institutions needed to announce a complex merger to employees, regulators, investors, and the public — all on the same morning.',
    approach:
      'We built the narrative, sequenced every audience, prepared spokespeople, and ran a tightly choreographed announcement-day plan.',
    outcome:
      'A clean announcement with supportive coverage, calm internal reception, and no leaks ahead of the disclosure.',
    metrics: [
      { label: 'Audiences sequenced', value: '7' },
      { label: 'Pre-announcement leaks', value: '0' },
      { label: 'Sentiment', value: 'Net positive' },
    ],
    relatedPeople: ['amanda-galbraith', 'matt-barnes'],
    featured: true,
    anonymised: true,
  },
  {
    _id: 'work.consumer-brand-recall',
    title: 'Managing a consumer brand through a product recall',
    slug: 'consumer-brand-recall',
    sector: 'Consumer Packaged Goods',
    service: ['crisis-and-issues-management', 'reputation-management'],
    challenge:
      'A trusted consumer brand faced a safety recall with the potential to erode decades of goodwill overnight.',
    approach:
      'We led transparent, customer-first communications, coordinated with regulators, and equipped frontline teams to respond consistently.',
    outcome:
      'The recall was handled as a demonstration of responsibility; brand trust scores recovered within the quarter.',
    metrics: [
      { label: 'Customer trust', value: 'Recovered' },
      { label: 'Regulator posture', value: 'Cooperative' },
    ],
    relatedPeople: ['amanda-galbraith'],
    featured: true,
    anonymised: true,
  },
  {
    _id: 'work.infrastructure-advocacy-campaign',
    title: 'Winning approval for a contested infrastructure project',
    slug: 'infrastructure-advocacy-campaign',
    sector: 'Real Estate Development',
    service: ['government-advocacy'],
    challenge:
      'A major project stalled amid local opposition and political hesitation.',
    approach:
      'We gathered intelligence, engaged decision-makers directly, and built visible public and stakeholder support for the project’s benefits.',
    outcome:
      'Approvals advanced with demonstrable community backing and a durable coalition of supporters.',
    metrics: [
      { label: 'Stakeholders engaged', value: '40+' },
      { label: 'Approval', value: 'Advanced' },
    ],
    relatedPeople: ['james-sanders', 'karen-restoule'],
    featured: false,
    anonymised: true,
  },
  {
    _id: 'work.professional-sports-reputation',
    title: 'Rebuilding trust for a professional sports organization',
    slug: 'professional-sports-reputation',
    sector: 'Professional Sports',
    service: ['reputation-management'],
    challenge:
      'A high-profile organization needed to rebuild public trust after a reputational setback.',
    approach:
      'We combined social listening and media monitoring with a measured profile-rebuilding strategy for leadership.',
    outcome:
      'Sentiment recovered steadily, with leadership re-established as credible voices.',
    metrics: [
      { label: 'Sentiment trend', value: 'Up' },
      { label: 'Earned features', value: '12' },
    ],
    relatedPeople: ['amanda-galbraith', 'michael-cooke'],
    featured: false,
    anonymised: true,
  },
];
