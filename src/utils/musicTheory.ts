// Accurate Music Theory & Guitar Fretboard Mathematics

export const CHROMATIC_NOTES_SHARP = [
  'C',
  'C#',
  'D',
  'D#',
  'E',
  'F',
  'F#',
  'G',
  'G#',
  'A',
  'A#',
  'B',
] as const

export const CHROMATIC_NOTES_FLAT = [
  'C',
  'Db',
  'D',
  'Eb',
  'E',
  'F',
  'Gb',
  'G',
  'Ab',
  'A',
  'Bb',
  'B',
] as const

export const ENHARMONIC_DISPLAY: Record<string, string> = {
  'C#': 'C# / Db',
  'D#': 'D# / Eb',
  'F#': 'F# / Gb',
  'G#': 'G# / Ab',
  'A#': 'A# / Bb',
}

export interface StandardString {
  stringNumber: number // 1 (high e) to 6 (low E)
  label: string
  noteName: string
  octave: number
  midi: number
  description: string
}

// High e (string 1) at top of fretboard diagram -> Low E (string 6) at bottom
export const STANDARD_TUNING_TOP_TO_BOTTOM: StandardString[] = [
  { stringNumber: 1, label: 'e (1)', noteName: 'E', octave: 4, midi: 64, description: 'Senar 1 (Paling Tipis — High E4)' },
  { stringNumber: 2, label: 'B (2)', noteName: 'B', octave: 3, midi: 59, description: 'Senar 2 (B3)' },
  { stringNumber: 3, label: 'G (3)', noteName: 'G', octave: 3, midi: 55, description: 'Senar 3 (G3)' },
  { stringNumber: 4, label: 'D (4)', noteName: 'D', octave: 3, midi: 50, description: 'Senar 4 (D3)' },
  { stringNumber: 5, label: 'A (5)', noteName: 'A', octave: 2, midi: 45, description: 'Senar 5 (A2)' },
  { stringNumber: 6, label: 'E (6)', noteName: 'E', octave: 2, midi: 40, description: 'Senar 6 (Paling Tebal — Low E2)' },
]

// Low E (string 6) to High e (string 1) for chord diagram indexing
export const STANDARD_TUNING_LOW_TO_HIGH: StandardString[] = [
  ...STANDARD_TUNING_TOP_TO_BOTTOM,
].reverse()

export function midiToFrequency(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12)
}

export function midiToNoteInfo(midi: number): {
  note: string
  octave: number
  fullName: string
  enharmonic: string
  frequency: number
} {
  const index = ((midi % 12) + 12) % 12
  const octave = Math.floor(midi / 12) - 1
  const note = CHROMATIC_NOTES_SHARP[index]
  const enharmonic = ENHARMONIC_DISPLAY[note] ?? note
  return {
    note,
    octave,
    fullName: `${note}${octave}`,
    enharmonic,
    frequency: midiToFrequency(midi),
  }
}

export function getNoteIndex(noteName: string): number {
  const clean = noteName.trim()
  const sharpIdx = CHROMATIC_NOTES_SHARP.indexOf(clean as (typeof CHROMATIC_NOTES_SHARP)[number])
  if (sharpIdx !== -1) return sharpIdx
  const flatIdx = CHROMATIC_NOTES_FLAT.indexOf(clean as (typeof CHROMATIC_NOTES_FLAT)[number])
  return flatIdx === -1 ? 0 : flatIdx
}

export const INTERVAL_NAMES_FROM_SEMITONES: string[] = [
  'Unison (Root / 1)',
  'Minor 2nd (b2) — 1 Semitone',
  'Major 2nd (2) — 2 Semitones (Whole Tone)',
  'Minor 3rd (b3) — 3 Semitones',
  'Major 3rd (3) — 4 Semitones',
  'Perfect 4th (4) — 5 Semitones',
  'Tritone (#4 / b5) — 6 Semitones',
  'Perfect 5th (5) — 7 Semitones',
  'Minor 6th (b6) — 8 Semitones',
  'Major 6th (6) — 9 Semitones',
  'Minor 7th (b7) — 10 Semitones',
  'Major 7th (7) — 11 Semitones',
]

export function getIntervalRelation(fromMidi: number, toMidi: number): string {
  const diff = toMidi - fromMidi
  const mod = ((diff % 12) + 12) % 12
  const octaves = Math.floor(diff / 12)
  const intervalLabel = INTERVAL_NAMES_FROM_SEMITONES[mod]
  if (diff === 0) return 'Open String Pitch (Unison)'
  if (mod === 0 && octaves >= 1) return `Octave (+${octaves} Oktaf / +${diff} Fret)`
  return `${intervalLabel} (+${diff} semitone dari open string)`
}

