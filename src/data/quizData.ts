export type QuizCategory =
  | 'all'
  | 'guitar-basics'
  | 'guitar-chords-tech'
  | 'basic-theory-notes'
  | 'scales-modes'
  | 'chords-harmony'

export interface QuizQuestion {
  id: string
  category: Exclude<QuizCategory, 'all'>
  moduleLabel: string
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

export const QUIZ_CATEGORIES: Array<{
  id: QuizCategory
  label: string
  description: string
}> = [
  {
    id: 'all',
    label: 'Semua Modul (Evaluasi Lengkap)',
    description: 'Gabungan pertanyaan acak dari seluruh modul Guitar Lessons dan Music Theory.',
  },
  {
    id: 'guitar-basics',
    label: 'Guitar Intro & Fundamentals',
    description: 'Anatomi gitar, Standard Tuning, penomoran senar, posisi jari, dan membaca diagram chord.',
  },
  {
    id: 'guitar-chords-tech',
    label: 'Guitar Chords & Techniques',
    description: 'Jenis chord gitar, barre chord, alternate picking, hammer-on, bending, dan palm muting.',
  },
  {
    id: 'basic-theory-notes',
    label: 'Basic Theory & Musical Notes',
    description: 'Unsur musik, dinamika, timbre, 12 nada kromatik, sharp/flat, enharmonic, dan interval.',
  },
  {
    id: 'scales-modes',
    label: 'Musical Scales & Modes',
    description: 'Major, Natural/Harmonic/Melodic Minor, Pentatonic, Blues Scale, dan Modal Scales.',
  },
  {
    id: 'chords-harmony',
    label: 'Chord Theory & Harmony',
    description: 'Triads, 7th chords, inversions, diatonic chords, Circle of Fifths, dan harmonic function.',
  },
]

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // Guitar Basics
  {
    id: 'q-gb-1',
    category: 'guitar-basics',
    moduleLabel: 'Guitar Module 01 & 02',
    question: 'Urutan nada Standard Tuning gitar dari senar paling tebal (Senar 6) hingga senar paling tipis (Senar 1) adalah...',
    options: ['E - B - G - D - A - E', 'E - A - D - G - B - E', 'G - C - E - A - D - G', 'D - A - D - G - B - E'],
    correctIndex: 1,
    explanation:
      'Standard Tuning gitar adalah E2 (Senar 6) - A2 (Senar 5) - D3 (Senar 4) - G3 (Senar 3) - B3 (Senar 2) - E4 (Senar 1).',
  },
  {
    id: 'q-gb-2',
    category: 'guitar-basics',
    moduleLabel: 'Guitar Module 01',
    question: 'Bagian gitar yang berfungsi menjaga kelurusan neck terhadap tarikan ketegangan senar berada di dalam neck dan disebut...',
    options: ['Nut', 'Bridge Saddle', 'Truss Rod', 'Pickup Selector'],
    correctIndex: 2,
    explanation:
      'Truss Rod adalah batang logam di dalam neck gitar yang berfungsi menyeimbangkan tarikan senar agar kelengkungan neck tetap optimal.',
  },
  {
    id: 'q-gb-3',
    category: 'guitar-basics',
    moduleLabel: 'Guitar Module 02',
    question: 'Pada diagram chord gitar, simbol huruf "X" dan lingkaran "O" di atas nut berturut-turut berarti...',
    options: [
      'X = tekan sekuat tenaga, O = gunakan jari kelingking',
      'X = senar tidak dibunyikan (muted), O = senar dibunyikan terbuka (open string)',
      'X = strumming ke atas, O = strumming ke bawah',
      'X = fret ke-10, O = fret ke-12',
    ],
    correctIndex: 1,
    explanation:
      'Pada diagram chord, tanda X berarti senar diredam/tidak dipetik, sedangkan O menandakan senar dibunyikan terbuka tanpa ditekan fret.',
  },
  {
    id: 'q-gb-4',
    category: 'guitar-basics',
    moduleLabel: 'Guitar Module 02',
    question: 'Antara senar manakah jarak interval Standard Tuning berbeda (berjarak Major 3rd / 4 fret, bukan Perfect 4th / 5 fret)?',
    options: ['Senar 6 (E) dan Senar 5 (A)', 'Senar 4 (D) dan Senar 3 (G)', 'Senar 3 (G) dan Senar 2 (B)', 'Senar 2 (B) dan Senar 1 (e)'],
    correctIndex: 2,
    explanation:
      'Semua pasangan senar berdekatan berjarak Perfect 4th (5 semitone), kecuali antara Senar 3 (G) dan Senar 2 (B) yang berjarak Major 3rd (4 semitone).',
  },

