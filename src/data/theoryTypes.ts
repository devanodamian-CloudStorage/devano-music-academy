export type TheoryVisualType =
  | 'soundwave'
  | 'elements'
  | 'melody'
  | 'harmony'
  | 'rhythm'
  | 'tempo'
  | 'dynamics'
  | 'timbre'
  | 'notation'
  | 'chromatic'
  | 'naturals'
  | 'sharp-flat'
  | 'interval'
  | 'scale'
  | 'chord-triad'
  | 'circle-fifths'
  | 'diatonic'
  | 'arrangement'

export interface TheoryMiniQuiz {
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

export interface TheoryTopic {
  id: string
  title: string
  definition: string
  detailedExplanation: string[]
  formula: string
  musicalExample: {
    description: string
    notesLabel: string
    sampleMidis: number[]
    playAsChord?: boolean
  }
  visualType: TheoryVisualType
  visualCaption: string
  guitarApplication: string
  conclusion: string
  miniQuiz: TheoryMiniQuiz
}

export interface TheoryModule {
  id: string
  number: string
  title: string
  subtitle: string
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  description: string
  topics: TheoryTopic[]
}
