export interface NavLinkItem {
  readonly label: string;
  readonly href: string;
}

export interface ScheduleItem {
  readonly id: 'college' | 'graduating' | 'organizations';
  readonly title: string;
  readonly dates: string;
  readonly venue: string;
  readonly slotsRemaining: number;
  readonly attire: string;
  readonly description: string;
}

export interface StaffMember {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly image: string;
  readonly featured?: boolean;
}

export interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export interface ArchiveVolume {
  readonly year: number;
  readonly title: string;
  readonly subtitle: string;
  readonly pages: number;
  readonly graduates: string;
}

export const NAV_LINKS: readonly NavLinkItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Theme', href: '#theme' },
  { label: 'Schedules', href: '#schedules' },
  { label: 'The Staff', href: '#staff' },
  { label: 'FAQ', href: '#faq' },
];

export const SCHEDULE_ITEMS: readonly ScheduleItem[] = [
  {
    id: 'college',
    title: 'College Pictorial',
    dates: 'Dolor 12 – 18, 2026',
    venue: 'Lorem Ipsum Auditorium, Amet A',
    slotsRemaining: 42,
    attire: 'Consectetur Adipiscing Elit',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
  },
  {
    id: 'graduating',
    title: 'Graduating Class',
    dates: 'Dolor 19 – 28, 2026',
    venue: 'Magna Aliqua Hall, Amet B',
    slotsRemaining: 19,
    attire: 'Sed Do Eiusmod Tempor',
    description:
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.',
  },
  {
    id: 'organizations',
    title: 'Organizations',
    dates: 'Magna 02 – 07, 2026',
    venue: 'Tempor Incididunt Center',
    slotsRemaining: 11,
    attire: 'Quis Nostrud Exercitation',
    description:
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
  },
];

export const ADVISERS: readonly StaffMember[] = [
  {
    id: 'elena-santos',
    name: 'Lorem I. Dolor',
    role: 'Consectetur Elit',
    image: '/images/staff-elena.jpg',
  },
  {
    id: 'ernesto-castro',
    name: 'Amet S. Tempor',
    role: 'Eiusmod Incididunt',
    image: '/images/staff-ernesto.jpg',
  },
];

export const EDITOR_IN_CHIEF: StaffMember = {
  id: 'mary-angel-gomez',
  name: 'Magna Aliqua Veniam',
  role: 'Adipiscing Elit',
  image: '/images/staff-mary.jpg',
  featured: true,
};

export const EXECUTIVE_EDITORS: readonly StaffMember[] = [
  {
    id: 'jacob-reyes',
    name: 'Nostrud A. Laboris',
    role: 'Dolore Magna',
    image: '/images/staff-jacob.jpg',
  },
  {
    id: 'joshua-lim',
    name: 'Aliquip C. Commodo',
    role: 'Minim Veniam',
    image: '/images/staff-joshua.jpg',
  },
];

export const DEPARTMENT_HEADS: readonly StaffMember[] = [
  {
    id: 'sofia-perez',
    name: 'Voluptate Velit Esse',
    role: 'Cillum Dolore',
    image: '/images/staff-sofia.jpg',
  },
  {
    id: 'carlo-de-leon',
    name: 'Fugiat Nulla',
    role: 'Pariatur Excepteur',
    image: '/images/staff-carlo.jpg',
  },
  {
    id: 'cara-mendoza',
    name: 'Sint Occaecat',
    role: 'Cupidatat Proident',
    image: '/images/staff-cara.jpg',
  },
  {
    id: 'pauline-tan',
    name: 'Culpa Qui Officia',
    role: 'Deserunt Mollit',
    image: '/images/staff-pauline.jpg',
  },
  {
    id: 'darren-bautista',
    name: 'Anim Id Laborum',
    role: 'Tempor & Labore',
    image: '/images/staff-darren.jpg',
  },
];

export const CREATIVE_STAFF: readonly StaffMember[] = [
  {
    id: 'clarisse-lopez',
    name: 'Eiusmod A. Tempor',
    role: 'Incididunt Labore',
    image: '/images/staff-clarisse.jpg',
  },
  {
    id: 'miguel-villanueva',
    name: 'Quis R. Exercitation',
    role: 'Ullamco Laboris',
    image: '/images/staff-miguel.jpg',
  },
];

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'when-schedules',
    question: 'Lorem ipsum dolor sit amet consectetur adipiscing?',
    answer:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
  },
  {
    id: 'how-reserve',
    question: 'Sed do eiusmod tempor incididunt ut labore?',
    answer:
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.',
  },
  {
    id: 'casual-attire',
    question: 'Ut enim ad minim veniam quis nostrud?',
    answer:
      'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto.',
  },
  {
    id: 'get-copy',
    question: 'Quis autem vel eum iure reprehenderit qui in?',
    answer:
      'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt neque porro quisquam est.',
  },
];

export const ARCHIVE_VOLUMES: readonly ArchiveVolume[] = [
  {
    year: 2026,
    title: 'Lorem: Ipsum Dolor Amet',
    subtitle: 'Consectetur Adipiscing Elit Tempor',
    pages: 480,
    graduates: '4,620 Lorem Ipsum',
  },
  {
    year: 2025,
    title: 'Tempor: Incididunt Labore',
    subtitle: 'Eiusmod Tempor Magna Aliqua',
    pages: 452,
    graduates: '4,310 Lorem Ipsum',
  },
  {
    year: 2024,
    title: 'Veniam: Quis Nostrud',
    subtitle: 'Ullamco Laboris Aliquip Commodo',
    pages: 438,
    graduates: '4,185 Lorem Ipsum',
  },
];
