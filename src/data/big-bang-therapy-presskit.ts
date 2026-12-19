/**
 * Big Bang Therapy press kit imagery. Source: the press kit folder in the game repo,
 * Marketing/big_bang_therapy/presskit/Big-Bang-Therapy-Press-Kit (01-Artwork, 02-Screenshots, same file
 * names), uploaded to Google Drive (game.pressKitDrive in ./big-bang-therapy.ts) on 2026-12-19.
 * The folder also has the trailer, five gameplay loops and the fact sheet PDFs; the page links them.
 * When the folder changes, copy the new files to src/assets/big-bang-therapy/presskit/ and update the lists.
 * Alt texts describe only what is visible in each image.
 */
import peakChain from '../assets/big-bang-therapy/presskit/screenshots/01-Peak-Chain.png';
import calmFieldAim from '../assets/big-bang-therapy/presskit/screenshots/02-Calm-Field-Aim.png';
import firstSparks from '../assets/big-bang-therapy/presskit/screenshots/03-First-Sparks.png';
import fogGalaxy from '../assets/big-bang-therapy/presskit/screenshots/04-Fog-Galaxy.png';
import bossFirstHit from '../assets/big-bang-therapy/presskit/screenshots/05-Boss-First-Hit.png';
import gravityWell from '../assets/big-bang-therapy/presskit/screenshots/06-Gravity-Well.png';
import chainCrossing from '../assets/big-bang-therapy/presskit/screenshots/07-Chain-Crossing.png';
import bossCalm from '../assets/big-bang-therapy/presskit/screenshots/08-Boss-Calm.png';
import lab from '../assets/big-bang-therapy/presskit/screenshots/09-LAB.png';
import starMap from '../assets/big-bang-therapy/presskit/screenshots/10-Star-Map.png';
import keyArt from '../assets/big-bang-therapy/presskit/art/BigBangTherapy-Key-Art.png';
import wide from '../assets/big-bang-therapy/presskit/art/BigBangTherapy-Wide-No-Logo.png';
import header from '../assets/big-bang-therapy/presskit/art/BigBangTherapy-Header.png';
import poster from '../assets/big-bang-therapy/presskit/art/BigBangTherapy-Vertical-Poster.png';
import logo from '../assets/big-bang-therapy/presskit/art/BigBangTherapy-Logo-Transparent.png';
import icon from '../assets/big-bang-therapy/presskit/art/BigBangTherapy-Icon.png';

// `?url` imports emit the untouched original file, used for full-size press downloads.
import peakChainFile from '../assets/big-bang-therapy/presskit/screenshots/01-Peak-Chain.png?url';
import calmFieldAimFile from '../assets/big-bang-therapy/presskit/screenshots/02-Calm-Field-Aim.png?url';
import firstSparksFile from '../assets/big-bang-therapy/presskit/screenshots/03-First-Sparks.png?url';
import fogGalaxyFile from '../assets/big-bang-therapy/presskit/screenshots/04-Fog-Galaxy.png?url';
import bossFirstHitFile from '../assets/big-bang-therapy/presskit/screenshots/05-Boss-First-Hit.png?url';
import gravityWellFile from '../assets/big-bang-therapy/presskit/screenshots/06-Gravity-Well.png?url';
import chainCrossingFile from '../assets/big-bang-therapy/presskit/screenshots/07-Chain-Crossing.png?url';
import bossCalmFile from '../assets/big-bang-therapy/presskit/screenshots/08-Boss-Calm.png?url';
import labFile from '../assets/big-bang-therapy/presskit/screenshots/09-LAB.png?url';
import starMapFile from '../assets/big-bang-therapy/presskit/screenshots/10-Star-Map.png?url';
import keyArtFile from '../assets/big-bang-therapy/presskit/art/BigBangTherapy-Key-Art.png?url';
import wideFile from '../assets/big-bang-therapy/presskit/art/BigBangTherapy-Wide-No-Logo.png?url';
import headerFile from '../assets/big-bang-therapy/presskit/art/BigBangTherapy-Header.png?url';
import posterFile from '../assets/big-bang-therapy/presskit/art/BigBangTherapy-Vertical-Poster.png?url';
import logoFile from '../assets/big-bang-therapy/presskit/art/BigBangTherapy-Logo-Transparent.png?url';
import iconFile from '../assets/big-bang-therapy/presskit/art/BigBangTherapy-Icon.png?url';

type Shot = { src: ImageMetadata; file: string; alt: string; name: string; };

export const screenshots: Shot[] = [
  { src: peakChain, file: peakChainFile, name: '01-Peak-Chain', alt: 'Big Bang Therapy: a chain reaction at its peak, neon bodies bursting across the field with ore numbers flying.' },
  { src: calmFieldAim, file: calmFieldAimFile, name: '02-Calm-Field-Aim', alt: 'Big Bang Therapy: a calm field of gem-like bodies in a ring, with the aim circle placed before the spark drops.' },
  { src: firstSparks, file: firstSparksFile, name: '03-First-Sparks', alt: 'Big Bang Therapy: the first bodies catching fire after the spark lands, the chain counter starting to climb.' },
  { src: fogGalaxy, file: fogGalaxyFile, name: '04-Fog-Galaxy', alt: 'Big Bang Therapy: a dim field of bodies under a green fog.' },
  { src: bossFirstHit, file: bossFirstHitFile, name: '05-Boss-First-Hit', alt: 'Big Bang Therapy: a boss at the centre of the field taking its first hit from the chain.' },
  { src: gravityWell, file: gravityWellFile, name: '06-Gravity-Well', alt: 'Big Bang Therapy: a gravity well pulling a crowd of bodies together while they burn.' },
  { src: chainCrossing, file: chainCrossingFile, name: '07-Chain-Crossing', alt: 'Big Bang Therapy: a chain jumping between groups of bodies, with streaks of light between them.' },
  { src: bossCalm, file: bossCalmFile, name: '08-Boss-Calm', alt: 'Big Bang Therapy: a large blue boss body waiting in the middle of the field before the spark.' },
  { src: lab, file: labFile, name: '09-LAB', alt: 'Big Bang Therapy LAB: a grid of coloured upgrade nodes joined by dashed lines, with the selected node described on the right.' },
  { src: starMap, file: starMapFile, name: '10-Star-Map', alt: 'Big Bang Therapy star map: sectors joined by lines, with the selected sector’s stars and best score on the right.' },
];

export const art: Shot[] = [
  { src: keyArt, file: keyArtFile, name: 'Key art', alt: 'Big Bang Therapy key art: the logo on the left, a spiral galaxy of neon gems on the right with gems flying out of it.' },
  { src: wide, file: wideFile, name: 'Wide artwork, no logo', alt: 'Big Bang Therapy wide artwork without the logo: a spiral galaxy of neon gems with gems flying out towards the edges.' },
  { src: header, file: headerFile, name: 'Header', alt: 'Big Bang Therapy header: the logo beside a spiral galaxy of neon gems.' },
  { src: poster, file: posterFile, name: 'Vertical poster', alt: 'Big Bang Therapy vertical poster: the logo above a spiral galaxy of neon gems.' },
  { src: logo, file: logoFile, name: 'Logo, transparent', alt: 'Big Bang Therapy logo: BIG and BANG in heavy warm white letters, THERAPY spaced out below.' },
  { src: icon, file: iconFile, name: 'Icon', alt: 'Big Bang Therapy icon: a glowing spiral galaxy with a bright star at its centre on a purple square.' },
];
