/**
 * RIHTIM: Istanbul Kiosk Simulator facts.
 *
 * Sources (do not add anything that is not in one of these):
 * - Steam store page / appdetails API for app 5391040 (English), public since 2026-12-17
 * - The demo's store page, app 5610340 (released 2026-12-17)
 * - The press kit folder on Google Drive (00-Readme.txt) for what the demo covers
 * - The game itself for the languages (Turkish, English, Japanese, Traditional Chinese; same list as Steam)
 *
 * The copy is Steam's, word for word: short description and the six "About This Game" blocks.
 * Steam marks the system requirements as estimates; `requirementsNote` says so on the page.
 * When the release date changes on Steam or the game launches, update `release`, `releaseLabel`,
 * the FAQ, the home page (src/views/Home.astro) and public/llms.txt.
 *
 * RIHTIM was "Project R" while it was unannounced (src/data/project-r.ts, still unlisted). Its
 * devlog posts under src/content/devlog/project-r/ still use that name and are not published.
 */
export const game = {
  slug: 'rihtim',
  name: 'RIHTIM: Istanbul Kiosk Simulator',
  /** For the footer and other tight places. */
  shortName: 'RIHTIM',
  steamUrl: 'https://store.steampowered.com/app/5391040/RIHTIM_Istanbul_Kiosk_Simulator/',
  steamAppId: 5391040,
  demoUrl: 'https://store.steampowered.com/app/5610340/RIHTIM_Istanbul_Kiosk_Simulator_Demo/',
  demoAppId: 5610340,
  pressKitPath: '/rihtim/presskit/',
  /** Public Google Drive folder "Press Kit - RIHTIM: Istanbul Kiosk Simulator" and its two fact sheets. */
  pressKitDrive: 'https://drive.google.com/drive/folders/1Jz8Z_10r-qbtgvViMtzpCR3ag1yfeaUL?usp=sharing',
  factSheetEn: 'https://drive.google.com/file/d/14PK6OSA6oHdFPT0pu9SPklCKjigz3IPF/view',
  factSheetTr: 'https://drive.google.com/file/d/1RZu3tq-1QcpE-HLwrA8jOMDzqLQpLHj1/view',
  developer: 'Trina Interactive',
  publisher: 'Trina Interactive',
  /** From Steam: "Coming soon", 21 Jan, 2027. */
  release: {
    comingSoon: true,
    isoDate: '2027-01-21',
  },
  operatingSystems: ['Windows', 'macOS', 'Linux'],
  /** Steam genres. */
  genres: ['Simulation', 'Casual'],
  /** User-defined tags on the Steam store page, in Steam's order. */
  steamTags: [
    'Shop Keeper',
    'Management',
    'Simulation',
    'Economy',
    'Time Management',
    'First-Person',
    'Cooking',
    'Casual',
    'Atmospheric',
    'Realistic',
    'Singleplayer',
    '3D',
    'Relaxing',
    'Life Sim',
    'Cats',
    'Cozy',
    'Historical',
    'Indie',
  ],
  languages: ['English', 'Turkish', 'Japanese', 'Traditional Chinese'],
  languageCodes: ['en', 'tr', 'ja', 'zh-Hant'],
} as const;

type Section = { heading: string; paragraphs: string[] };
type Requirement = { label: string; value: string };

type GameCopy = {
  /** Steam short description. */
  short: string;
  /** The first two sentences of the Steam short description. */
  tagline: string;
  metaDescription: string;
  releaseLabel: string;
  /** The "About This Game" blocks of the Steam page, same order and words. */
  sections: Section[];
  facts: {
    modes: string;
    controller: string;
    languages: string;
  };
  requirements: { os: string; rows: Requirement[] }[];
  requirementsNote: string;
  faq: { q: string; a: string }[];
};