  // Guitar Chords & Tech
  {
    id: 'q-gc-1',
    category: 'guitar-chords-tech',
    moduleLabel: 'Guitar Module 03',
    question: 'Formula interval penyusun chord Major Seventh (seperti Cmaj7) dan Dominant Seventh (seperti C7) secara berurutan adalah...',
    options: [
      '1 - 3 - 5 - 7 dan 1 - 3 - 5 - b7',
      '1 - b3 - 5 - b7 dan 1 - 3 - 5 - 7',
      '1 - 2 - 5 dan 1 - 4 - 5',
      '1 - 3 - #5 dan 1 - b3 - b5',
    ],
    correctIndex: 0,
    explanation:
      'Major 7th memakai nada ke-7 mayor (1 - 3 - 5 - 7), sedangkan Dominant 7th memakai minor 7th (1 - 3 - 5 - b7).',
  },
  {
    id: 'q-gc-2',
    category: 'guitar-chords-tech',
    moduleLabel: 'Guitar Module 04',
    question: 'Teknik gitar yang dilakukan dengan mengetuk fret lebih tinggi secara cepat oleh jari tangan kiri tanpa memetik ulang disebut...',
    options: ['Pull-off', 'Hammer-on', 'Palm Muting', 'Alternate Picking'],
    correctIndex: 1,
    explanation:
      'Hammer-on membunyikan nada lebih tinggi lewat ketukan tegas jari tangan kiri ke fretboard, sementara Pull-off menarik senar ke nada lebih rendah.',
  },
  {
    id: 'q-gc-3',
    category: 'guitar-chords-tech',
    moduleLabel: 'Guitar Module 04',
    question: 'Di bagian manakah sisi telapak tangan kanan harus diletakkan saat melakukan teknik Palm Muting?',
    options: [
      'Di atas fret ke-12',
      'Tepat di atas bridge saddle tempat senar bertumpu',
      'Di belakang headstock',
      'Di tengah neck bagian belakang',
    ],
    correctIndex: 1,
    explanation:
      'Meletakkan sisi telapak tangan kanan secara ringan di atas bridge saddle menghasilkan suara palm mute yang ketat namun tetap bernada.',
  },
  {
    id: 'q-gc-4',
    category: 'guitar-chords-tech',
    moduleLabel: 'Guitar Module 03',
    question: 'Chord Suspended (sus2 dan sus4) terdengar netral dan tidak bersifat mayor maupun minor karena...',
    options: [
      'Tidak memiliki nada Root',
      'Nada ke-3 digantikan oleh nada ke-2 atau nada ke-4',
      'Selalu dimainkan dengan barre chord',
      'Hanya terdiri dari satu nada',
    ],
    correctIndex: 1,
    explanation:
      'Kualitas mayor/minor ditentukan oleh nada ke-3 (3 atau b3). Pada sus2 (1-2-5) dan sus4 (1-4-5), nada ke-3 diganti sehingga nuansanya netral.',
  },

  // Basic Theory & Notes
  {
    id: 'q-bt-1',
    category: 'basic-theory-notes',
    moduleLabel: 'Theory Module 01',
    question: 'Karakteristik unik warna suara yang membedakan suara gitar akustik dan piano pada nada serta volume yang sama disebut...',
    options: ['Dinamika', 'Tempo', 'Timbre', 'Ritme'],
    correctIndex: 2,
    explanation:
      'Timbre (warna suara) ditentukan oleh perbedaan komposisi harmonik/overtone dan amplop suara tiap instrumen.',
  },
  {
    id: 'q-bt-2',
    category: 'basic-theory-notes',
    moduleLabel: 'Theory Module 02',
    question: 'Manakah pasangan nada natural yang secara alami hanya terpaut 1 semitone (1 fret pada gitar)?',
    options: ['A - B dan C - D', 'E - F dan B - C', 'F - G dan G - A', 'C - D dan E - F'],
    correctIndex: 1,
    explanation:
      'Di dalam urutan nada natural, E–F dan B–C hanya berjarak 1 semitone (Half Step), sedangkan pasangan lainnya berjarak 1 Whole Tone (2 semitone).',
  },
  {
    id: 'q-bt-3',
    category: 'basic-theory-notes',
    moduleLabel: 'Theory Module 02',
    question: 'Nada enharmonic yang memiliki frekuensi pitch sama dengan F# adalah...',
    options: ['Fb', 'Gb', 'G#', 'E#'],
    correctIndex: 1,
    explanation:
      'Naik 1 semitone dari F (F#) berada di titik nada yang sama dengan turun 1 semitone dari G (Gb).',
  },
  {
    id: 'q-bt-4',
    category: 'basic-theory-notes',
    moduleLabel: 'Theory Module 02',
    question: 'Jika Anda menggeser jari sejauh 7 fret ke atas pada satu senar yang sama, interval apakah yang terbentuk dari nada awal?',
    options: ['Major 3rd', 'Perfect 4th', 'Perfect 5th', 'Major 6th'],
    correctIndex: 2,
    explanation:
      '7 fret sama dengan 7 semitone, yang merupakan jarak interval Perfect 5th (contohnya C ke G).',
  },

