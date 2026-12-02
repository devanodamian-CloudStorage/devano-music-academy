import { THEORY_MODULES_1_TO_3 } from './theoryModules1to3'
import { THEORY_MODULES_4_TO_6 } from './theoryModules4to6'
import type { TheoryModule } from './theoryTypes'

export * from './theoryTypes'

export const MUSIC_THEORY_MODULES: TheoryModule[] = [
  ...THEORY_MODULES_1_TO_3,
  ...THEORY_MODULES_4_TO_6,
]

export const ALL_THEORY_TOPIC_IDS = MUSIC_THEORY_MODULES.flatMap((m) =>
  m.topics.map((t) => t.id),
)
