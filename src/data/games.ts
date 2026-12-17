import { game as slotsAndSkulls } from './slots-and-skulls';
import { game as projectR } from './project-r';
import { game as bigBangTherapy } from './big-bang-therapy';
import { game as rihtim } from './rihtim';

/** Every game a devlog post can belong to (the `game` field), keyed by slug. */
export const games = {
  [slotsAndSkulls.slug]: { name: slotsAndSkulls.name, path: `/${slotsAndSkulls.slug}/` },
  [bigBangTherapy.slug]: { name: bigBangTherapy.name, path: `/${bigBangTherapy.slug}/` },
  [rihtim.slug]: { name: rihtim.name, path: `/${rihtim.slug}/` },
  [projectR.slug]: { name: projectR.name, path: `/${projectR.slug}/` },
} as const;

export type GameSlug = keyof typeof games;