  // Scales & Modes
  {
    id: 'q-sm-1',
    category: 'scales-modes',
    moduleLabel: 'Theory Module 03',
    question: 'Rumus pola jarak Whole (W) dan Half (H) step yang tepat untuk membentuk Major Scale adalah...',
    options: [
      'W - H - W - W - H - W - W',
      'W - W - H - W - W - W - H',
      'W - W - H - W - H - W - W',
      'H - W - W - H - W - W - W',
    ],
    correctIndex: 1,
    explanation:
      'Major Scale selalu disusun dengan pola W - W - H - W - W - W - H (pada C Mayor: C-D-E-F-G-A-B-C).',
  },
  {
    id: 'q-sm-2',
    category: 'scales-modes',
    moduleLabel: 'Theory Module 03',
    question: 'Susunan nada dari tangga nada A Minor Pentatonic adalah...',
    options: ['A - B - C - E - F', 'A - C - D - E - G', 'A - C# - D - E - G#', 'A - B - D - E - G'],
    correctIndex: 1,
    explanation:
      'Minor Pentatonic menggunakan formula 1 - b3 - 4 - 5 - b7. Dari root A, nada-nadanya adalah A (1), C (b3), D (4), E (5), dan G (b7).',
  },
  {
    id: 'q-sm-3',
    category: 'scales-modes',
    moduleLabel: 'Theory Module 03',
    question: 'Apa yang ditambahkan pada Minor Pentatonic untuk mengubahnya menjadi Blues Scale?',
    options: ['Major 3rd (3)', 'Diminished 5th / Blue Note (b5)', 'Major 7th (7)', 'Minor 2nd (b2)'],
    correctIndex: 1,
    explanation:
      'Blues Scale (1 - b3 - 4 - b5 - 5 - b7) menambahkan satu nada kromatik yaitu b5 (Blue Note) di antara nada ke-4 dan ke-5.',
  },
  {
    id: 'q-sm-4',
    category: 'scales-modes',
    moduleLabel: 'Theory Module 03',
    question: 'Mode apakah yang dimulai dari nada ke-2 sebuah Major Scale (memiliki karakter minor hangat dengan nada ke-6 mayor)?',
    options: ['Phrygian', 'Dorian', 'Lydian', 'Mixolydian'],
    correctIndex: 1,
    explanation:
      'Mode urutan ke-2 adalah Dorian (formula 1 - 2 - b3 - 4 - 5 - 6 - b7), contohnya D Dorian dari tangga nada C Mayor.',
  },

  // Chords & Harmony
  {
    id: 'q-ch-1',
    category: 'chords-harmony',
    moduleLabel: 'Theory Module 04',
    question: 'Nada-nada apa saja yang menyusun chord F Minor triad (formula 1 - b3 - 5)?',
    options: ['F - A - C', 'F - Ab - C', 'F - G# - B', 'F - A - C#'],
    correctIndex: 1,
    explanation:
      'F Major adalah F - A - C. Dengan menurunkan nada ke-3 setengah nada menjadi Ab (b3), terbentuklah F Minor (F - Ab - C).',
  },
  {
    id: 'q-ch-2',
    category: 'chords-harmony',
    moduleLabel: 'Theory Module 05',
    question: 'Dalam kunci C Major, urutan kualitas tujuh chord diatoniknya (I - ii - iii - IV - V - vi - vii°) adalah...',
    options: [
      'C - Dm - Em - F - G - Am - Bdim',
      'C - D - Em - F - Gm - Am - B',
      'Cm - Ddim - Eb - Fm - Gm - Ab - Bb',
      'C - Dm - E - F - G7 - A - Bdim',
    ],
    correctIndex: 0,
    explanation:
      'Derajat I, IV, V adalah Major (C, F, G); ii, iii, vi adalah Minor (Dm, Em, Am); dan vii° adalah Diminished (Bdim).',
  },
  {
    id: 'q-ch-3',
    category: 'chords-harmony',
    moduleLabel: 'Theory Module 05',
    question: 'Pada Circle of Fifths, jika kita bergerak satu langkah searah jarum jam dari C Major (0 sharp), kunci apakah yang memiliki 1 tanda sharp (F#)?',
    options: ['F Major', 'D Major', 'G Major', 'A Major'],
    correctIndex: 2,
    explanation:
      'Naik satu Perfect 5th dari C adalah G. Tangga nada G Major memiliki tepat 1 tanda sharp yaitu F#.',
  },
  {
    id: 'q-ch-4',
    category: 'chords-harmony',
    moduleLabel: 'Theory Module 06',
    question: 'Dalam progresi jazz klasik "ii - V - I" pada kunci C Major, chord apa sajakah yang dimainkan?',
    options: ['Dm7 - G7 - Cmaj7', 'Em7 - A7 - Dmaj7', 'Am7 - D7 - Gmaj7', 'Fmaj7 - G7 - Cmaj7'],
    correctIndex: 0,
    explanation:
      'Pada kunci C Major: derajat ii adalah Dm7, derajat V adalah G7, dan derajat I adalah Cmaj7.',
  },
]
