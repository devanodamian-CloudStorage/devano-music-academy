import type { TheoryVisualType } from './theoryTypes'

export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced'

export interface LearnLesson {
  id: string
  categoryId: string
  title: string
  subtitle: string
  level: DifficultyLevel
  objectives: string[]
  explanation: string[]
  formulaOrKeyPoints: string[]
  practicalExample: {
    title: string
    description: string
    notesLabel?: string
    sampleMidis?: number[]
    playAsChord?: boolean
  }
  visualType?: TheoryVisualType
  visualCaption?: string
  showPartsDiagram?: boolean
  showTuningReference?: boolean
  chordIds?: string[]
  guitarApplication: string
  relatedIds: string[]
}

export interface LearnCategory {
  id: string
  code: string
  title: string
  subtitle: string
  description: string
  levelRange: string
  lessons: LearnLesson[]
}

export const LEARN_CATEGORIES_A_TO_C: LearnCategory[] = [
  {
    id: 'guitar-fundamentals',
    code: 'A',
    title: 'Guitar Fundamentals',
    subtitle: 'Fondasi Instrumen, Anatomi, Tuning, & Posisi Dasar',
    description:
      'Langkah pertama yang wajib dipahami oleh siapa pun yang ingin mulai bermain gitar dengan postur yang sehat, nada yang akurat, dan teknik dasar yang bersih.',
    levelRange: 'Beginner',
    lessons: [
      {
        id: 'introduction-to-guitar',
        categoryId: 'guitar-fundamentals',
        title: 'Introduction to Guitar',
        subtitle: 'Mengenal Pengertian, Sejarah Singkat, & Jenis-Jenis Gitar',
        level: 'Beginner',
        objectives: [
          'Memahami bagaimana gitar menghasilkan bunyi sebagai instrumen berdawai (chordophone).',
          'Mengenal evolusi gitar dari instrumen kuno hingga gitar akustik & elektrik modern.',
          'Membedakan karakter gitar klasik (nilon), akustik steel-string, dan gitar elektrik.',
        ],
        explanation: [
          'Gitar adalah instrumen musik petik berdawai (chordophone) yang umumnya memiliki enam senar. Bunyinya dihasilkan dari getaran senar yang merambat melalui bridge menuju ruang resonansi kayu pada gitar akustik, atau ditangkap oleh pickup magnetik dan diperkuat melalui amplifier pada gitar elektrik.',
          'Secara historis, gitar modern berakar dari instrumen kuno seperti lute dan vihuela, lalu disempurnakan struktur bodinya oleh Antonio de Torres pada abad ke-19 di Spanyol. Di abad ke-20, lahirlah gitar bersenar baja (steel-string) serta gitar elektrik solid-body yang merevolusi musik pop, blues, rock, dan jazz.',
          'Memilih jenis gitar sesuai kebutuhan sangat membantu proses belajar: gitar klasik bersenar nilon terasa lebih empuk di jari pemula dengan suara hangat; gitar steel-string menghasilkan proyeksi lantang untuk strumming dan fingerstyle; sedangkan gitar elektrik menawarkan fleksibilitas tone melalui pickup dan efek.',
        ],
        formulaOrKeyPoints: [
          'Classical Guitar: Senar nilon, neck lebar, karakter lembut dan hangat.',
          'Steel-String Acoustic: Senar baja, suara jernih & lantang, populer untuk pop/folk.',
          'Electric Guitar: Menggunakan pickup (Single-Coil / Humbucker) dan amplifier.',
        ],
        practicalExample: {
          title: 'Dengarkan Karakter Nada Dasar Gitar (E2 - E4)',
          description:
            'Petikan senar terbuka menunjukkan rentang resonansi gitar standar dari nada rendah ke tinggi.',
          notesLabel: 'E2 · A2 · D3 · G3 · B3 · E4',
          sampleMidis: [40, 45, 50, 55, 59, 64],
        },
        guitarApplication:
          'Sebelum berlatih chord, petik satu per satu senar terbuka gitarmu dan perhatikan perbedaan warna suara ketika dipetik dekat bridge (lebih tajam) vs dekat soundhole/neck (lebih hangat).',
        relatedIds: ['guitar-anatomy', 'guitar-tuning', 'basic-playing-positions'],
      },
      {
        id: 'guitar-anatomy',
        categoryId: 'guitar-fundamentals',
        title: 'Guitar Anatomy',
        subtitle: 'Mengenal Bagian-Bagian Gitar dan Fungsinya',
        level: 'Beginner',
        objectives: [
          'Mengidentifikasi seluruh komponen utama gitar dari headstock hingga bridge.',
          'Memahami fungsi mekanis dan akustik masing-masing bagian gitar.',
        ],
        explanation: [
          'Gitar terbagi menjadi tiga zona besar: Headstock (kepala), Neck (leher), dan Body (badan). Di headstock terdapat Tuning Pegs (machine heads) untuk mengatur ketegangan senar agar nadanya tepat.',
          'Di batas antara headstock dan fretboard terdapat Nut yang menjaga jarak dan tinggi senar. Sepanjang permukaan neck terdapat Fretboard dengan bilah logam bernama Fret Wire—menekan senar tepat di belakang kawat fret akan memendekkan panjang getar senar sehingga menghasilkan nada yang lebih tinggi.',
          'Di bagian dalam neck terdapat batang pengatur kelurusan bernama Truss Rod. Sementara pada body terdapat Soundhole (akustik) atau Pickups & kontrol Volume/Tone (elektrik), serta Bridge dan Saddle yang meneruskan getaran senar ke badan gitar.',
        ],
        formulaOrKeyPoints: [
          'Headstock & Tuning Pegs -> Menyetel ketegangan dan tinggi-rendah pitch senar.',
          'Nut & Fret Wires -> Menentukan titik awal getar senar dan pembagian interval fret.',
          'Soundhole / Pickups -> Proyeksi resonansi akustik atau penangkap sinyal elektrik.',
          'Bridge & Saddle -> Jangkar senar sekaligus penghantar getaran ke body gitar.',
        ],
        practicalExample: {
          title: 'Eksplorasi Resonansi Fretboard',
          description:
            'Memendekkan panjang senar tepat setengahnya di Fret 12 menghasilkan nada tepat 1 oktaf lebih tinggi.',
          notesLabel: 'E2 (Open) -> E3 (Fret 12)',
          sampleMidis: [40, 52],
        },
        showPartsDiagram: true,
        guitarApplication:
          'Kenali setiap bagian di gitarmu sendiri sebelum menyetem atau mengganti senar, terutama letak tuning pegs dan posisi belakang fret wire tempat jari menekan.',
        relatedIds: ['introduction-to-guitar', 'guitar-tuning', 'basic-guitar-techniques'],
      },
      {
        id: 'guitar-tuning',
        categoryId: 'guitar-fundamentals',
        title: 'Guitar Tuning',
        subtitle: 'Standard Tuning (E-A-D-G-B-E) dan Cara Menyetem Akurat',
        level: 'Beginner',
        objectives: [
          'Menghafal urutan nada Standard Tuning dari Senar 6 hingga Senar 1.',
          'Mampu menyetem gitar menggunakan referensi nada digital, tuner, maupun metode fret ke-5.',
        ],
        explanation: [
          'Menyetem gitar adalah langkah wajib sebelum bermain. Pada Standard Tuning (acuan A4 = 440 Hz), keenam senar dari yang paling tebal (Senar 6) sampai paling tipis (Senar 1) disetem ke nada: E2 - A2 - D3 - G3 - B3 - E4.',
          'Sebagian besar pasangan senar gitar berjarak 5 semitone (Perfect 4th), kecuali jarak antara Senar 3 (G) dan Senar 2 (B) yang berjarak 4 semitone (Major 3rd). Karena itu dalam penyeteman manual (5th-fret method), Senar 6 fret 5 disamakan dengan Senar 5 open, Senar 5 fret 5 dengan Senar 4 open, Senar 4 fret 5 dengan Senar 3 open, tetapi Senar 3 fret 4 disamakan dengan Senar 2 open, lalu Senar 2 fret 5 dengan Senar 1 open.',
        ],
        formulaOrKeyPoints: [
          'Senar 6 (Paling Tebal): E2 | Senar 5: A2 | Senar 4: D3',
          'Senar 3: G3 | Senar 2: B3 | Senar 1 (Paling Tipis): E4',
          'Tips mekanis: Selalu putar naik dari nada rendah menuju nada target (tune up) agar senar stabil.',
        ],
        practicalExample: {
          title: 'Referensi Audio Standard Tuning',
          description:
            'Klik setiap tombol senar di bawah ini untuk mendengar nada standar dan menyamakannya dengan gitarmu.',
          notesLabel: 'E2 - A2 - D3 - G3 - B3 - E4',
          sampleMidis: [40, 45, 50, 55, 59, 64],
        },
        showTuningReference: true,
        guitarApplication:
          'Biasakan menyetem ulang setiap kali mulai berlatih, karena perubahan suhu ruangan dan tarikan strumming dapat menggeser ketegangan senar.',
        relatedIds: ['guitar-anatomy', 'basic-playing-positions', 'musical-notes'],
      },
      {
        id: 'basic-playing-positions',
        categoryId: 'guitar-fundamentals',
        title: 'Basic Playing Positions',
        subtitle: 'Postur Tubuh, Penomoran Jari (1-2-3-4), dan Titik Tekan Fret',
        level: 'Beginner',
        objectives: [
          'Menerapkan postur duduk dan posisi lengan yang rileks serta bebas pegal.',
          'Memahami penomoran jari tangan kiri (1-2-3-4) dan cara menekan senar tanpa fret buzz.',
        ],
        explanation: [
          'Pada posisi duduk kasual, letakkan lekukan body gitar di paha kanan dengan posisi gitar tegak menempel nyaman ke tubuh—hindari memiringkan gitar ke atas agar punggung dan leher tidak membungkuk. Pada posisi klasik (biasa memakai footstool), gitar bertumpu di paha kiri dengan neck sedikit terangkat sekitar 45 derajat.',
          'Untuk tangan kiri (fretting hand), jari diberi nomor: 1 (Telunjuk), 2 (Tengah), 3 (Manis), 4 (Kelingking). Ibu jari bertumpu di bagian tengah belakang neck, bukan menjepit dari atas secara tegang.',
          'Tekan senar menggunakan ujung jari (fingertip) yang melengkung tepat di belakang kawat fret (bukan tepat di atas kawat besi dan bukan di tengah ruang fret yang jauh dari kawat). Lengkungan ini mencegah jarimu menyentuh senar di bawahnya.',
        ],
        formulaOrKeyPoints: [
          'Jari 1 = Telunjuk · Jari 2 = Tengah · Jari 3 = Manis · Jari 4 = Kelingking.',
          'Tekan tepat di belakang fret wire untuk suara jernih tanpa dengungan (fret buzz).',
          'Bahu rileks, pergelangan tangan tidak tertekuk ekstrem.',
        ],
        practicalExample: {
          title: 'Latihan Kromatik 1-2-3-4',
          description:
            'Bunyikan 4 nada berurutan di senar 1 (Fret 5-6-7-8) menggunakan jari 1-2-3-4 secara bersih.',
          notesLabel: 'A4 · A#4 · B4 · C5',
          sampleMidis: [69, 70, 71, 72],
        },
        guitarApplication:
          'Mulailah latihan 1-2-3-4 di fret 5–8 karena jarak antar fret lebih rapat dibanding fret 1–4, sehingga tangan pemula lebih cepat beradaptasi.',
        relatedIds: ['guitar-tuning', 'basic-guitar-techniques', 'basic-guitar-chords'],
      },
      {
        id: 'basic-guitar-techniques',
        categoryId: 'guitar-fundamentals',
        title: 'Basic Guitar Techniques',
        subtitle: 'Teknik Memetik, Koordinasi Tangan, & Membaca Diagram Chord',
        level: 'Beginner',
        objectives: [
          'Menguasai cara memegang pick dan dasar memetik dengan jari.',
          'Melatih sinkronisasi tangan kiri dan kanan lewat latihan koordinasi.',
          'Membaca diagram chord (senar, fret, simbol X, O, dan nomor jari) dengan lancar.',
        ],
        explanation: [
          'Saat menggunakan pick (plektrum), jepit pick secara rileks di antara sisi samping jari telunjuk dan bantalan ibu jari dengan ujung pick menonjol 3–5 mm. Gerakkan petikan dari pergelangan tangan yang lentur. Jika memetik dengan jari, ibu jari (p) bertugas pada senar bass 6-5-4, sementara jari i, m, a pada senar 3, 2, 1.',
          'Untuk membaca diagram chord: garis vertikal dari kiri ke kanan mewakili Senar 6 (Low E) hingga Senar 1 (High e). Garis horizontal mewakili fret. Simbol "O" di atas nut berarti senar dimainkan terbuka (open), simbol "X" berarti tidak boleh berbunyi (muted), dan titik bernomor menunjukkan posisi jari.',
        ],
        formulaOrKeyPoints: [
          'Diagram Chord: Kiri = Senar 6 (E tebal) | Kanan = Senar 1 (e tipis).',
          'O = Open String | X = Muted String | Angka = Jari 1-4.',
          'Sinkronisasi: Jari kiri menekan dulu sepersekian detik sebelum tangan kanan memetik.',
        ],
        practicalExample: {
          title: 'Membaca & Memetik Chord Em (0-2-2-0-0-0)',
          description:
            'Chord E Minor memanfaatkan 4 senar terbuka dan 2 jari di fret 2, menghasilkan suara penuh.',
          notesLabel: 'E2 · B2 · E3 · G3 · B3 · E4',
          sampleMidis: [40, 47, 52, 55, 59, 64],
          playAsChord: true,
        },
        chordIds: ['e-minor', 'c-major'],
        guitarApplication:
          'Latih membaca diagram pada halaman Chord Library lalu uji pendengaranmu di Interactive Fretboard.',
        relatedIds: ['basic-playing-positions', 'basic-guitar-chords', 'strumming'],
      },
    ],
  },
  {
    id: 'music-theory',
    code: 'B',
    title: 'Music Theory',
    subtitle: 'Bahasa Universal Nada, Interval, Tangga Nada, Ritme & Harmoni',
    description:
      'Memahami cara kerja musik di balik senar gitar: 12 nada kromatik, interval, skala, tanda mula, birama, ritme, hingga relasi melodi dan harmoni.',
    levelRange: 'Beginner – Intermediate',
    lessons: [
      {
        id: 'musical-notes',
        categoryId: 'music-theory',
        title: 'Musical Notes',
        subtitle: '12 Nada Kromatik, Natural Notes, Sharp (#), Flat (b), & Enharmonic',
        level: 'Beginner',
        objectives: [
          'Memahami 12 nada dalam satu oktaf sistem musik Barat.',
          'Membedakan Natural Notes (A-G) dan tanda aksidental Sharp (#) & Flat (b).',
          'Memahami konsep Enharmonic Notes (seperti C# = Db).',
        ],
        explanation: [
          'Seluruh musik Barat modern dibangun dari 12 nada berjarak sama dalam satu oktaf sebelum berulang kembali: 7 Natural Notes (C, D, E, F, G, A, B) dan 5 nada kromatik di antaranya.',
          'Tanda Sharp (#) menaikkan nada sebesar 1 semitone (1 fret lebih tinggi ke arah bridge), sedangkan Flat (b) menurunkan nada sebesar 1 semitone (1 fret ke arah nut).',
          'Penting diingat: di antara E–F dan B–C tidak terdapat nada sisipan—jarak keduanya sudah tepat 1 semitone! Sementara Enharmonic adalah dua nama berbeda untuk bunyi pitch yang persis sama, misalnya C# = Db atau F# = Gb.',
        ],
        formulaOrKeyPoints: [
          '12 Nada: C - C#/Db - D - D#/Eb - E - F - F#/Gb - G - G#/Ab - A - A#/Bb - B',
          'Pasangan natural tanpa jarak kromatik: E–F (1 fret) dan B–C (1 fret).',
          'Sharp (#) = +1 fret | Flat (b) = -1 fret.',
        ],
        practicalExample: {
          title: 'Urutan 12 Nada Kromatik Satu Oktaf',
          description: 'Dengarkan pergerakan naik 12 langkah setengah nada dari C4 menuju C5.',
          notesLabel: 'C4 -> C5 (12 Semitones)',
          sampleMidis: [60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72],
        },
        visualType: 'chromatic',
        visualCaption: 'Susunan 12 nada dalam satu oktaf beserta posisi natural dan tanda kromatik.',
        guitarApplication:
          'Pada Senar 5 (open A): A (0) -> B (2) -> C (3) -> D (5) -> E (7) -> F (8) -> G (10) -> A (12). Perhatikan loncatan 1 fret di B–C dan E–F.',
        relatedIds: ['musical-intervals', 'guitar-tuning', 'major-and-minor-scales'],
      },
      {
        id: 'musical-intervals',
        categoryId: 'music-theory',
        title: 'Musical Intervals',
        subtitle: 'Jarak Antar Nada, Semitone (Half Step), dan Whole Tone (Whole Step)',
        level: 'Beginner',
        objectives: [
          'Memahami pengertian interval sebagai jarak tinggi-rendah antara dua nada.',
          'Membedakan Semitone (1 fret) dan Whole Tone (2 fret).',
          'Mengenal nama-nama interval dasar dari Unison hingga Octave.',
        ],
        explanation: [
          'Interval adalah jarak pitch antara dua nada, baik dimainkan berurutan (melodic interval) maupun serempak (harmonic interval). Satuan jarak terkecilnya adalah Semitone (Half Step), yang pada gitar setara persis dengan 1 fret. Dua semitone membentuk Whole Tone (Whole Step / 2 fret).',
          'Dari nada dasar (Root), jarak semitone membentuk kualitas interval: Minor 2nd (1), Major 2nd (2), Minor 3rd (3), Major 3rd (4), Perfect 4th (5), Tritone (6), Perfect 5th (7), Minor 6th (8), Major 6th (9), Minor 7th (10), Major 7th (11), dan Octave (12).',
        ],
        formulaOrKeyPoints: [
          '1 Semitone (H) = 1 Fret | 1 Whole Tone (W) = 2 Fret.',
          'Minor 3rd = 3 semitones | Major 3rd = 4 semitones (penentu sifat Minor vs Major).',
          'Perfect 5th = 7 semitones (fondasi Power Chord di gitar).',
        ],
        practicalExample: {
          title: 'Interval Perfect 5th (C4 -> G4)',
          description: 'Jarak 7 semitone antara C dan G terdengar kokoh dan stabil.',
          notesLabel: 'C4 -> G4 (7 Semitones)',
          sampleMidis: [60, 67],
        },
        visualType: 'interval',
        visualCaption: 'Pemetaan jarak Semitone (1 fret) dan Whole Tone (2 fret) antar nada.',
        guitarApplication:
          'Bentuk Power Chord seperti C5 (Senar 5 fret 3 & Senar 4 fret 5) adalah penerapan langsung interval Perfect 5th.',
        relatedIds: ['musical-notes', 'major-and-minor-scales', 'basic-guitar-chords'],
      },
      {
        id: 'major-and-minor-scales',
        categoryId: 'music-theory',
        title: 'Major and Minor Scales',
        subtitle: 'Membedakan Karakter Tangga Nada Mayor dan Minor Alami',
        level: 'Beginner',
        objectives: [
          'Menghafal rumus W dan H pembentuk Major Scale dan Natural Minor Scale.',
          'Memahami konsep Relative Minor (contohnya C Major dan A Minor).',
        ],
        explanation: [
          'Tangga nada (scale) adalah urutan nada berjenjang yang menjadi sumber melodi dan chord dalam sebuah lagu. Dua tangga nada paling dasar adalah Major Scale yang cerah/stabil dan Natural Minor Scale yang emosional/melankolis.',
          'Setiap Major Scale memiliki pasangan Relative Minor yang menggunakan kumpulan nada yang persis sama, hanya dimulai dari nada ke-6. Misalnya C Major (C-D-E-F-G-A-B) dan A Natural Minor (A-B-C-D-E-F-G).',
        ],
        formulaOrKeyPoints: [
          'Major Scale: W - W - H - W - W - W - H (1 - 2 - 3 - 4 - 5 - 6 - 7)',
          'Natural Minor Scale: W - H - W - W - H - W - W (1 - 2 - b3 - 4 - 5 - b6 - b7)',
        ],
        practicalExample: {
          title: 'Dengarkan Tangga Nada C Major (C4 - C5)',
          description: 'Pola W-W-H-W-W-W-H menghasilkan tangga nada diatonik mayor yang familiar.',
          notesLabel: 'C · D · E · F · G · A · B · C',
          sampleMidis: [60, 62, 64, 65, 67, 69, 71, 72],
        },
        visualType: 'scale',
        visualCaption: 'Perbandingan pola langkah Whole (W) dan Half (H) pembentuk scale.',
        guitarApplication:
          'Coba mainkan Scale Explorer pada A Minor dan C Major untuk melihat bagaimana keduanya berbagi titik nada yang sama di fretboard.',
        relatedIds: ['musical-intervals', 'key-signatures', 'major-scale'],
      },
      {
        id: 'key-signatures',
        categoryId: 'music-theory',
        title: 'Key Signatures',
        subtitle: 'Tanda Mula, Circle of Fifths, dan Menentukan Kunci Lagu',
        level: 'Intermediate',
        objectives: [
          'Memahami fungsi Key Signature sebagai penanda kunci dasar suatu karya.',
          'Membaca urutan penambahan sharp (#) dan flat (b) lewat Circle of Fifths.',
        ],
        explanation: [
          'Key signature adalah kumpulan tanda sharp (#) atau flat (b) di awal garis paranada yang menunjukkan tangga nada mana yang sedang dipakai. Contohnya, kunci G Major memiliki 1 sharp (F#), sehingga setiap nada F dalam lagu tersebut otomatis dimainkan sebagai F#.',
          'Circle of Fifths menyusun ke-12 kunci dalam lingkaran: bergerak searah jarum jam naik satu Perfect 5th menambah 1 sharp (C -> G -> D -> A -> E -> B), sedangkan bergerak berlawanan arah naik satu Perfect 4th menambah 1 flat (C -> F -> Bb -> Eb).',
        ],
        formulaOrKeyPoints: [
          'Urutan Sharp (#): F - C - G - D - A - E - B',
          'Urutan Flat (b): B - E - A - D - G - C - F',
          'C Major / A Minor = 0 sharp/flat | G Major / E Minor = 1# (F#) | F Major / D Minor = 1b (Bb).',
        ],
        practicalExample: {
          title: 'Gerakan Root Circle of Fifths (C -> G -> D -> A)',
          description: 'Setiap langkah melompat sejauh Perfect 5th (+7 semitone).',
          notesLabel: 'C · G · D · A',
          sampleMidis: [48, 55, 50, 57],
        },
        visualType: 'circle-fifths',
        visualCaption: 'Circle of Fifths memetakan kedekatan antar kunci dan jumlah tanda mula.',
        guitarApplication:
          'Mengetahui Key Signature sebuah lagu langsung memberitahu kamu chord diatonik apa saja yang dipakai dan scale apa yang cocok untuk solo.',
        relatedIds: ['major-and-minor-scales', 'chord-progressions', 'time-signatures'],
      },
      {
        id: 'time-signatures',
        categoryId: 'music-theory',
        title: 'Time Signatures',
        subtitle: 'Memahami Birama (4/4, 3/4, 6/8) dan Sistem Notasi Musik',
        level: 'Beginner',
        objectives: [
          'Membaca arti angka atas dan angka bawah pada tanda birama (Time Signature).',
          'Membedakan feel birama 4/4, 3/4 (waltz), dan 6/8.',
          'Mengenal perbedaan Notasi Balok (Staff) dan Guitar Tablature (TAB).',
        ],
        explanation: [
          'Time signature terdiri dari dua angka bertumpuk di awal partitur. Angka atas menyatakan berapa jumlah ketukan dalam satu bar (birama), sedangkan angka bawah menyatakan jenis nilai not yang dihitung sebagai satu ketukan (4 = quarter note, 8 = eighth note).',
          'Birama 4/4 adalah standar paling umum di pop/rock (hitungan 1-2-3-4). Birama 3/4 memberi ayunan waltz (1-2-3, 1-2-3). Sementara 6/8 memiliki dua ayunan besar berisi tiga ketukan cepat (1-2-3, 4-5-6) yang sangat populer untuk lagu balada epik.',
          'Dalam pembacaan notasi, Guitar TAB menampilkan 6 garis senar dengan angka fret, sedangkan Notasi Balok menampilkan 5 garis paranada untuk tinggi nada dan durasi ritmisnya.',
        ],
        formulaOrKeyPoints: [
          '4/4 = 4 ketukan quarter note per bar (Common Time).',
          '3/4 = 3 ketukan quarter note per bar (Waltz feel).',
          '6/8 = 6 ketukan eighth note per bar (ayunan 2 kelompok × 3).',
        ],
        practicalExample: {
          title: 'Pulsa Empat Ketukan (Birama 4/4)',
          description: 'Dengarkan denyut teratur 4 ketukan dalam satu bar.',
          notesLabel: 'Beat 1 · 2 · 3 · 4',
          sampleMidis: [52, 52, 52, 52],
        },
        visualType: 'notation',
        visualCaption: 'Perbandingan garis paranada notasi balok (Staff) dan 6 garis senar Guitar TAB.',
        guitarApplication:
          'Gunakan Digital Metronome di halaman Tools dan ubah birama antara 4/4, 3/4, dan 6/8 untuk merasakan perbedaan aksen ketukan 1-nya.',
        relatedIds: ['rhythm', 'melody-and-harmony', 'strumming'],
      },
      {
        id: 'rhythm',
        categoryId: 'music-theory',
        title: 'Rhythm',
        subtitle: 'Durasi Nada, Subdivisi Ketukan, Tempo (BPM), & Sinkopasi',
        level: 'Beginner',
        objectives: [
          'Menguasai subdivisi dasar ritme: whole, half, quarter, dan eighth note.',
          'Memahami hubungan Tempo (BPM) dengan ketepatan alur lagu.',
        ],
        explanation: [
          'Ritme adalah pola panjang-pendek bunyi dan tanda diam yang disusun di atas ketukan dasar (beat). Satu Whole Note bernilai 4 ketukan di birama 4/4, Half Note bernilai 2 ketukan, Quarter Note bernilai 1 ketukan, dan Eighth Note bernilai setengah ketukan (dihitung "1-dan-2-dan-3-dan-4-dan").',
          'Tempo mengatur seberapa cepat denyut ketukan berjalan, diukur dalam BPM (Beats Per Minute)—misalnya 60 BPM = 1 ketukan tiap detik. Memberikan penekanan di antara ketukan utama (off-beat) disebut Syncopation, yang membuat groove gitar terasa hidup.',
        ],
        formulaOrKeyPoints: [
          '1 Whole (4 ketuk) = 2 Half (2 ketuk) = 4 Quarter (1 ketuk) = 8 Eighth (1/2 ketuk).',
          '60 BPM = 1 beat/detik | 120 BPM = 2 beats/detik.',
          'Syncopation: aksen pada upbeat ("&") untuk groove yang dinamis.',
        ],
        practicalExample: {
          title: 'Contoh Pulsa Subdivisi Ritme',
          description: 'Empat ketukan mantap diikuti subdivisi yang menjaga kestabilan tempo.',
          notesLabel: '1 · 2 · 3 · 4',
          sampleMidis: [60, 62, 64, 65],
        },
        visualType: 'rhythm',
        visualCaption: 'Pembagian satu bar 4/4 menjadi Beat 1-4 dan subdivisi upbeat (&).',
        guitarApplication:
          'Berlatihlah strumming dengan Digital Metronome mulai 65 BPM sambil mengucapkan "1 dan 2 dan 3 dan 4 dan" dengan suara lantang.',
        relatedIds: ['time-signatures', 'strumming', 'rhythm-arrangement'],
      },
      {
        id: 'melody-and-harmony',
        categoryId: 'music-theory',
        title: 'Melody and Harmony',
        subtitle: 'Dimensi Horizontal & Vertikal Musik, Dinamika, dan Timbre',
        level: 'Beginner',
        objectives: [
          'Membedakan peran Melodi (horizontal) dan Harmoni (vertikal).',
          'Memahami bagaimana Dinamika (keras-lembut) dan Timbre (warna suara) memperkaya musik.',
        ],
        explanation: [
          'Melodi adalah rangkaian nada tunggal yang bergerak naik atau turun dari waktu ke waktu—bagian yang paling mudah dinyanyikan pendengar. Harmoni adalah gabungan dua nada atau lebih secara serempak (membentuk chord) yang menopang dan memberi warna emosi pada melodi tersebut.',
          'Agar melodi dan harmoni terasa hidup, musisi memadukan Dinamika (dari pp/sangat lembut hingga ff/sangat keras, termasuk crescendo dan decrescendo) serta Timbre (warna suara unik instrumen akibat komposisi overtone-nya).',
        ],
        formulaOrKeyPoints: [
          'Melodi = Rangkaian nada tunggal berurutan (Stepwise / Leap).',
          'Harmoni = Kombinasi nada simultan (Konsonan vs Disonan).',
          'Dinamika = pp < p < mp < mf < f < ff | Timbre = Warna tone instrumen.',
        ],
        practicalExample: {
          title: 'Kontur Melodi Naik-Turun di C Major',
          description: 'Frasa C - D - E - G - E menunjukkan gerak melodi melangkah dan melompat.',
          notesLabel: 'C4 · D4 · E4 · G4 · E4',
          sampleMidis: [60, 62, 64, 67, 64],
        },
        visualType: 'melody',
        visualCaption: 'Kontur pergerakan melodi yang bergerak naik menuju puncak lalu turun seimbang.',
        guitarApplication:
          'Mainkan chord C sebagai harmoni dengan petikan lembut (piano) lalu petik melodi di senar 1 dan 2 dengan lebih tegas untuk menonjolkan garis melodi.',
        relatedIds: ['rhythm', 'basic-guitar-chords', 'chord-progressions'],
      },
    ],
  },
  {
    id: 'chords-progressions',
    code: 'C',
    title: 'Chords and Progressions',
    subtitle: 'Arsitektur Chord, Voicing Gitar, dan Alur Progresi Harmonis',
    description:
      'Menguasai pembentukan triad, kualitas chord Major, Minor, Seventh, Suspended, Barre Chords, hingga cara merangkai chord menjadi progresi lagu yang memikat.',
    levelRange: 'Beginner – Intermediate',
    lessons: [
      {
        id: 'basic-guitar-chords',
        categoryId: 'chords-progressions',
        title: 'Basic Guitar Chords',
        subtitle: 'Pengertian Chord, Triad (1-3-5), dan Open Chords Pertama',
        level: 'Beginner',
        objectives: [
          'Memahami bahwa chord dibentuk dengan menumpuk interval ke-3 dari nada Root.',
          'Menguasai empat open chord paling penting untuk pemula: C, G, Am, dan Em.',
        ],
        explanation: [
          'Chord (akor) adalah gabungan minimal tiga nada berbeda yang dibunyikan bersamaan. Susunan tiga nada paling dasar disebut Triad, yang terdiri dari Root (1), nada ke-3 (3rd), dan nada ke-5 (5th).',
          'Pada gitar, meskipun Anda menggenjreng 5 atau 6 senar, nada-nada yang berbunyi hanyalah pengulangan dari ketiga nada inti triad tersebut di oktaf berbeda.',
        ],
        formulaOrKeyPoints: [
          'Triad = Root (1) + Nada ke-3 (3rd) + Nada ke-5 (5th).',
          'Open Chords pemula: C, G, Am, Em — dapat langsung mengiringi ratusan lagu populer.',
          'Jaga lengkungan jari kiri agar senar terbuka di sebelahnya tidak teredam.',
        ],
        practicalExample: {
          title: 'Dengarkan Akor C Major Triad (C - E - G)',
          description: 'Tiga nada yang menyatu membentuk bunyi akor yang utuh.',
          notesLabel: 'C4 + E4 + G4',
          sampleMidis: [60, 64, 67],
          playAsChord: true,
        },
        chordIds: ['c-major', 'g-major', 'a-minor', 'e-minor'],
        guitarApplication:
          'Latih perpindahan C -> G -> Am -> Em masing-masing 4 ketukan dengan tempo lambat terlebih dahulu.',
        relatedIds: ['major-chords', 'minor-chords', 'basic-guitar-techniques'],
      },
      {
        id: 'major-chords',
        categoryId: 'chords-progressions',
        title: 'Major Chords',
        subtitle: 'Formula 1 - 3 - 5 dan Lima Bentuk Dasar CAGED',
        level: 'Beginner',
        objectives: [
          'Memahami konstruksi interval Major Triad: +4 semitone lalu +3 semitone.',
          'Menguasai bentuk open chord C, A, G, E, D serta barre F Major.',
        ],
        explanation: [
          'Major chord dibentuk dari Root (1), Major 3rd (3, berjarak 4 semitone dari Root), dan Perfect 5th (5, berjarak 7 semitone dari Root). Karakter suaranya cerah, kokoh, dan stabil.',
          'Lima open major chord utama pada gitar (C, A, G, E, D) membentuk sistem CAGED yang nantinya bisa digeser naik menggunakan jari telunjuk sebagai barre chord (seperti F Major di fret 1 memakai bentuk E).',
        ],
        formulaOrKeyPoints: [
          'Formula Major Triad: 1 - 3 - 5 (0 - 4 - 7 Semitones).',
          'Contoh: C Major (C-E-G), G Major (G-B-D), D Major (D-F#-A).',
        ],
        practicalExample: {
          title: 'Bunyi Akor G Major (G - B - D)',
          description: 'Akor mayor penuh yang kaya resonansi.',
          notesLabel: 'G3 + B3 + D4',
          sampleMidis: [55, 59, 62],
          playAsChord: true,
        },
        chordIds: ['c-major', 'd-major', 'e-major', 'g-major', 'a-major'],
        guitarApplication:
          'Coba mainkan progresi klasik 3 chord: G - C - D secara bergantian hingga transisinya mulus.',
        relatedIds: ['basic-guitar-chords', 'minor-chords', 'seventh-chords'],
      },
      {
        id: 'minor-chords',
        categoryId: 'chords-progressions',
        title: 'Minor Chords',
        subtitle: 'Formula 1 - b3 - 5 dan Karakter Emosional Minor',
        level: 'Beginner',
        objectives: [
          'Memahami perbedaan tunggal Major vs Minor pada nada ke-3 (3 vs b3).',
          'Memainkan open minor chords (Am, Em, Dm) dan barre minor (Bm, Cm).',
        ],
        explanation: [
          'Minor chord dibangun dari Root (1), Minor 3rd (b3, berjarak 3 semitone), dan Perfect 5th (5, berjarak 7 semitone). Hanya dengan menurunkan nada ke-3 sebanyak 1 semitone (1 fret ke arah nut), nuansa akor langsung berubah dari cerah menjadi melankolis dan mendalam.',
        ],
        formulaOrKeyPoints: [
          'Formula Minor Triad: 1 - b3 - 5 (0 - 3 - 7 Semitones).',
          'Open Minor wajib: Am (A-C-E), Em (E-G-B), Dm (D-F-A).',
          'Mengubah E menjadi Em atau A menjadi Am cukup menurunkan nada ke-3 sebesar 1 fret.',
        ],
        practicalExample: {
          title: 'Bunyi Akor A Minor (A - C - E)',
          description: 'Nada C (b3) memberikan warna emosional khas akor minor.',
          notesLabel: 'A3 + C4 + E4',
          sampleMidis: [57, 60, 64],
          playAsChord: true,
        },
        chordIds: ['a-minor', 'e-minor', 'd-minor', 'b-minor'],
        guitarApplication:
          'Mainkan A Major lalu langsung ubah ke A Minor untuk mendengar langsung kontras satu semitone tersebut.',
        relatedIds: ['major-chords', 'seventh-chords', 'chord-progressions'],
      },
      {
        id: 'seventh-chords',
        categoryId: 'chords-progressions',
        title: 'Seventh Chords',
        subtitle: 'Dominant 7th, Major 7th, dan Minor 7th untuk Warna Harmoni Kaya',
        level: 'Intermediate',
        objectives: [
          'Membedakan rumus dan nuansa tiga keluarga seventh chord utama: Maj7, Dom7, dan Min7.',
          'Memainkan voicing terbuka Cmaj7, Am7, Dm7, dan G7.',
        ],
        explanation: [
          'Seventh chord menambahkan lapisan nada ke-7 di atas triad. Major 7th (1-3-5-7) terdengar dreamy dan elegan seperti musik lo-fi/bossa nova; Dominant 7th (1-3-5-b7) mengandung ketegangan tritone khas blues yang mendorong resolusi; sedangkan Minor 7th (1-b3-5-b7) terdengar hangat, ringan, dan soulful.',
        ],
        formulaOrKeyPoints: [
          'Major 7th (maj7): 1 - 3 - 5 - 7 (contoh: Cmaj7 = C-E-G-B)',
          'Dominant 7th (7): 1 - 3 - 5 - b7 (contoh: G7 = G-B-D-F)',
          'Minor 7th (m7): 1 - b3 - 5 - b7 (contoh: Am7 = A-C-E-G)',
        ],
        practicalExample: {
          title: 'Bunyi Akor Cmaj7 (C - E - G - B)',
          description: 'Tambahan nada B (Major 7th) memberi resonansi modern yang lembut.',
          notesLabel: 'C4 + E4 + G4 + B4',
          sampleMidis: [60, 64, 67, 71],
          playAsChord: true,
        },
        chordIds: ['cmaj7', 'fmaj7', 'am7', 'dm7', 'g7', 'e7'],
        guitarApplication:
          'Latih progresi jazz/R&B klasik: Dm7 -> G7 -> Cmaj7 menggunakan diagram di atas.',
        relatedIds: ['minor-chords', 'chord-progressions', 'chord-arrangement'],
      },
      {
        id: 'chord-progressions',
        categoryId: 'chords-progressions',
        title: 'Chord Progressions',
        subtitle: 'Diatonic Chords, Angka Romawi, & Harmonic Function',
        level: 'Intermediate',
        objectives: [
          'Menemukan 7 chord diatonik yang lahir alami dari satu tangga nada mayor.',
          'Memahami fungsi Tonic (I, vi, iii), Predominant (IV, ii), dan Dominant (V, vii°).',
        ],
        explanation: [
          'Mengapa C, F, G, dan Am selalu terdengar cocok bersama? Karena keempatnya merupakan Diatonic Chords dari tangga nada C Mayor! Jika kita menyusun triad di setiap nada Major Scale, polanya selalu tetap: I (Major), ii (minor), iii (minor), IV (Major), V (Major), vi (minor), vii° (diminished).',
          'Berdasarkan fungsi harmoninya, Tonic (I, iii, vi) terasa seperti "rumah" yang stabil; Predominant (ii, IV) membawa pergerakan menjauh; dan Dominant (V, vii°) menciptakan ketegangan paling kuat untuk pulang kembali ke Tonic.',
        ],
        formulaOrKeyPoints: [
          'Diatonic Major Key: I - ii - iii - IV - V - vi - vii°',
          'Di Kunci C Mayor: C - Dm - Em - F - G - Am - Bdim',
          'Di Kunci G Mayor: G - Am - Bm - C - D - Em - F#dim',
        ],
        practicalExample: {
          title: 'Alur Fungsi Harmonis I -> IV -> V -> I',
          description: 'Tonic (C) -> Predominant (F) -> Dominant (G) -> kembali ke Tonic (C).',
          notesLabel: 'C -> F -> G -> C',
          sampleMidis: [48, 53, 55, 48],
        },
        visualType: 'diatonic',
        visualCaption: 'Keluarga tujuh chord diatonik pada tangga nada mayor beserta fungsi harmonisnya.',
        guitarApplication:
          'Gunakan sistem angka Romawi saat mencatat chord lagu agar kamu bisa memindahkannya (transpose) ke kunci lain dengan mudah.',
        relatedIds: ['common-chord-patterns', 'key-signatures', 'seventh-chords'],
      },
      {
        id: 'common-chord-patterns',
        categoryId: 'chords-progressions',
        title: 'Common Chord Patterns',
        subtitle: 'Pola Progresi Populer, Suspended Chords & Barre Chords',
        level: 'Intermediate',
        objectives: [
          'Menguasai pola progresi abadi seperti I-V-vi-IV, I-vi-IV-V, dan ii-V-I.',
          'Menggunakan Suspended Chords (sus2/sus4) dan Barre Chords sebagai variasi.',
        ],
        explanation: [
          'Sebagian besar lagu modern dibangun di atas pola progresi yang terbukti efektif secara emosional. Misalnya I - V - vi - IV (C - G - Am - F), atau versi emosional yang dimulai dari minor vi - IV - I - V (Am - F - C - G).',
          'Anda juga bisa menyisipkan Suspended Chords (sus2 = 1-2-5, sus4 = 1-4-5) untuk memberi gerak melodi di dalam satu chord, serta memakai Barre Chords (F, Bm, Cm) untuk memainkan pola yang sama di kunci mana pun.',
        ],
        formulaOrKeyPoints: [
          'Pop Anthem: I - V - vi - IV (C - G - Am - F atau G - D - Em - C)',
          'Sentimental Minor Loop: vi - IV - I - V (Am - F - C - G)',
          'Jazz Turnaround: ii7 - V7 - Imaj7 (Dm7 - G7 - Cmaj7)',
        ],
        practicalExample: {
          title: 'Bass Movement I - V - vi - IV (C - G - Am - F)',
          description: 'Progresi paling ikonik dalam sejarah musik pop dan akustik.',
          notesLabel: 'C -> G -> Am -> F',
          sampleMidis: [48, 43, 45, 41],
        },
        chordIds: ['c-major', 'g-major', 'a-minor', 'f-major', 'dsus2', 'dsus4'],
        guitarApplication:
          'Mainkan progresi G - D - Em - C lalu tambahkan variasi Dsus4 -> D -> Dsus2 di bar kedua untuk memperkaya aransemen akustikmu.',
        relatedIds: ['chord-progressions', 'strumming', 'chord-arrangement'],
      },
    ],
  },
]
