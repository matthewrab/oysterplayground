import type { Insight } from '../types';

/* "In the News" feed — three content types in one stream (§7.6).
   Placeholder items (§12); external URLs point to outlet home pages. */

export const insights: Insight[] = [
  {
    /* The flagship — Oyster's one named, recurring editorial property. Featured
       as the masthead on /insights and promoted from the crisis quiz result.
       This is the "annual briefing" that does more than a feed of hits. */
    _id: 'insight.crisis-readiness-briefing-2026',
    title: 'Oyster Group Expectations Report',
    slug: 'crisis-readiness-briefing-2026',
    type: 'article',
    date: '2026-06-25',
    author: ['mike-van-soelen', 'amanda-galbraith'],
    excerpt:
      'Our annual read on how Canadian organizations are preparing — and failing to prepare — for their highest-stakes moments. What separates the ready from the exposed, drawn from a year on the front lines.',
    body: [
      'Every year we sit with boards, general counsel, and executives in the hours that decide a reputation. The pattern is consistent: the organizations that come through a crisis intact are rarely the ones with the thickest binder. They are the ones who rehearsed, who knew who would be in the room, and who had already decided what they stood for before the pressure arrived.',
      'This year’s briefing distils what we saw across regulatory investigations, data breaches, contested transactions, and leadership transitions into a single question every leader should be able to answer: if the worst happened this afternoon, who decides, who speaks, and what do we actually know?',
      'Three shifts defined the year. Speed compressed further — the first hour is now the first fifteen minutes. Scrutiny moved inside the organization, as employees became the most influential audience in a crisis. And silence grew more expensive, as the space a leader leaves empty is filled by someone else’s account.',
      'The good news is that readiness is buildable, and cheaper than the alternative by an order of magnitude. The briefing closes with the short list of things worth doing before you need them — the same list we work through with clients who would rather never make the news.',
    ],
    sectorTags: ['Crisis', 'Preparedness'],
    featured: true,
  },
  {
    _id: 'insight.power-and-politics-crisis-readiness',
    title: 'Mike Van Soelen on crisis readiness — CBC Power & Politics',
    slug: 'power-and-politics-crisis-readiness',
    type: 'video',
    date: '2026-06-18',
    author: ['mike-van-soelen'],
    outlet: 'CBC Power & Politics',
    externalUrl: 'https://www.cbc.ca/player/',    excerpt:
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
    externalUrl: 'https://www.iheartradio.ca/newstalk-1010',    excerpt:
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
    externalUrl: 'https://globalnews.ca/toronto/radio/',    excerpt:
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
