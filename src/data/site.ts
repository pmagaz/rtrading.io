/** Slogans under the home title; one is picked at random on each visit. */
export const heroSlogans: string[] = [
  'Experience brings conviction. Technology brings discipline.',
  'Conviction built on experience. Discipline built in house.',
  'Experience for conviction. Technology for discipline.',
];

export interface NavItem {
  label: string;
  href: string;
}

export const site = {
  name: 'R Trading',
  title: 'R Trading | Proprietary Trading Firm: Discretionary & Systematic',
  description:
    "R Trading is a proprietary trading firm. Skilled traders in the world's most liquid markets, combining experienced judgement with technology built in house.",
  keywords: [
    'proprietary trading firm', 'discretionary trading', 'systematic trading', 'trading technology',
    'index futures', 'metals', 'currencies', 'ES', 'NQ', 'gold', 'silver', 'EUR/USD', 'GBP/USD', 'USD/JPY',
    'risk management', 'backtesting', 'order execution',
  ],
  ogImage: '/og-image.png',
  ogImageAlt: 'R Trading: Precision in every position. Proprietary trading firm in index futures, metals and currencies.',
  nav: [
    { label: 'About us', href: '#about' },
    { label: 'Technology', href: '#technology' },
    { label: 'Principles', href: '#principles' },
    { label: 'Contact', href: '#contact' },
  ] satisfies NavItem[],
};

export interface Point {
  title: string;
  text: string;
  /** Short mono label shown above the title. */
  tag?: string;
}

export interface Section {
  id: string;
  eyebrow: string;
  heading: string;
  intro: string;
  points: Point[];
  /** Number the points, for sections that read as a sequence. */
  numbered?: boolean;
  /** How the points are laid out. */
  layout: 'pillars' | 'pipeline' | 'rules';
}

/** Instruments shown in the scrolling strip under About us. */
export const markets: string[] = ['ES', 'NQ', 'GC', 'SI', 'EUR/USD', 'GBP/USD', 'USD/JPY'];

export const sections: Section[] = [
  {
    id: 'about',
    layout: 'pillars',
    eyebrow: 'About us',
    heading: 'Judgement, engineered.',
    intro:
      "R Trading is a proprietary trading firm. A selective team of highly skilled traders works in the world's most liquid markets, combining experienced judgement with technology built in house.",
    points: [
      {
        tag: 'Discretionary', title: 'Traders',
        text: 'Experienced traders reading market structure, context and flow. Conviction comes from preparation, not from noise.',
      },
      {
        tag: 'Systematic',
        title: 'Technology',
        text: 'Our own tools turn research into rules and rules into execution, so every idea is tested before it trades.',
      },
      {
        tag: 'Liquid only', title: 'Markets',
        text: 'Index futures, metals and currencies. Liquid, regulated, electronic markets only.',
      },
    ],
  },
  {
    id: 'technology',
    layout: 'pipeline',
    eyebrow: 'Technology',
    heading: 'From idea to fill.',
    intro:
      'Our proprietary platform, from market data to order execution. We build the tools we trade with, so we understand every step between an idea and a filled order.',
    numbered: true,
    points: [
      { tag: 'Backtest', title: 'Research', text: 'Ideas are tested on years of market data before they reach a live market.' },
      { tag: 'Order', title: 'Execution', text: 'Orders are placed and managed automatically, with stops and targets set from the first fill.' },
      { tag: 'Size', title: 'Risk', text: 'Every position is sized and monitored in real time.' },
      { tag: 'Journal', title: 'Review', text: 'Every trade is recorded and reviewed. What we learn goes back into the next one.' },
    ],
  },
  {
    id: 'principles',
    layout: 'rules',
    eyebrow: 'Principles',
    heading: 'Rules before results.',
    intro: 'Three rules every trade follows, whoever or whatever places it.',
    points: [
      { tag: 'Stop defined', title: 'Risk first', text: 'Losses are defined before entry. No position without a stop.' },
      {
        tag: 'Same standard', title: 'Process over prediction',
        text: 'Rules, records and reviews. The same standard for every trader and every strategy.',
      },
      { tag: 'Quiet', title: 'Discretion', text: 'We work quietly, and we keep it that way.' },
    ],
  },
];
