/**
 * Big Bang Therapy screenshots: the ten on the Steam page, same order
 * (source: Marketing/big_bang_therapy/shots_v2 in the game repo, 1920x1080).
 * Alt texts describe only what is visible in each image.
 */
import peakChain from '../assets/big-bang-therapy/screenshots/01_peak_chain.jpg';
import calmFieldAim from '../assets/big-bang-therapy/screenshots/02_calm_field_aim.jpg';
import firstSparks from '../assets/big-bang-therapy/screenshots/03_first_sparks.jpg';
import fogGalaxy from '../assets/big-bang-therapy/screenshots/04_fog_galaxy.jpg';
import bossFirstHit from '../assets/big-bang-therapy/screenshots/05_boss_first_hit.jpg';
import gravityWell from '../assets/big-bang-therapy/screenshots/06_gravity_well.jpg';
import chainCrossing from '../assets/big-bang-therapy/screenshots/07_chain_crossing.jpg';
import bossCalm from '../assets/big-bang-therapy/screenshots/08_boss_calm.jpg';
import lab from '../assets/big-bang-therapy/screenshots/09_lab.jpg';
import starMap from '../assets/big-bang-therapy/screenshots/10_star_map.jpg';

export const screenshots: { src: ImageMetadata; alt: string; name: string }[] = [
  { src: peakChain, name: 'peak_chain', alt: 'Big Bang Therapy: a chain reaction at its peak, neon bodies bursting across the field with ore numbers flying.' },
  { src: calmFieldAim, name: 'calm_field_aim', alt: 'Big Bang Therapy: a calm field of gem-like bodies in a ring, with the aim circle placed before the spark drops.' },
  { src: firstSparks, name: 'first_sparks', alt: 'Big Bang Therapy: the first bodies catching fire after the spark lands, the chain counter starting to climb.' },
  { src: fogGalaxy, name: 'fog_galaxy', alt: 'Big Bang Therapy: a dim field of bodies under a green fog.' },
  { src: bossFirstHit, name: 'boss_first_hit', alt: 'Big Bang Therapy: a boss at the centre of the field taking its first hit from the chain.' },
  { src: gravityWell, name: 'gravity_well', alt: 'Big Bang Therapy: a gravity well pulling a crowd of bodies together while they burn.' },
  { src: chainCrossing, name: 'chain_crossing', alt: 'Big Bang Therapy: a chain jumping between groups of bodies, with streaks of light between them.' },
  { src: bossCalm, name: 'boss_calm', alt: 'Big Bang Therapy: a large blue boss body waiting in the middle of the field before the spark.' },
  { src: lab, name: 'lab', alt: 'Big Bang Therapy LAB: a grid of coloured upgrade nodes joined by dashed lines, with the selected node described on the right.' },
  { src: starMap, name: 'star_map', alt: 'Big Bang Therapy star map: sectors joined by lines, with the selected sector’s stars and best score on the right.' },
];