export interface ScaleDefinition {
  id: string
  name: string
  indonesianName: string
  intervals: number[] // semitone steps from root
  formulaText: string
  mood: string
  description: string
}

export const SCALE_DEFINITIONS: ScaleDefinition[] = [
  {
    id: 'major',
    name: 'Major Scale (Ionian)',
    indonesianName: 'Tangga Nada Mayor',
    intervals: [0, 2, 4, 5, 7, 9, 11],
    formulaText: 'W - W - H - W - W - W - H (1 - 2 - 3 - 4 - 5 - 6 - 7)',
    mood: 'Cerah, stabil, bahagia, dan menjadi fondasi utama teori musik Barat.',
    description:
      'Tangga nada diatonik paling fundamental yang menjadi acuan penamaan interval dan pembentukan chord diatonik.',
  },
  {
    id: 'natural-minor',
    name: 'Natural Minor Scale (Aeolian)',
    indonesianName: 'Tangga Nada Minor Alami',
    intervals: [0, 2, 3, 5, 7, 8, 10],
    formulaText: 'W - H - W - W - H - W - W (1 - 2 - b3 - 4 - 5 - b6 - b7)',
    mood: 'Melankolis, emosional, mendalam, dan ekspresif.',
    description:
      'Memiliki nada ke-3, ke-6, dan ke-7 yang diturunkan setengah nada dibanding Major Scale.',
  },
  {
    id: 'pentatonic-minor',
    name: 'Minor Pentatonic Scale',
    indonesianName: 'Tangga Nada Pentatonik Minor',
    intervals: [0, 3, 5, 7, 10],
    formulaText: '1 - b3 - 4 - 5 - b7 (5 Nada)',
    mood: 'Kuat, fleksibel, dan paling sering digunakan untuk solo gitar rock, blues, dan pop.',
    description:
      'Versi 5-nada dari Natural Minor dengan menghilangkan nada ke-2 dan ke-6 agar bebas dari disonansi tajam.',
  },
  {
    id: 'pentatonic-major',
    name: 'Major Pentatonic Scale',
    indonesianName: 'Tangga Nada Pentatonik Mayor',
    intervals: [0, 2, 4, 7, 9],
    formulaText: '1 - 2 - 3 - 5 - 6 (5 Nada)',
    mood: 'Hangat, terbuka, lirikal, cocok untuk pop, country, dan melodi akustik.',
    description:
      'Tangga nada 5-nada yang cerah tanpa tritone sehingga hampir selalu terdengar harmonis di atas progresi mayor.',
  },
  {
    id: 'blues',
    name: 'Blues Scale',
    indonesianName: 'Tangga Nada Blues',
    intervals: [0, 3, 5, 6, 7, 10],
    formulaText: '1 - b3 - 4 - b5 (Blue Note) - 5 - b7 (6 Nada)',
    mood: 'Soulful, gritty, ekspresif dengan karakter blue note (b5).',
    description:
      'Minor Pentatonic yang ditambahkan satu nada kromatik (b5 / #4) sebagai blue note untuk ekspresi bending dan slide.',
  },
  {
    id: 'harmonic-minor',
    name: 'Harmonic Minor Scale',
    indonesianName: 'Tangga Nada Minor Harmonis',
    intervals: [0, 2, 3, 5, 7, 8, 11],
    formulaText: 'W - H - W - W - H - 1.5W - H (1 - 2 - b3 - 4 - 5 - b6 - 7)',
    mood: 'Dramatis, klasik, eksotis, sangat khas pada musik neo-classical dan flamenco.',
    description:
      'Natural Minor dengan nada ke-7 dinaikkan setengah nada sehingga menghasilkan leading tone ke nada root.',
  },
]

export function getScaleNotes(root: string, intervals: number[]): string[] {
  const rootIdx = getNoteIndex(root)
  return intervals.map((step) => CHROMATIC_NOTES_SHARP[(rootIdx + step) % 12])
}

export function getTempoLabel(bpm: number): string {
  if (bpm < 60) return 'Largo (Sangat Lambat)'
  if (bpm < 76) return 'Adagio (Lambat & Ekspresif)'
  if (bpm < 108) return 'Andante / Moderato (Sedang)'
  if (bpm < 132) return 'Allegro (Cepat & Energik)'
  if (bpm < 168) return 'Vivace (Lincah & Cepat)'
  return 'Presto (Sangat Cepat)'
}