export const gameCopy: GameCopy = {
  short:
    'Run a tiny kiosk on Istanbul’s Kadıköy waterfront in 2008. Stock the shelves and set your prices before the ferry docks. Sell papers, top up transit cards, press tost and count out change. Will you hire help or open a second window before the next rush?',
  tagline:
    'Run a tiny kiosk on Istanbul’s Kadıköy waterfront in 2008. Stock the shelves and set your prices before the ferry docks.',
  metaDescription:
    'RIHTIM: Istanbul Kiosk Simulator. Run a tiny kiosk on Istanbul’s Kadıköy waterfront in 2008. Free demo on Steam now, full game on January 21, 2027. Windows, macOS and Linux.',
  releaseLabel: 'January 21, 2027 (coming soon on Steam)',
  sections: [
    {
      heading: 'Kadıköy, 2008.',
      paragraphs: [
        'You’ve got one serving window and a view of the Bosphorus. The first ferry is on its way. Check the till, order what you’re short of and stock the shelves before it docks.',
        'Lift the shutters. One customer picks up a newspaper and comes to the window to pay. The next just wants to top up an Akbil, Istanbul’s transit pass. You’re still counting out change when another ferry pulls in.',
      ],
    },
    {
      heading: 'Grow the kiosk',
      paragraphs: [
        'Your rack holds six bags of crisps. Will they last through the evening rush? Check your stock and place orders on the kiosk computer. Put your takings towards a drinks fridge, open a second window or hire a helping hand. Get a permit to set out tables, umbrellas and heaters on the quay.',
      ],
    },
    {
      heading: 'Keep your rating up',
      paragraphs: [
        'You set the prices. Ask too much for ayran and a customer might skip the drink and just buy a tost. Keep them waiting and you might hear about it in a one-star review. Good food, fair prices and a clean counter bring more people to your window.',
      ],
    },
    {
      heading: 'Serve Turkish street food',
      paragraphs: [
        'Flip the sucuk, add the cheese and press the tost. Carve thin slices of döner into a bread roll and serve it with an ice-cold ayran. Keep a few ıslak hamburgers hot for the next ferry crowd.',
      ],
    },
    {
      heading: 'Life on the waterfront',
      paragraphs: [
        'The ferries follow the real 2008 timetable. Mornings, lunchtimes and evenings each have their own rush. Buses pull into the terminal, the street sweeper starts his round at seven and gulls wait for a dropped sandwich.',
      ],
    },
    {
      heading: 'The cats of Kadıköy',
      paragraphs: [
        'Toss a bit of sucuk onto the street and the quay’s cats come running. Sometimes a mother brings her kittens along. Pick one up and give it a belly rub.',
      ],
    },
  ],
  facts: {
    modes: 'Single-player',
    controller: 'Partial controller support',
    languages: 'English, Turkish, Japanese, Traditional Chinese',
  },
  requirements: [
    {
      os: 'Windows (minimum)',
      rows: [
        { label: 'OS', value: 'Windows 10 64-bit' },
        { label: 'Processor', value: 'Intel Core i5-8400 / AMD Ryzen 5 2600' },
        { label: 'Memory', value: '8 GB RAM' },
        { label: 'Graphics', value: 'NVIDIA GeForce GTX 1060 6 GB / AMD Radeon RX 580 8 GB' },
        { label: 'DirectX', value: 'Version 11' },
        { label: 'Storage', value: '4 GB available space' },
      ],
    },
    {
      os: 'macOS (minimum)',
      rows: [
        { label: 'OS', value: 'macOS 12 Monterey' },
        { label: 'Processor', value: 'Apple M1' },
        { label: 'Memory', value: '8 GB RAM' },
        { label: 'Graphics', value: 'Apple M1 GPU (Metal)' },
        { label: 'Storage', value: '4 GB available space' },
      ],
    },
    {
      os: 'Linux (minimum)',
      rows: [
        { label: 'OS', value: 'Ubuntu 22.04 LTS 64-bit' },
        { label: 'Processor', value: 'Intel Core i5-8400 / AMD Ryzen 5 2600' },
        { label: 'Memory', value: '8 GB RAM' },
        { label: 'Graphics', value: 'NVIDIA GeForce GTX 1060 6 GB / AMD Radeon RX 580 8 GB' },
        { label: 'Storage', value: '4 GB available space' },
      ],
    },
  ],
  requirementsNote:
    'Requirements are estimates while the game is in development and will be updated before release.',
  faq: [
    {
      q: 'What is RIHTIM: Istanbul Kiosk Simulator?',
      a: 'A kiosk simulator set on Istanbul’s Kadıköy waterfront in 2008. You stock the shelves, set your prices, sell papers, top up transit cards, press tost and count out change before the next ferry docks.',
    },
    {
      q: 'When does RIHTIM come out?',
      a: 'Steam lists the release as January 21, 2027.',
    },
    {
      q: 'Is there a demo?',
      a: 'Yes. A free demo is on Steam.',
    },
    {
      q: 'Which platforms is it on?',
      a: 'Windows, macOS and Linux, on Steam.',
    },
    {
      q: 'Can I play with a controller?',
      a: 'Steam lists partial controller support.',
    },
    {
      q: 'Which languages does it support?',
      a: 'English, Turkish, Japanese and Traditional Chinese.',
    },
    {
      q: 'What does “rıhtım” mean?',
      a: 'It is the Turkish word for quay. The kiosk stands on the quay in front of the Kadıköy ferry pier.',
    },
    {
      q: 'Who makes RIHTIM?',
      a: 'Trina Interactive, which is both the developer and the publisher.',
    },
  ],
};
