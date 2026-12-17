/** Slogans under the home title; one is picked at random on each visit. */
export const heroSlogans: string[] = [
  'Experience brings conviction. Technology brings discipline.',
  'Conviction built on experience. Discipline built on technology.',
  'Experience for conviction. Technology for discipline.',
];

export interface NavItem {
  label: string;
  href: string;
}

export const site = {
  name: 'R Trading',
  title: 'R Trading | Proprietary Trading Firm',
  description:
    'R Trading is a proprietary trading firm. We trade global futures and currency markets, combining market experience with technology we build ourselves.',
  keywords: [
    'proprietary trading firm', 'trading technology', 'futures',
    'equity index futures', 'precious metals', 'currencies', 'risk management', 'research',
  ],
  ogImage: '/og-image.png',
  ogImageAlt: 'R Trading: Precision in every position. Proprietary trading firm in global futures and currency markets.',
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
export const markets: string[] = ['NQ', 'GC', 'SI', 'EUR/USD', 'GBP/USD', 'USD/JPY'];

export const sections: Section[] = [
  {
    id: 'about',
    layout: 'pillars',
    eyebrow: 'About us',
    heading: 'Judgement, engineered.',
    intro:
      'R Trading is a proprietary trading firm. We trade global futures and currency markets, where experience in reading the market meets technology we design and build ourselves. Each informs the other, and both answer to the same discipline.',
    points: [
      { title: 'Markets', text: 'Equity index futures, precious metals and major currency pairs. We focus on deep, regulated, electronic markets where liquidity is reliable and prices are transparent.' },
      { title: 'Research', text: 'Every idea starts as a question about how markets behave. It is studied, measured and challenged before it ever reaches a live market, and reviewed again once it does.' },
      { title: 'Technology', text: 'Our own platform connects every stage of the work, from market data and research to execution and risk. It gives our traders the same tools, the same information and the same standards.' },
    ],
  },
  {
    id: 'technology',
    layout: 'pipeline',
    eyebrow: 'Technology',
    heading: 'From idea to fill.',
    intro:
      'We build the tools we trade with. Research, execution and risk run on a single platform that we design, develop and maintain ourselves, so we understand every step between an idea and a filled order and can improve any of them.',
    numbered: true,
    points: [
      { tag: 'Data', title: 'Research', text: 'Ideas are tested against years of market history and a wide range of conditions before they are trusted with capital.' },
      { tag: 'Routing', title: 'Execution', text: 'Orders are routed and managed by our own systems, consistently and without hesitation, at any hour the markets are open.' },
      { tag: 'Exposure', title: 'Risk', text: 'Exposure is measured and controlled at every moment, at the level of each position and across the firm as a whole.' },
      { tag: 'Feedback', title: 'Review', text: 'Every result is recorded and examined. What we learn feeds back into our research, our tools and our decisions.' },
    ],
  },
  {
    id: 'principles',
    layout: 'rules',
    eyebrow: 'Principles',
    heading: 'Rules before results.',
    intro: 'Markets change. The way we work does not. Three principles guide every decision we make, whoever or whatever makes it.',
    points: [
      { title: 'Discipline', text: 'Risk is defined before every decision, never after. Protecting capital comes before any opportunity, however strong it looks.' },
      { title: 'Rigour', text: 'One standard for every trade and every strategy. Decisions rest on evidence and process, and every outcome is reviewed, good or bad.' },
      { title: 'Discretion', text: 'We work quietly and let our results speak inside the firm. What we build and how we trade stays with us.' },
    ],
  },
];
