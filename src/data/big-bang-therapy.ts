/**
 * Big Bang Therapy facts.
 *
 * Sources (do not add anything that is not in one of these):
 * - Steam store page / appdetails API for app 5738660 (English), public since 2026-12-17
 * - The game itself (SectorTable: 7 galaxies, 56 sectors + 3 tutorials; SparkLoc: English, Turkish,
 *   Japanese, Traditional Chinese, string table Data/onespark_strings.csv)
 *
 * The Steam short description still says "ten galaxies"; the game has seven, so `short` says seven.
 * Steam lists only English (2026-12-17); the game ships four languages, so the site lists all four.
 * When the game launches, update `release` (status + wording) here.
 */
export const game = {
  slug: 'big-bang-therapy',
  name: 'Big Bang Therapy',
  steamUrl: 'https://store.steampowered.com/app/5738660/Big_Bang_Therapy/',
  steamAppId: 5738660,
  pressKitPath: '/big-bang-therapy/presskit/',
  /** Public Google Drive folder "Press Kit - Big Bang Therapy" and its two fact sheets. */
  pressKitDrive: 'https://drive.google.com/drive/folders/1M5oojTbRgItMYfoie4O5ZKtaD_skVmV-?usp=sharing',
  factSheetEn: 'https://drive.google.com/file/d/1VsE_mcI-GGUXCcV0l6hpK7B9HiqyQngk/view',
  factSheetTr: 'https://drive.google.com/file/d/10Y8Z-X3mGraTrOgMY8oIBQXen2SZPr64/view',
  developer: 'Trina Interactive',
  publisher: 'Trina Interactive',
  /** From Steam: "Coming soon", Q1 2027. */
  release: {
    comingSoon: true,
  },
  operatingSystems: ['Windows', 'macOS', 'Linux'],
  /** Genre in the words of the Steam short description. */
  genres: ['Chain-reaction incremental', 'Casual'],
  /** Steam genres. */
  steamGenres: ['Casual', 'Indie', 'Simulation'],
  /** User-defined tags on the Steam store page, in Steam's order. */
  steamTags: [
    'Casual',
    'Incremental',
    '2D',
    'Relaxing',
    'Singleplayer',
    'Destruction',
    'Space',
    'Arcade',
    'Simulation',
    'Indie',
    'Mining',
    'Sci-fi',
  ],
  languages: ['English', 'Turkish', 'Japanese', 'Traditional Chinese'],
  languageCodes: ['en', 'tr', 'ja', 'zh-Hant'],
} as const;

type Section = { heading: string; paragraphs: string[] };
type Requirement = { label: string; value: string };

type GameCopy = {
  /** Steam short description (galaxy count corrected, see above). */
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
  faq: { q: string; a: string }[];
};

export const gameCopy: GameCopy = {
  short:
    'One spark. A whole galaxy goes up. Big Bang Therapy is a chill chain-reaction incremental. Drop a single spark, watch neon stars set each other off, collect the ore, grow your lab and blow up seven galaxies, one Big Bang at a time.',
  tagline: 'One spark. A whole galaxy goes up. Big Bang Therapy is a chill chain-reaction incremental.',
  metaDescription:
    'Big Bang Therapy is a chill chain-reaction incremental. Drop one spark, watch neon stars set each other off and spend the ore in the LAB. Coming to Steam for Windows, macOS and Linux.',
  releaseLabel: 'Q1 2027 (coming soon on Steam)',
  sections: [
    {
      heading: 'One spark, one chain reaction',
      paragraphs: [
        'Aim, click and let the universe do the rest. Every body you hit bursts and lights up its neighbours until the last star goes quiet.',
      ],
    },
    {
      heading: 'Seven galaxies, seven bosses',
      paragraphs: [
        'Blow up 59 sectors across 7 galaxies. Each galaxy ends with a boss that fights back with its own mechanics, from a beating heart to a black hole that pulls everything in.',
      ],
    },
    {
      heading: 'Hold to grow the blast',
      paragraphs: ['Hold the click and your spark ring keeps growing. Let go when it covers the crowd you want.'],
    },
    {
      heading: 'Call down a rocket rain',
      paragraphs: [
        'Aim once and a volley of rockets lands around your cursor, each one setting off its own chain.',
      ],
    },
    {
      heading: 'Blow up one kind at once',
      paragraphs: ['Pick a body and the nearest bodies of the same kind go off with it, wherever they sit.'],
    },
    {
      heading: 'Spend your ore in the LAB',
      paragraphs: [
        'Every run fills your pockets. Spend the ore on a branching upgrade tree and watch the next chain go further.',
      ],
    },
    {
      heading: 'Couch friendly',
      paragraphs: ['Full controller support. Plays great on Steam Deck.'],
    },
  ],
  facts: {
    modes: 'Single-player',
    controller: 'Full controller support',
    languages: 'English, Turkish, Japanese, Traditional Chinese',
  },
  requirements: [
    {
      os: 'Windows (minimum)',
      rows: [
        { label: 'OS', value: 'Windows 10 64-bit' },
        { label: 'Processor', value: '2.0 GHz Dual Core' },
        { label: 'Memory', value: '4 GB RAM' },
        { label: 'Graphics', value: 'DirectX 11 compatible GPU with 1 GB VRAM' },
        { label: 'DirectX', value: 'Version 11' },
        { label: 'Storage', value: '1 GB available space' },
      ],
    },
    {
      os: 'macOS (minimum)',
      rows: [
        { label: 'OS', value: 'macOS 11 Big Sur or newer' },
        { label: 'Processor', value: '2.0 GHz Dual Core (or Apple Silicon)' },
        { label: 'Memory', value: '4 GB RAM' },
        { label: 'Graphics', value: 'Metal compatible GPU' },
        { label: 'Storage', value: '1 GB available space' },
      ],
    },
    {
      os: 'Linux (minimum)',
      rows: [
        { label: 'OS', value: 'Ubuntu 20.04 64-bit or SteamOS' },
        { label: 'Processor', value: '2.0 GHz Dual Core' },
        { label: 'Memory', value: '4 GB RAM' },
        { label: 'Graphics', value: 'Vulkan compatible GPU with 1 GB VRAM' },
        { label: 'Storage', value: '1 GB available space' },
      ],
    },
  ],
  faq: [
    {
      q: 'What is Big Bang Therapy?',
      a: 'A chill chain-reaction incremental. You drop a single spark, watch neon stars set each other off, collect the ore and spend it in the LAB so the next chain goes further.',
    },
    {
      q: 'When does Big Bang Therapy come out?',
      a: 'Steam lists the release as Q1 2027.',
    },
    {
      q: 'Which platforms is it on?',
      a: 'Windows, macOS and Linux, on Steam.',
    },
    {
      q: 'Can I play with a controller?',
      a: 'Yes. Steam lists full controller support.',
    },
    {
      q: 'Which languages does it support?',
      a: 'English, Turkish, Japanese and Traditional Chinese.',
    },
    {
      q: 'Who makes Big Bang Therapy?',
      a: 'Trina Interactive, which is both the developer and the publisher.',
    },
  ],
};
