/**
 * The only projects Juan wants on the site.
 * Vulkra is his AI fitness planner and leads the list, with a case study at /projects/vulkra (its repo is private, so no Code link).
 * LynStore is the shipped freelance site. Hibiscus Club is his browser game, linked to the live game and its public repository.
 * Pinguix is his multiplayer DJ game at pinguix.club (its repo is private, so no Code link).
 * Devsu client work stays in the experience log, not here.
 */

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  name: string;
  summary: string;
  role: string;
  language: string;
  links: ProjectLink[];
  image?: string;
  imageAlt?: string;
  featured: boolean;
};

export type OpenSourceAction = {
  text: string;
  href: string;
};

export type OpenSourceItem = {
  name: string;
  kind: 'Contribution' | 'Volunteering';
  detail?: string;
  actions: OpenSourceAction[];
};

/** Merged pull requests only. cal.com has a fork and no authored upstream pull request. */
export const openSource: OpenSourceItem[] = [
  {
    name: 'Documenso',
    kind: 'Contribution',
    actions: [
      {
        text: 'Added sticky behavior to the pricing options container.',
        href: 'https://github.com/documenso/documenso/pull/1042',
      },
    ],
  },
  {
    name: 'Help a Family',
    kind: 'Volunteering',
    detail: 'Frontend developer, October 2021. Fixed accessibility issues and removed bug risks with React and Next.js.',
    actions: [
      {
        text: 'Added passHref on Link components and an href on each anchor so Next.js links keep a real href.',
        href: 'https://github.com/margaritahumanitarian/helpafamily/pull/308',
      },
      {
        text: 'Moved toggleTheme below the setThemeColor declaration to avoid a bug risk.',
        href: 'https://github.com/margaritahumanitarian/helpafamily/pull/315',
      },
      {
        text: 'Reapplied the link href fix after an earlier pull request failed the build.',
        href: 'https://github.com/margaritahumanitarian/helpafamily/pull/325',
      },
      {
        text: 'Renamed DoctorsAsVolunteers.js to DoctorsAsVolunteersCard.js and updated its import.',
        href: 'https://github.com/margaritahumanitarian/helpafamily/pull/326',
      },
    ],
  },
];

export const projects: Project[] = [
  {
    slug: 'vulkra',
    name: 'Vulkra',
    role: 'Personal project',
    language: 'TypeScript',
    featured: true,
    image: '/images/projects/vulkra.webp',
    imageAlt: 'The Vulkra home page, “Your scan. Your plan. In minutes.”, next to a sample day of meals and a workout',
    summary:
      'An AI fitness and nutrition planner. People share body-scan results, confirm every number, and get a verified plan for meals, training, cardio, and recovery. Claude reads and writes, code computes every target and checks every plan, and a second model reviews each one before anyone sees it.',
    links: [
      { label: 'Case study', href: '/projects/vulkra' },
      { label: 'Live', href: 'https://vulkra.app' },
    ],
  },
  {
    slug: 'hibiscus-club',
    name: 'Hibiscus Club',
    role: 'Personal project',
    language: 'JavaScript',
    featured: true,
    image: '/images/projects/hibiscus-club.webp',
    imageAlt: 'The Hibiscus Island map in Hibiscus Club, with the dress-up studio, salon, arcade, garden, and photo booth',
    summary:
      'A single-player browser game inspired by early-2000s fashion-doll CD-ROMs. Dress one character at two ages, earn stars in mini-games, rehearse a runway routine, explore Hibiscus Island, and save looks as postcards. Fully bilingual in English and Spanish, with no dependencies.',
    links: [
      { label: 'Play', href: 'https://hibiscus-club.jmendozaperez.workers.dev' },
      { label: 'Code', href: 'https://github.com/JuanSebastianM/hibiscus-club' },
    ],
  },
  {
    slug: 'pinguix',
    name: 'Pinguix',
    role: 'Personal project',
    language: 'TypeScript',
    featured: true,
    image: '/images/projects/pinguix.webp',
    imageAlt: 'A penguin DJ on the arena stage in Pinguix, with light beams, fire jets, and a crowd of dressed-up penguins',
    summary:
      'A multiplayer browser game where penguins play DJ sets, dress up, and dance together. Walk one shared 3D street, step into any of seven venues, and take the booth to mix for everyone inside. Built with Three.js, a Rust audio engine compiled to WebAssembly, and Cloudflare Durable Objects, in English and Colombian Spanish.',
    links: [{ label: 'Play', href: 'https://pinguix.club' }],
  },
];
