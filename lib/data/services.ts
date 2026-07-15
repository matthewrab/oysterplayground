import type { Service } from '../types';

/* Service names + descriptions + sub-capabilities are real copy (§7.3).
   Media Training & Coaching is now a standalone fifth service (reversing the
   earlier fold-in decision), while Corporate Communications and Reputation
   Management still touch it as part of their broader remit. */

export const services: Service[] = [
  {
    _id: 'service.crisis-and-issues-management',
    title: 'Crisis and Issues Management',
    slug: 'crisis-and-issues-management',
    summary:
      'Whether a crisis is at your door or around the corner, we provide a clear strategy and discreet support.',
    body: [
      'When the stakes are highest, organizations need more than a plan — they need a steady hand and a clear strategy. Oyster has been on the front lines of many of Canada’s most high-stakes, high-profile issues.',
      'We help you prepare before a crisis hits, take command when it does, and protect what matters most: your reputation, your people, and your ability to operate.',
    ],
    icon: 'shield',
    subCapabilities: [
      'Reputational Issues',
      'Litigation Support',
      'Shareholder Activism',
      'Media & Stakeholder Relations',
    ],
    order: 1,
    relatedWork: ['energy-sector-regulatory-crisis', 'consumer-brand-recall'],
    relatedPeople: ['mike-van-soelen', 'amanda-galbraith', 'matt-barnes'],
    featuredOnHome: true,
  },
  {
    _id: 'service.corporate-communications',
    title: 'Corporate Communications',
    slug: 'corporate-communications',
    summary:
      'We help business leaders set, execute, and achieve communications goals during their biggest moments, when a smart strategy and a safe pair of hands are required.',
    body: [
      'Your biggest moments deserve your sharpest communications. From transactions to transitions, we help leaders shape the narrative and bring their stakeholders with them.',
      'Our work includes media training and spokesperson coaching — interview strategy, on-camera preparation, and the message discipline that holds up under pressure.',
    ],
    icon: 'broadcast',
    subCapabilities: [
      'Mergers & Acquisitions',
      'Major Announcements',
      'Collective Bargaining',
      'Business Disputes',
    ],
    order: 2,
    relatedWork: ['financial-services-merger'],
    relatedPeople: ['amanda-galbraith', 'matt-barnes', 'charlsie-agro'],
    featuredOnHome: true,
  },
  {
    _id: 'service.government-advocacy',
    title: 'Government Advocacy',
    slug: 'government-advocacy',
    summary:
      'Effective government advocacy is built on two-way conversations with decision-makers, careful engagement of stakeholders and, most critically, building and activating public support.',
    body: [
      'Decisions are won through relationships, intelligence, and public support — not press releases. We help clients engage decision-makers directly while building the broad-based support that makes the case impossible to ignore.',
      'From intelligence gathering to grassroots mobilization, we run advocacy campaigns that move outcomes.',
    ],
    icon: 'capitol',
    subCapabilities: [
      'Intelligence gathering',
      'Registered lobbying',
      'Persuasion campaigns',
      'Grassroots advocacy',
    ],
    order: 3,
    relatedWork: ['infrastructure-advocacy-campaign'],
    relatedPeople: ['james-sanders', 'karen-restoule', 'steve-staley'],
    featuredOnHome: true,
  },
  {
    _id: 'service.reputation-management',
    title: 'Reputation Management',
    slug: 'reputation-management',
    summary:
      'Oyster Group blends sophisticated technology with real-world counsel to help clients manage, repair and enhance their reputations.',
    body: [
      'Reputation is built over years and tested in moments. We combine always-on monitoring with seasoned judgement to help clients see issues early, respond well, and build lasting credibility.',
      'Our reputation work extends to executive profile building and media coaching — preparing leaders to represent themselves and their organizations with confidence.',
    ],
    icon: 'radar',
    subCapabilities: [
      'Media monitoring',
      'Social listening',
      'Profile building',
      'Reputation recovery',
    ],
    order: 4,
    relatedWork: ['professional-sports-reputation'],
    relatedPeople: ['amanda-galbraith', 'michael-cooke', 'charlsie-agro'],
    featuredOnHome: true,
  },
  {
    _id: 'service.media-training-and-coaching',
    title: 'Media Training & Coaching',
    slug: 'media-training-and-coaching',
    summary:
      'We prepare leaders to perform when the cameras roll — sharpening the message and steadying the messenger before it matters most.',
    body: [
      'The sharpest strategy fails if the spokesperson falters. We train executives and their teams to stay clear, credible, and in command — in interviews, at the podium, and under hostile questioning.',
      'From mock interviews to on-camera coaching, we build the message discipline and presence that hold up when the stakes are highest.',
    ],
    icon: 'mic',
    subCapabilities: [
      'Media & interview training',
      'On-camera coaching',
      'Spokesperson preparation',
      'Message discipline',
      'Hostile-question drills',
    ],
    order: 5,
    relatedPeople: ['amanda-galbraith', 'charlsie-agro'],
    featuredOnHome: true,
  },
];
