export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface LearnLesson {
  id: string;
  title: string;
  level: DifficultyLevel;
  objectives: string[];
  explanation: string;
  example: string;
  diagram: string;
  relatedIds: string[];
}

export interface LearnCategory {
  id: string;
  code: string;
  title: string;
  description: string;
  lessons: LearnLesson[];
}

export const learnCategories: LearnCategory[] = [
  {
    id: 'guitar-fundamentals',
    code: 'A',
    title: 'Guitar Fundamentals',
    description: 'Fondasi bermain gitar dari pengenalan instrumen, anatomi, tuning, postur, hingga teknik dasar.',
    lessons: [
      {
        id: 'gf-intro',
        title: 'Pengenalan Gitar & Anatomi Gitar',
        level: 'Beginner',
        objectives: [
          'Memahami jenis-jenis gitar (Klasik, Akustik Steel-String, Elektrik).',
          'Mengenali bagian utama gitar dan fungsinya masing-masing.',
        ],
        explanation:
          'Gitar adalah instrumen petik berdawai (chordophone) yang menghasilkan suara dari getaran senar. Bagian utamanya meliputi Headstock & Tuning Pegs (mengatur tegangan senar), Nut (penahan senar di ujung neck), Fretboard & Fretwires (menentukan tinggi nada), Soundhole/Pickups (proyeksi/penangkap suara), serta Bridge (jangkar senar pada body).',
        example:
          'Memetik senar di dekat bridge menghasilkan karakter suara yang lebih tajam (bright), sedangkan memetik di dekat neck menghasilkan suara lebih bulat dan hangat (warm).',
        diagram: '[Headstock / Tuning Pegs] === [Nut] === [Fretboard 1..20] === (Body / Soundhole) === [Bridge]',
        relatedIds: ['gf-tuning', 'gf-posture'],
      },
      {
        id: 'gf-tuning',
        title: 'Guitar Tuning & Standard Tuning',
        level: 'Beginner',
        objectives: [
          'Menghafal urutan nada Standard Tuning dari senar 6 ke senar 1.',
          'Mampu menyetem gitar secara akurat menggunakan tuner atau metode 5th-fret.',
        ],
        explanation:
          'Standard tuning pada gitar 6 senar dari senar paling tebal (atas, senar 6) ke paling tipis (bawah, senar 1) adalah E - A - D - G - B - E. Penyeteman yang tepat memastikan chord terdengar harmonis dan melatih kepekaan telinga.',
        example:
          'Jika tidak ada tuner digital, tekan senar 6 di fret ke-5 (nada A) dan samakan bunyinya dengan senar 5 terbuka (open A).',
        diagram: 'Senar 6 (E2) | 5 (A2) | 4 (D3) | 3 (G3) | 2 (B3) | 1 (E4)',
        relatedIds: ['gf-intro', 'mt-notes'],
      },
      {
        id: 'gf-posture',
        title: 'Posisi Bermain & Teknik Dasar',
        level: 'Beginner',
        objectives: [
          'Menerapkan postur duduk dan posisi tangan kiri yang ergonomis.',
          'Menekan senar tepat di belakang fret agar suara jernih tanpa buzz.',
        ],
        explanation:
          'Letakkan lekukan body gitar di paha kanan (untuk pemain tangan kanan) dengan punggung rileks. Ibu jari tangan kiri bertumpu di belakang neck, bukan menggenggam penuh. Gunakan ujung jari (1=Telunjuk, 2=Tengah, 3=Manis, 4=Kelingking) tepat di belakang besi fret.',
        example:
          'Latih gerakan 1-2-3-4 (spider walk) pada senar 1 dari fret 1 ke fret 4 dengan tempo lambat dan stabil.',
        diagram: 'Jari: [1: Telunjuk] [2: Tengah] [3: Manis] [4: Kelingking] -> Tekan tepat di belakang fret',
        relatedIds: ['gt-strumming', 'cp-basic'],
      },
    ],
  },
  {
    id: 'music-theory',
    code: 'B',
    title: 'Music Theory',
    description: 'Memahami bahasa musik: 12 nada, interval, tangga nada, key signature, ritme, melodi, dan harmoni.',
    lessons: [
      {
        id: 'mt-notes',
        title: 'Musical Notes & Intervals',
        level: 'Beginner',
        objectives: [
          'Mengenal 12 nada kromatik termasuk sharp (#) dan flat (b).',
          'Memahami konsep semitone (1 fret) dan whole tone (2 fret).',
        ],
        explanation:
          'Musik Barat memiliki 12 nada dalam satu oktaf: A, A#/Bb, B, C, C#/Db, D, D#/Eb, E, F, F#/Gb, G, G#/Ab. Perhatikan bahwa antara B-C dan E-F tidak ada nada sisipan (jaraknya langsung 1 semitone). Interval adalah jarak pitch antara dua nada.',
        example:
          'Pada gitar, bergeser dari fret 3 ke fret 4 adalah 1 semitone (half step), sedangkan dari fret 3 ke fret 5 adalah 1 whole tone (whole step).',
        diagram: 'A - A# - B - C - C# - D - D# - E - F - F# - G - G#  (1 langkah = 1 fret)',
        relatedIds: ['mt-scales-key', 'sm-major'],
      },
      {
        id: 'mt-scales-key',
        title: 'Major/Minor Scales & Key Signatures',
        level: 'Intermediate',
        objectives: [
          'Memahami pola jarak Major Scale dan Natural Minor Scale.',
          'Mengerti fungsi Key Signature (tanda mula) dalam menentukan nada dasar lagu.',
        ],
        explanation:
          'Major Scale memiliki pola interval W-W-H-W-W-W-H yang terdengar cerah dan stabil. Natural Minor Scale memiliki pola W-H-W-W-H-W-W yang terdengar lebih melankolis. Key Signature menunjukkan nada mana saja yang dinaikkan (#) atau diturunkan (b) secara konsisten dalam sebuah lagu.',
        example:
          'C Major (C-D-E-F-G-A-B) tidak memiliki tanda # atau b. G Major memiliki 1 sharp (F#).',
        diagram: 'Major: W - W - H - W - W - W - H  |  Minor: W - H - W - W - H - W - W',
        relatedIds: ['mt-rhythm', 'sm-major'],
      },
      {
        id: 'mt-rhythm',
        title: 'Time Signatures, Rhythm, Melody & Harmony',
        level: 'Beginner',
        objectives: [
          'Membaca arti tanda birama seperti 4/4 dan 3/4.',
          'Membedakan peran melodi, harmoni, dan ritme dalam lagu.',
        ],
        explanation:
          'Time signature 4/4 berarti ada 4 ketukan per birama dengan not seperempat sebagai satu ketukan. Ritme mengatur durasi bunyi dan diam, Melodi adalah rangkaian nada tunggal yang bergerak horizontal, sedangkan Harmoni adalah gabungan dua nada atau lebih yang dibunyikan bersamaan.',
        example:
          'Saat mengiringi lagu dengan gitar: pola strumming Anda adalah ritme, chord yang ditekan adalah harmoni, dan nyanyian vokal adalah melodi.',
        diagram: '4/4: | 1  2  3  4 | (Pop/Rock)   |   3/4: | 1  2  3 | (Waltz)',
        relatedIds: ['ma-structure', 'gt-strumming'],
      },
    ],
  },
  {
    id: 'chords-progressions',
    code: 'C',
    title: 'Chords and Progressions',
    description: 'Menguasai chord dasar, Major, Minor, Seventh, hingga pola progresi chord yang sering digunakan.',
    lessons: [
      {
        id: 'cp-basic',
        title: 'Basic, Major & Minor Chords',
        level: 'Beginner',
        objectives: [
          'Memahami perbedaan rumus dan nuansa suara Major (1-3-5) dan Minor (1-b3-5).',
          'Mampu membentuk open chord C, G, D, Am, dan Em dengan bersih.',
        ],
        explanation:
          'Chord terbentuk dari minimal tiga nada (triad). Chord Major (1-3-5) terdengar cerah dan tegas, sedangkan Chord Minor (1-b3-5) terdengar lebih dalam dan emosional hanya dengan menurunkan nada ke-3 sebanyak setengah langkah.',
        example:
          'Bandingkan E Major (0-2-2-1-0-0) dengan E Minor (0-2-2-0-0-0) dengan melepas jari telunjuk.',
        diagram: 'C Maj: X-3-2-0-1-0 (C-E-G)  |  A Min: X-0-2-2-1-0 (A-C-E)',
        relatedIds: ['cp-seventh', 'cp-patterns'],
      },
      {
        id: 'cp-seventh',
        title: 'Seventh Chords (Dom7, Maj7, Min7)',
        level: 'Intermediate',
        objectives: [
          'Menambahkan warna harmonis menggunakan nada ke-7.',
          'Membedakan fungsi Dominant 7, Major 7, dan Minor 7.',
        ],
        explanation:
          'Seventh chords menambahkan nada ke-7 di atas triad. Major 7 (1-3-5-7) terasa dreamy/jazzy, Minor 7 (1-b3-5-b7) terasa hangat, dan Dominant 7 (1-3-5-b7) menciptakan ketegangan yang ingin segera kembali ke chord I.',
        example:
          'Mainkan progresi Cmaj7 - Am7 - Dm7 - G7 untuk merasakan transisi harmoni yang lembut.',
        diagram: 'Cmaj7: X-3-2-0-0-0  |  Am7: X-0-2-0-1-0  |  G7: 3-2-0-0-0-1',
        relatedIds: ['cp-patterns', 'ma-chord-arr'],
      },
      {
        id: 'cp-patterns',
        title: 'Chord Progressions & Common Patterns',
        level: 'Intermediate',
        objectives: [
          'Memahami penomoran Romawi (I - IV - V - vi) dalam progresi chord.',
          'Menerapkan pola progresi populer di berbagai nada dasar.',
        ],
        explanation:
          'Progresi chord adalah rangkaian perpindahan chord yang membangun alur cerita lagu. Dalam tangga nada Major, chord I, IV, dan V bersifat Major, sedangkan ii, iii, dan vi bersifat Minor.',
        example:
          'Pola I - V - vi - IV di nada dasar C adalah C - G - Am - F. Di nada dasar G adalah G - D - Em - C.',
        diagram: 'Key of C: I(C) - ii(Dm) - iii(Em) - IV(F) - V(G) - vi(Am)',
        relatedIds: ['ma-structure', 'ma-chord-arr'],
      },
    ],
  },
  {
    id: 'scales-modes',
    code: 'D',
    title: 'Scales and Modes',
    description: 'Eksplorasi tangga nada Major, Natural Minor, Pentatonic, Blues, dan pengenalan Musical Modes.',
    lessons: [
      {
        id: 'sm-major',
        title: 'Major & Natural Minor Scale',
        level: 'Beginner',
        objectives: [
          'Memainkan tangga nada Major dan Natural Minor di fretboard.',
          'Memahami hubungan Relative Minor (contoh: C Major & A Minor).',
        ],
        explanation:
          'Setiap tangga nada Major memiliki pasangan Relative Minor yang dimulai dari nada ke-6. Keduanya memakai kumpulan nada yang sama persis, namun memiliki nada pusat (tonal center) yang berbeda.',
        example:
          'C Major (C-D-E-F-G-A-B) memiliki nada yang sama dengan A Natural Minor (A-B-C-D-E-F-G).',
        diagram: 'A Minor Pos 1 (Fret 5): Senar 6 (5-8) -> 5 (5-7-8) -> 4 (5-7) -> 3 (4-5-7)',
        relatedIds: ['sm-pentatonic', 'sm-modes'],
      },
      {
        id: 'sm-pentatonic',
        title: 'Pentatonic & Blues Scale',
        level: 'Intermediate',
        objectives: [
          'Menguasai 5 nada Minor Pentatonic untuk improvisasi cepat.',
          'Menambahkan Blue Note (b5) untuk karakter Blues.',
        ],
        explanation:
          'Minor Pentatonic (1 - b3 - 4 - 5 - b7) menghilangkan interval yang berpotensi terdengar sumbang sehingga sangat aman untuk improvisasi. Blues Scale menambahkan nada b5 sebagai nada lewat yang ekspresif.',
        example:
          'A Minor Pentatonic: A - C - D - E - G. Tambahkan Eb (b5) di antara D dan E untuk A Blues Scale.',
        diagram: 'A Min Pentatonic (Fret 5-8): 6(5-8) 5(5-7) 4(5-7) 3(5-7) 2(5-8) 1(5-8)',
        relatedIds: ['gt-improv', 'sm-modes'],
      },
      {
        id: 'sm-modes',
        title: 'Introduction to Musical Modes',
        level: 'Advanced',
        objectives: [
          'Memahami konsep dasar 7 Modes dari Major Scale.',
          'Mengenal karakter Ionian, Dorian, dan Mixolydian.',
        ],
        explanation:
          'Modes adalah variasi warna suara yang dihasilkan dengan memulai Major Scale dari derajat yang berbeda. Dorian (mulai dari nada ke-2) memberi nuansa minor yang jazzy/funky; Mixolydian (nada ke-5) memberi nuansa rock/bluesy.',
        example:
          'D Dorian menggunakan nada-nada C Major (C-D-E-F-G-A-B) tetapi berpusat pada chord Dm7.',
        diagram: 'Ionian (1) | Dorian (2) | Phrygian (3) | Lydian (4) | Mixolydian (5) | Aeolian (6) | Locrian (7)',
        relatedIds: ['sm-pentatonic', 'gt-improv'],
      },
    ],
  },
  {
    id: 'guitar-techniques',
    code: 'E',
    title: 'Guitar Techniques',
    description: 'Teknik tangan kanan dan kiri: Strumming, Fingerstyle, Picking, Legato, Bending, dan Improvisasi.',
    lessons: [
      {
        id: 'gt-strumming',
        title: 'Strumming, Fingerstyle & Picking',
        level: 'Beginner',
        objectives: [
          'Menjaga ayunan pergelangan tangan kanan tetap rileks saat strumming.',
          'Mengenal pola dasar fingerstyle (p-i-m-a) dan alternate picking.',
        ],
        explanation:
          'Strumming menggunakan gerakan pergelangan tangan yang konstan (Down-Up). Alternate picking memetik senar secara bergantian (Down-Up-Down-Up) untuk akurasi. Fingerstyle membagi tugas jari: ibu jari (p) untuk bass senar 4-6, dan jari i-m-a untuk senar 1-3.',
        example:
          'Pola strumming 4/4 serbaguna: Down - Down - Up - Up - Down - Up.',
        diagram: 'Strumming: D  D  U  U  D  U   |   Fingerstyle: p - i - m - a - m - i',
        relatedIds: ['gt-legato', 'gf-posture'],
      },
      {
        id: 'gt-legato',
        title: 'Hammer-on, Pull-off & Bending',
        level: 'Intermediate',
        objectives: [
          'Menghasilkan transisi nada yang halus tanpa memetik ulang (legato).',
          'Melakukan string bending dengan pitch yang akurat.',
        ],
        explanation:
          'Hammer-on memukul senar ke fret lebih tinggi dengan jari kiri; Pull-off menarik senar sedikit ke bawah untuk membunyikan fret lebih rendah. Bending mendorong senar ke atas untuk menaikkan nada secara halus.',
        example:
          'Latih full-step bend pada senar 2 fret 7 hingga nadanya sama persis dengan nada di fret 9.',
        diagram: 'Hammer-on: 5h7   |   Pull-off: 7p5   |   Bend: 7b9',
        relatedIds: ['gt-improv', 'sm-pentatonic'],
      },
      {
        id: 'gt-improv',
        title: 'Basic Improvisation',
        level: 'Intermediate',
        objectives: [
          'Membangun frasa melodi sederhana menggunakan konsep Call & Response.',
          'Mendaratkan nada akhir frasa pada chord tone yang sedang berbunyi.',
        ],
        explanation:
          'Improvisasi bukan sekadar bermain cepat, melainkan berbicara lewat nada. Gunakan jeda bernapas (space), ulangi motif ritmis pendek, dan akhiri kalimat melodi di nada penyusun chord (1, 3, atau 5).',
        example:
          'Di atas backing track Am - G - F - E, mainkan A Minor Pentatonic dengan fokus pada 3-4 nada per frasa.',
        diagram: 'Bar 1 (Tanya: naik) ---> Jeda ---> Bar 2 (Jawab: mendarat di Root)',
        relatedIds: ['sm-pentatonic', 'ma-comp'],
      },
    ],
  },
  {
    id: 'music-arrangement',
    code: 'F',
    title: 'Music Arrangement',
    description: 'Menata struktur lagu, dinamika ritme, variasi chord, dan pengantar komposisi musik.',
    lessons: [
      {
        id: 'ma-structure',
        title: 'Understanding Song Structures',
        level: 'Intermediate',
        objectives: [
          'Mengenali bagian standar lagu (Intro, Verse, Pre-Chorus, Chorus, Bridge, Outro).',
          'Mengatur alur energi dan dinamika antar bagian lagu.',
        ],
        explanation:
          'Struktur lagu membantu pendengar mengikuti perjalanan cerita dan emosi. Verse bertugas membangun cerita dengan dinamika lebih tenang, Chorus menjadi puncak emosi yang mudah diingat, dan Bridge memberi warna kontras sebelum kembali ke Chorus akhir.',
        example:
          'Struktur populer: Intro - Verse 1 - Chorus - Verse 2 - Chorus - Bridge - Chorus - Outro.',
        diagram: '[Intro] -> [Verse (Tenang)] -> [Chorus (Puncak)] -> [Bridge (Kontras)] -> [Outro]',
        relatedIds: ['ma-rhythm-arr', 'ma-chord-arr'],
      },
      {
        id: 'ma-rhythm-arr',
        title: 'Rhythm & Chord Arrangement',
        level: 'Intermediate',
        objectives: [
          'Membedakan tekstur ritme antara Verse dan Chorus.',
          'Menggunakan inversi atau voicing chord berbeda agar aransemen tidak monoton.',
        ],
        explanation:
          'Aransemen yang baik menciptakan ruang bagi setiap instrumen. Anda bisa menggunakan fingerstyle atau palm muting di Verse, lalu membuka strumming penuh di Chorus. Mengganti C biasa menjadi Cadd9 juga memperkaya warna harmoni.',
        example:
          'Progresi G - D/F# - Em7 - Cadd9 terdengar jauh lebih mengalir daripada G - D - Em - C biasa.',
        diagram: 'Verse: Fingerstyle / Palm Mute  ===>  Chorus: Open Strumming + Voicing Extensions',
        relatedIds: ['ma-comp', 'cp-seventh'],
      },
      {
        id: 'ma-comp',
        title: 'Introduction to Musical Composition',
        level: 'Advanced',
        objectives: [
          'Menggabungkan melodi utama, progresi chord, dan ritme menjadi ide lagu utuh.',
          'Mengembangkan satu motif pendek menjadi tema musikal.',
        ],
        explanation:
          'Komposisi dimulai dari satu ide kecil—bisa berupa progresi 4 chord, riff gitar, atau melodi vokal. Kembangkan ide tersebut dengan menjaga keseimbangan antara pengulangan (agar mudah diingat) dan variasi (agar tidak membosankan).',
        example:
          'Rekam progresi 4 bar dengan ponsel Anda, lalu senandungkan melodi sederhana di atasnya untuk mencari tema utama.',
        diagram: 'Ide Motif -> Pengembangan Ritme & Harmoni -> Struktur Lagu Utuh',
        relatedIds: ['ma-structure', 'gt-improv'],
      },
    ],
  },
];
