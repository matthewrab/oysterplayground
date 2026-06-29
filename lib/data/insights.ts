import type { Insight } from '../types';

/* "In the News" feed — three content types in one stream (§7.6).
   Placeholder items (§12); external URLs point to outlet home pages. */

export const insights: Insight[] = [
  {
    _id: 'insight.power-and-politics-crisis-readiness',
    title: 'Mike Van Soelen on crisis readiness — CBC Power & Politics',
    slug: 'power-and-politics-crisis-readiness',
    type: 'video',
    date: '2026-06-18',
    author: ['mike-van-soelen'],
    outlet: 'CBC Power & Politics',
    externalUrl: 'https://www.cbc.ca/player/',
    videoEmbed: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    excerpt:
      'Partner Mike Van Soelen joins the panel to discuss why most organizations discover their crisis gaps at the worst possible moment.',
    sectorTags: ['Crisis', 'Politics'],
    featured: true,
  },
  {
    _id: 'insight.newstalk-1010-reputation-segment',
    title: 'Amanda Galbraith on the politics of reputation — Newstalk 1010',
    slug: 'newstalk-1010-reputation-segment',
    type: 'video',
    date: '2026-06-10',
    author: ['amanda-galbraith'],
    outlet: 'Newstalk 1010',
    externalUrl: 'https://www.iheartradio.ca/newstalk-1010',
    videoEmbed: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    excerpt:
      'A conversation on how public figures and institutions protect — and rebuild — trust in a fragmented media environment.',
    sectorTags: ['Reputation', 'Media'],
    featured: true,
  },
  {
    _id: 'insight.the-hub-oped-advocacy',
    title: 'Why public support is the real currency of advocacy',
    slug: 'the-hub-oped-advocacy',
    type: 'inTheNews',
    date: '2026-05-29',
    author: ['james-sanders'],
    outlet: 'The Hub',
    externalUrl: 'https://thehub.ca/',
    excerpt:
      'Partner James Sanders argues that durable advocacy is built on activating the public, not just lobbying decision-makers.',
    sectorTags: ['Advocacy', 'Public Affairs'],
    featured: true,
  },
  {
    _id: 'insight.free-for-all-friday-media',
    title: 'Free For All Friday — the week in issues',
    slug: 'free-for-all-friday-media',
    type: 'video',
    date: '2026-05-23',
    author: ['amanda-galbraith', 'steve-staley'],
    outlet: 'Global News Radio 640',
    externalUrl: 'https://globalnews.ca/toronto/radio/',
    videoEmbed: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    excerpt:
      'Our team breaks down the stories that moved — and the ones that will.',
    sectorTags: ['Media', 'Politics'],
    featured: false,
  },
  {
    _id: 'insight.what-a-crisis-plan-actually-needs',
    title: 'What a crisis plan actually needs (and what most are missing)',
    slug: 'what-a-crisis-plan-actually-needs',
    type: 'article',
    date: '2026-05-15',
    author: ['matt-barnes'],
    excerpt:
      'A written plan is table stakes. The organizations that weather crises best treat readiness as a living practice.',
    body: [
      'Most crisis plans fail not because they are wrong, but because they are stale. They sit in a binder, untested, until the day they are needed — and by then the people, the structure, and the assumptions have all changed.',
      'The strongest organizations treat readiness as a living practice: clear decision rights, a media-trained spokesperson, holding statements drafted for likely scenarios, and a rehearsed first hour.',
      'If you cannot answer who would be in the room in the first hour, that is where to start.',
    ],
    sectorTags: ['Crisis', 'Preparedness'],
    featured: false,
  },
  {
    _id: 'insight.reputation-recovery-playbook',
    title: 'The reputation recovery playbook',
    slug: 'reputation-recovery-playbook',
    type: 'article',
    date: '2026-04-30',
    author: ['michael-cooke'],
    excerpt:
      'Recovering trust is slower than losing it — but it follows a pattern. Here is the sequence that works.',
    body: [
      'Reputation recovery is not a single statement; it is a sustained demonstration of changed behaviour, witnessed over time.',
      'It begins with honest acknowledgement, proceeds through visible action, and is sustained by consistency. Shortcuts read as spin — and spin compounds the original problem.',
    ],
    sectorTags: ['Reputation'],
    featured: false,
  },
];
