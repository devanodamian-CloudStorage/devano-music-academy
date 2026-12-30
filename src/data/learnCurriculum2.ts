import type { LearnCategory } from './learnCurriculum1'

export const LEARN_CATEGORIES_D_TO_F: LearnCategory[] = [
  {
    id: 'scales-modes',
    code: 'D',
    title: 'Scales and Modes',
    subtitle: 'Tangga Nada Esensial untuk Melodi, Solo & Eksplorasi Warna',
    description:
      'Pelajari lima kelompok tangga nada terpenting bagi gitaris dan komposer: Major, Natural/Harmonic/Melodic Minor, Pentatonic, Blues Scale, hingga pengenalan 7 Modal Scales.',
    levelRange: 'Intermediate – Advanced',
    lessons: [
      {
        id: 'major-scale',
        categoryId: 'scales-modes',
        title: 'Major Scale',
        subtitle: 'Tangga Nada Mayor (Ionian) sebagai Acuan Utama Teori Musik',
        level: 'Beginner',
        objectives: [
          'Menguasai pola interval W-W-H-W-W-W-H di kunci apa pun.',
          'Memainkan posisi dasar Major Scale pada fretboard gitar.',
        ],
        explanation: [
          'Major Scale (Ionian) adalah tangga nada 7-nada paling fundamental. Seluruh penamaan interval, rumus chord, hingga modes diukur dengan membandingkannya terhadap Major Scale.',
          'Polanya selalu: Whole - Whole - Half - Whole - Whole - Whole - Half. Karakter suaranya terang, jujur, dan stabil.',
        ],
        formulaOrKeyPoints: [
          'Formula: W - W - H - W - W - W - H (1 - 2 - 3 - 4 - 5 - 6 - 7)',
          'C Major: C - D - E - F - G - A - B | G Major: G - A - B - C - D - E - F#',
        ],
        practicalExample: {
          title: 'C Major Scale Naik Satu Oktaf',
          description: 'Nada-nada natural C hingga C oktaf atas.',
          notesLabel: 'C4 · D4 · E4 · F4 · G4 · A4 · B4 · C5',
          sampleMidis: [60, 62, 64, 65, 67, 69, 71, 72],
        },
        visualType: 'scale',
        visualCaption: 'Pola langkah W dan H membentuk tangga nada Major di seluruh 12 kunci.',
        guitarApplication:
          'Buka Scale Explorer di menu Tools, pilih Root C dan Major Scale, lalu mainkan polanya di posisi fret 7–10 atau senar terbuka.',
        relatedIds: ['natural-minor-scale', 'pentatonic-scale', 'major-and-minor-scales'],
      },
      {
        id: 'natural-minor-scale',
        categoryId: 'scales-modes',
        title: 'Natural Minor Scale',
        subtitle: 'Aeolian Beserta Variasi Harmonic Minor dan Melodic Minor',
        level: 'Intermediate',
        objectives: [
          'Memahami struktur Natural Minor (1 - 2 - b3 - 4 - 5 - b6 - b7).',
          'Mengenal perbedaan Harmonic Minor (7 natural) dan Melodic Minor (6 & 7 natural).',
        ],
        explanation: [
          'Natural Minor Scale (Aeolian) menurunkan nada ke-3, ke-6, dan ke-7 sebesar satu semitone dibanding Major Scale, sehingga memunculkan suasana melankolis dan dramatis.',
          'Dua variasi klasiknya adalah Harmonic Minor (menaikkan nada ke-7 agar chord V menjadi dominan kuat menuju root minor, contohnya E7 ke Am) dan Melodic Minor (menaikkan nada ke-6 dan ke-7 agar transisi melodi terasa lebih halus).',
        ],
        formulaOrKeyPoints: [
          'Natural Minor: 1 - 2 - b3 - 4 - 5 - b6 - b7 (A - B - C - D - E - F - G)',
          'Harmonic Minor: 1 - 2 - b3 - 4 - 5 - b6 - 7 (A - B - C - D - E - F - G#)',
          'Melodic Minor: 1 - 2 - b3 - 4 - 5 - 6 - 7 (A - B - C - D - E - F# - G#)',
        ],
        practicalExample: {
          title: 'A Natural Minor vs A Harmonic Minor',
          description: 'Dengarkan nada G# pada A Harmonic Minor yang menarik kuat ke nada A.',
          notesLabel: 'A3 · B3 · C4 · D4 · E4 · F4 · G#4 · A4',
          sampleMidis: [57, 59, 60, 62, 64, 65, 68, 69],
        },
        visualType: 'scale',
        visualCaption: 'Perbandingan interval tangga nada minor alami dan variasinya.',
        guitarApplication:
          'Latih A Natural Minor di posisi fret 5–8 lalu coba ganti nada G menjadi G# saat berputar di atas chord E7.',
        relatedIds: ['major-scale', 'pentatonic-scale', 'introduction-to-musical-modes'],
      },
      {
        id: 'pentatonic-scale',
        categoryId: 'scales-modes',
        title: 'Pentatonic Scale',
        subtitle: 'Tangga Nada 5-Nada untuk Solo & Melodi Pop, Rock, dan Akustik',
        level: 'Beginner',
        objectives: [
          'Memahami alasan mengapa Pentatonic Scale sangat ramah untuk improvisasi.',
          'Memainkan posisi 1 Minor Pentatonic dan Major Pentatonic di gitar.',
        ],
        explanation: [
          'Pentatonic berarti "lima nada". Minor Pentatonic (1 - b3 - 4 - 5 - b7) menghilangkan nada ke-2 dan ke-6 dari Natural Minor, sedangkan Major Pentatonic (1 - 2 - 3 - 5 - 6) menghilangkan nada ke-4 dan ke-7 dari Major Scale.',
          'Dengan membuang interval semitone yang mudah bentrok dengan chord, hampir setiap nada Pentatonic terdengar merdu dan aman saat digunakan untuk membuat riff maupun solo gitar.',
        ],
        formulaOrKeyPoints: [
          'Minor Pentatonic: 1 - b3 - 4 - 5 - b7 (A Minor Pentatonic: A - C - D - E - G)',
          'Major Pentatonic: 1 - 2 - 3 - 5 - 6 (C Major Pentatonic: C - D - E - G - A)',
        ],
        practicalExample: {
          title: 'A Minor Pentatonic (5 Nada)',
          description: 'Pola lima nada paling populer di dunia gitar.',
          notesLabel: 'A3 · C4 · D4 · E4 · G4 · A4',
          sampleMidis: [57, 60, 62, 64, 67, 69],
        },
        visualType: 'scale',
        visualCaption: 'Pola 5 nada Pentatonic di fretboard gitar.',
        guitarApplication:
          'Hafalkan A Minor Pentatonic Posisi 1 di fret 5–8 (2 nada per senar): Senar 6 (5-8), Senar 5 (5-7), Senar 4 (5-7), Senar 3 (5-7), Senar 2 (5-8), Senar 1 (5-8).',
        relatedIds: ['blues-scale', 'basic-improvisation', 'natural-minor-scale'],
      },
      {
        id: 'blues-scale',
        categoryId: 'scales-modes',
        title: 'Blues Scale',
        subtitle: 'Sentuhan Blue Note (b5) untuk Ekspresi Soulful dan Gritty',
        level: 'Intermediate',
        objectives: [
          'Menambahkan nada Blue Note (b5) ke dalam pola Minor Pentatonic.',
          'Memahami cara menggunakan b5 sebagai passing tone dan target bending/slide.',
        ],
        explanation: [
          'Blues Scale adalah Minor Pentatonic yang ditambah tepat satu nada kromatik yaitu diminished 5th (b5 / #4), yang dijuluki "Blue Note".',
          'Penambahan Blue Note di antara nada ke-4 dan ke-5 menciptakan jalur kromatik 3 nada berturut-turut (4 - b5 - 5) yang memberi karakter blues, rock klasik, dan soul yang sangat ekspresif.',
        ],
        formulaOrKeyPoints: [
          'Blues Scale: 1 - b3 - 4 - b5 (Blue Note) - 5 - b7',
          'A Blues Scale: A - C - D - Eb - E - G',
        ],
        practicalExample: {
          title: 'A Blues Scale dengan Blue Note Eb',
          description: 'Dengarkan gesekan khas D -> Eb -> E.',
          notesLabel: 'A3 · C4 · D4 · Eb4 · E4 · G4 · A4',
          sampleMidis: [57, 60, 62, 63, 64, 67, 69],
        },
        visualType: 'scale',
        visualCaption: 'Posisi Blue Note (b5) terselip di antara nada 4 dan 5.',
        guitarApplication:
          'Pada kotak A Minor Pentatonic fret 5–8, cukup tambahkan fret 6 di Senar 5 (Eb) dan fret 8 di Senar 3 (Eb).',
        relatedIds: ['pentatonic-scale', 'bending', 'basic-improvisation'],
      },
      {
        id: 'introduction-to-musical-modes',
        categoryId: 'scales-modes',
        title: 'Introduction to Musical Modes',
        subtitle: 'Mengenal 7 Warna Emosi: Ionian hingga Locrian',
        level: 'Advanced',
        objectives: [
          'Memahami konsep lahirnya 7 modes dari setiap derajat Major Scale.',
          'Mengenal nada pembeda utama Dorian, Lydian, dan Mixolydian.',
        ],
        explanation: [
          'Modal scales terbentuk ketika kita memainkan kumpulan nada sebuah Major Scale namun menjadikan salah satu dari 7 derajat nadanya sebagai pusat nada (Tonic) yang baru.',
          'Ketujuh modes tersebut adalah: Ionian (Major normal), Dorian (minor dengan nada 6 natural yang hangat/jazzy), Phrygian (eksotis dengan b2), Lydian (cerah dreamy dengan #4), Mixolydian (rock/blues dengan b7), Aeolian (Natural Minor), dan Locrian (gelap dengan b2 & b5).',
        ],
        formulaOrKeyPoints: [
          'Dorian (Mode 2): 1 - 2 - b3 - 4 - 5 - 6 - b7 (minor hangat, khas Santana/funk)',
          'Lydian (Mode 4): 1 - 2 - 3 - #4 - 5 - 6 - 7 (dreamy/sinematik)',
          'Mixolydian (Mode 5): 1 - 2 - 3 - 4 - 5 - 6 - b7 (cocok di atas chord Dominant 7th)',
        ],
        practicalExample: {
          title: 'D Dorian Mode (D - E - F - G - A - B - C - D)',
          description: 'Menggunakan nada putih C Major namun berpusat pada nada dasar D.',
          notesLabel: 'D4 · E4 · F4 · G4 · A4 · B4 · C5 · D5',
          sampleMidis: [62, 64, 65, 67, 69, 71, 72, 74],
        },
        visualType: 'scale',
        visualCaption: 'Ketujuh modes sebagai variasi warna interval dari Major Scale.',
        guitarApplication:
          'Mainkan chord vamp Dm7 secara berulang, lalu eksplorasi skala D Dorian (nada-nada C Major) dengan menekankan nada B natural agar warna Dorian-nya langsung terasa.',
        relatedIds: ['major-scale', 'natural-minor-scale', 'basic-improvisation'],
      },
    ],
  },
  {
    id: 'guitar-techniques',
    code: 'E',
    title: 'Guitar Techniques',
    subtitle: 'Artikulasi, Groove, Legato, Ekspresi & Improvisasi',
    description:
      'Tingkatkan kualitas musikal permainan gitarmu melalui penguasaan strumming yang dinamis, fingerstyle, picking presisi, hammer-on/pull-off, bending, hingga improvisasi dasar.',
    levelRange: 'Beginner – Intermediate',
    lessons: [
      {
        id: 'strumming',
        categoryId: 'guitar-techniques',
        title: 'Strumming',
        subtitle: 'Pola Genjrengan 4/4, Ayunan Pendulum & Dinamika Groove',
        level: 'Beginner',
        objectives: [
          'Menjaga ayunan pergelangan tangan tetap konstan seperti pendulum.',
          'Menguasai pola strumming pop 4/4 (D-D-U-U-D-U) beserta aksen dan muted strum.',
        ],
        explanation: [
          'Strumming yang enak didengar bukan berasal dari kekuatan lengan, melainkan kelenturan pergelangan tangan. Tangan kanan tetap bergerak naik-turun mengikuti ketukan dasar (down pada ketukan utama 1-2-3-4, up pada ketukan "dan") meskipun pada beberapa hitungan pick tidak menyentuh senar.',
          'Tambahkan dinamika dengan memukul senar bass lebih mantap pada ketukan 1 & 3, atau memberi aksen ringan/percussive mute pada ketukan 2 & 4.',
        ],
        formulaOrKeyPoints: [
          'Pola Wajib 4/4: Down - Down - Up - Up - Down - Up (D - D - U - U - D - U)',
          'Downstrum = dari senar bass ke treble | Upstrum = fokus di 3–4 senar bawah.',
          'Kombinasikan dengan palm/hand mute untuk menciptakan groove perkusif.',
        ],
        practicalExample: {
          title: 'Pulsa Strumming 4/4 Stabil',
          description: 'Latih perpindahan chord G - D - Em - C dengan pola D-D-U-U-D-U.',
          notesLabel: 'Beat 1 (D) · 2 (D) & (U) · (3) & (U) · 4 (D) & (U)',
          sampleMidis: [55, 50, 52, 48],
        },
        guitarApplication:
          'Nyalakan Digital Metronome di 75 BPM, pegang chord Em, dan latih gerak pendulum tanpa menghentikan tangan kanan selama 2 menit.',
        relatedIds: ['rhythm', 'fingerstyle', 'common-chord-patterns'],
      },
      {
        id: 'fingerstyle',
        categoryId: 'guitar-techniques',
        title: 'Fingerstyle',
        subtitle: 'Teknik Petikan Jari (p-i-m-a), Arpeggio & Travis Picking',
        level: 'Intermediate',
        objectives: [
          'Memahami pembagian tugas jari tangan kanan (p, i, m, a).',
          'Memainkan pola arpeggio dan alternating bass fingerstyle.',
        ],
        explanation: [
          'Dalam fingerstyle, satu gitar mampu terdengar seperti band lengkap karena ibu jari (p = pulgar) memainkan garis bass pada senar 6, 5, dan 4 secara stabil, sementara telunjuk (i = indice), jari tengah (m = medio), dan jari manis (a = anular) masing-masing memetik senar 3, 2, dan 1.',
          'Pola klasik seperti Arpeggio (memetik nada chord satu per satu berurutan) dan Travis Picking (bass bergantian antar dua senar) melatih kemandirian ibu jari dan kepekaan dinamika tiap jari.',
        ],
        formulaOrKeyPoints: [
          'p (Ibu jari) = Senar 6, 5, 4 | i = Senar 3 | m = Senar 2 | a = Senar 1.',
          'Pola Arpeggio 4/4 klasik: p - i - m - a - m - i.',
          'Biarkan nada-nada chord tetap berdering (let ring) untuk resonansi hangat.',
        ],
        practicalExample: {
          title: 'Arpeggio Akor Cmaj7 (p - i - m - a)',
          description: 'Menguraikan nada C3 - E3 - G3 - B3 - E4 secara berurutan.',
          notesLabel: 'C3 · E3 · G3 · B3 · E4',
          sampleMidis: [48, 52, 55, 59, 64],
        },
        chordIds: ['cmaj7', 'a-minor'],
        guitarApplication:
          'Pegang chord Am lalu mainkan pola p(5) - i(3) - m(2) - a(1) - m(2) - i(3), kemudian pindah ke C dan Fmaj7.',
        relatedIds: ['strumming', 'picking', 'chord-arrangement'],
      },
      {
        id: 'picking',
        categoryId: 'guitar-techniques',
        title: 'Picking',
        subtitle: 'Alternate Picking, String Crossing & Palm Muting',
        level: 'Intermediate',
        objectives: [
          'Menguasai teknik Alternate Picking (Down-Up konsisten).',
          'Mengaplikasikan Palm Muting di atas bridge saddle untuk tone ritmis yang ketat.',
        ],
        explanation: [
          'Alternate picking adalah teknik memetik senar ke bawah (downstroke) dan ke atas (upstroke) secara bergantian tanpa henti. Teknik ini jauh lebih efisien dan cepat dibanding hanya memakai downstroke terus-menerus.',
          'Untuk permainan rhythm rock atau pop modern, padukan picking dengan Palm Muting—meletakkan sisi luar telapak tangan kanan secara ringan tepat di atas bridge saddle agar suara senar terdengar pendek, fokus, dan punchy.',
        ],
        formulaOrKeyPoints: [
          'Strict Alternate Picking: Down - Up - Down - Up (D - U - D - U).',
          'Palm Muting: Tumpukan sisi telapak tangan di atas bridge saddle, bukan terlalu maju ke soundhole.',
        ],
        practicalExample: {
          title: 'Latihan Alternate Picking Kromatik',
          description: 'Empat ketukan merata per nada dengan gerakan pick naik-turun bergantian.',
          notesLabel: 'D · U · D · U',
          sampleMidis: [64, 65, 66, 67],
        },
        guitarApplication:
          'Latih pola 4 petikan per senar dari senar 6 ke senar 1 dengan metronome 80 BPM, lalu cobalah meredam senar 6 menggunakan palm mute.',
        relatedIds: ['hammer-on-and-pull-off', 'basic-guitar-techniques', 'bending'],
      },
      {
        id: 'hammer-on-and-pull-off',
        categoryId: 'guitar-techniques',
        title: 'Hammer-on and Pull-off',
        subtitle: 'Teknik Legato & Slide untuk Frasa Melodi yang Mengalir',
        level: 'Intermediate',
        objectives: [
          'Memahami teknik Hammer-on (mengetuk fret naik) dan Pull-off (menarik senar turun).',
          'Menggabungkan hammer-on, pull-off, dan slide menjadi frasa legato yang mulus.',
        ],
        explanation: [
          'Legato berarti memainkan nada-nada secara tersambung halus tanpa aksen petikan baru di setiap nadanya. Hammer-on (ditulis "h" di TAB, misal 5h7) dilakukan dengan memetik nada pertama lalu mengetukkan jari lain dengan cepat dan tegas ke fret lebih tinggi tanpa memetik ulang.',
          'Pull-off (ditulis "p", misal 7p5) adalah kebalikannya: kedua jari sudah menempel di fretboard, lalu setelah nada tinggi dipetik, jari atas ditarik sedikit ke bawah agar senar kembali bergetar pada nada yang ditahan jari bawah. Anda juga bisa memadukannya dengan Slide (menggeser jari antar fret tanpa melepas tekanan).',
        ],
        formulaOrKeyPoints: [
          'Hammer-on (5h7): Ketukan cepat jari seperti palu kecil tepat di belakang fret.',
          'Pull-off (7p5): Tarik lembut senar sedikit ke bawah, bukan sekadar mengangkat jari.',
          'Legato Slide (5/7): Pertahankan tekanan saat meluncur ke fret target.',
        ],
        practicalExample: {
          title: 'Frasa Legato 5h7p5 (A - B - A)',
          description: 'Satu petikan awal menghasilkan tiga nada tersambung mulus.',
          notesLabel: 'A4 -> B4 -> A4',
          sampleMidis: [69, 71, 69],
        },
        guitarApplication:
          'Latih gerakan berulang 5h7p5 pada Senar 3 (G) menggunakan jari 1 dan jari 3 hingga volume nada keduanya terdengar seimbang.',
        relatedIds: ['picking', 'bending', 'basic-improvisation'],
      },
      {
        id: 'bending',
        categoryId: 'guitar-techniques',
        title: 'Bending',
        subtitle: 'String Bending & Vibrato untuk Ekspresi Vokal pada Gitar',
        level: 'Intermediate',
        objectives: [
          'Melakukan Half-Step Bend (naik 1 fret) dan Full-Step Bend (naik 2 fret) secara in-tune.',
          'Mengembangkan kontrol Vibrato pergelangan tangan pada nada panjang.',
        ],
        explanation: [
          'String bending adalah teknik mendorong atau menarik senar melintang di fretboard untuk menaikkan pitch secara halus—memberi gitar ekspresi layaknya suara vokal manusia. Jenis paling umum adalah Half-Step Bend (+1 semitone) dan Full-Step Bend (+2 semitone).',
          'Kunci bending yang aman dan akurat: selalu gunakan 1–2 jari di belakang jari utama sebagai penopang, dan putar pergelangan tangan (bukan hanya mendorong dengan otot jari). Setelah mencapai nada target, tambahkan Vibrato (ayunan pitch kecil yang teratur) agar nada bernapas dengan sustain indah.',
        ],
        formulaOrKeyPoints: [
          'Half-Step Bend = Pitch naik setara 1 fret | Full-Step Bend = Pitch naik setara 2 fret.',
          'Senar 1-3 didorong ke atas; senar 4-6 ditarik ke bawah agar tidak keluar fretboard.',
          'Selalu cek akurasi pitch bend dengan memetik fret target terlebih dahulu sebagai acuan telinga.',
        ],
        practicalExample: {
          title: 'Acuan Full-Step Bend (D4 -> E4)',
          description: 'Petik nada target (E4) lebih dulu, lalu bend dari D4 sampai pitch-nya menyatu tepat.',
          notesLabel: 'D4 -> E4 (Target Pitch)',
          sampleMidis: [62, 64],
        },
        guitarApplication:
          'Pada Senar 3 fret 7 (D), gunakan jari 3 (dibantu jari 1 & 2 di fret 5 & 6) untuk melakukan full bend hingga nadanya sama persis dengan fret 9 (E).',
        relatedIds: ['hammer-on-and-pull-off', 'basic-improvisation', 'blues-scale'],
      },
      {
        id: 'basic-improvisation',
        categoryId: 'guitar-techniques',
        title: 'Basic Improvisation',
        subtitle: 'Arpeggio, Chord-Tone Targeting & Phrasing Musikal',
        level: 'Intermediate',
        objectives: [
          'Memahami cara memilih tangga nada yang sesuai dengan chord progresi.',
          'Menerapkan konsep Call-and-Response dan Chord-Tone Targeting dalam solo sederhana.',
        ],
        explanation: [
          'Improvisasi bukan berarti memainkan nada sebanyak dan secepat mungkin secara acak. Rahasia solo gitar yang berkesan adalah "Phrasing" (bermain dalam kalimat pendek dengan jeda napas seperti berbicara) dan menargetkan nada-nada penyusun chord yang sedang berbunyi (Chord Tones / Arpeggio).',
          'Sebagai permulaan, pilih 3–4 nada saja dari Minor Pentatonic atau Major Scale, mainkan satu motif ritmis pendek selama 2 bar, lalu beri ruang hening sebelum menjawabnya dengan kalimat melodi berikutnya.',
        ],
        formulaOrKeyPoints: [
          'Langkah 1: Tentukan kunci lagu & scale-nya (mis. A Minor Pentatonic di atas Am-F-G).',
          'Langkah 2: Akhiri kalimat solo pada nada Root atau ke-3 dari chord yang sedang aktif.',
          'Langkah 3: Beri ruang hening (space) antar frasa dan variasikan teknik slide/bend.',
        ],
        practicalExample: {
          title: 'Motif Call & Response Pentatonic',
          description: 'Kalimat pendek naik menuju nada target E4.',
          notesLabel: 'A3 · C4 · D4 · E4',
          sampleMidis: [57, 60, 62, 64],
        },
        guitarApplication:
          'Buka Interactive Scale Explorer pada A Minor Pentatonic atau A Blues Scale, lalu latih membuat kalimat 4 nada saja di Senar 3 dan Senar 2.',
        relatedIds: ['pentatonic-scale', 'blues-scale', 'introduction-to-musical-composition'],
      },
    ],
  },
  {
    id: 'music-arrangement',
    code: 'F',
    title: 'Music Arrangement',
    subtitle: 'Struktur Lagu, Dinamika Aransemen, Voicing & Komposisi',
    description:
      'Mempelajari bagaimana menyusun elemen ritme, chord voicing, struktur bagian lagu, dan pengembangan melodi menjadi sebuah karya musik yang utuh dan matang.',
    levelRange: 'Intermediate – Advanced',
    lessons: [
      {
        id: 'understanding-song-structures',
        categoryId: 'music-arrangement',
        title: 'Understanding Song Structures',
        subtitle: 'Peran Intro, Verse, Pre-Chorus, Chorus, Bridge, dan Outro',
        level: 'Intermediate',
        objectives: [
          'Mengenal fungsi masing-masing bagian dalam arsitektur lagu modern.',
          'Menciptakan kontras energi antar bagian lagu agar pendengar tetap tertarik.',
        ],
        explanation: [
          'Sebuah lagu yang efektif memiliki alur cerita dan dinamika naik-turun yang terencana. Bentuk standar lagu populer umumnya mengikuti struktur: Intro -> Verse -> Pre-Chorus -> Chorus -> Verse -> Chorus -> Bridge -> Chorus -> Outro.',
          'Verse berfungsi memperkenalkan cerita dan suasana dengan energi yang lebih tenang; Pre-Chorus membangun ketegangan harmonis; Chorus menjadi puncak emosional dengan melodi hook paling mudah diingat; dan Bridge menghadirkan sudut pandang musik baru sebelum kembali ke Chorus pamungkas.',
        ],
        formulaOrKeyPoints: [
          'Intro -> Verse (Cerita) -> Pre-Chorus (Build-up) -> Chorus (Puncak/Hook)',
          'Bridge = Bagian kontras untuk menyegarkan telinga sebelum Chorus akhir.',
          'Prinsip Utama: Kontras antar bagian menjaga energi lagu tetap hidup.',
        ],
        practicalExample: {
          title: 'Kontras Register Verse ke Chorus',
          description: 'Chorus biasanya bergerak ke register nada lebih tinggi untuk efek klimaks.',
          notesLabel: 'Verse (C4-E4) -> Chorus (G4-A4-C5)',
          sampleMidis: [60, 64, 67, 69, 72],
        },
        visualType: 'arrangement',
        visualCaption: 'Pembagian ruang frekuensi & kurva dinamika antar bagian struktur lagu.',
        guitarApplication:
          'Mainkan Verse dengan fingerpicking lembut atau palm-muted chords, lalu buka seluruh senar dengan strumming penuh saat masuk Chorus.',
        relatedIds: ['rhythm-arrangement', 'chord-arrangement', 'introduction-to-musical-composition'],
      },
      {
        id: 'rhythm-arrangement',
        categoryId: 'music-arrangement',
        title: 'Rhythm Arrangement',
        subtitle: 'Mengatur Groove, Subdivisi, Tempo & Dinamika Instrumen',
        level: 'Intermediate',
        objectives: [
          'Menata pembagian ruang ritmis antar instrumen pengiring.',
          'Menggunakan variasi kepadatan ritme (space vs groove) untuk membangun emosi lagu.',
        ],
        explanation: [
          'Rhythm arrangement bukan tentang membuat semua instrumen bermain padat sepanjang waktu, melainkan mengatur kapan irama dibuat rapat, kapan diberi jeda (break/stop-time), dan bagaimana gitar ritmis mengunci ketukan bersama bass dan drum.',
          'Di bagian awal lagu (Intro/Verse 1), pola ritmis sederhana seperti petikan quarter note atau half note memberi ruang luas bagi vokal/melodi utama. Memasuki Chorus, pola subdivisi eighth/sixteenth note atau aksen strumming yang lebih tegas mengangkat energi secara dramatis.',
        ],
        formulaOrKeyPoints: [
          'Lock the Pocket: Pola strumming/picking gitar selaras dengan aksen kick & snare.',
          'Dynamic Build: Kurangi kepadatan di Verse, buka intensitas & aksen di Chorus.',
          'Break / Stop-Time: Hentikan ritme 1-2 ketuk sebelum masuk Chorus untuk efek dramatis.',
        ],
        practicalExample: {
          title: 'Kurva Dinamika Aransemen (p -> mf -> f)',
          description: 'Transisi bertahap dari intensitas lembut menuju klimaks penuh tenaga.',
          notesLabel: 'Verse (p) -> Pre-Chorus (mf) -> Chorus (f)',
          sampleMidis: [64, 64, 64, 64],
        },
        visualType: 'dynamics',
        visualCaption: 'Pengelolaan dinamika crescendo & decrescendo untuk menghidupkan aransemen.',
        guitarApplication:
          'Jika bermain dalam format dua gitar, buat gitar 1 memainkan strumming terbuka sementara gitar 2 hanya memberi aksen ritmis singkat di ketukan 2 dan 4.',
        relatedIds: ['understanding-song-structures', 'chord-arrangement', 'rhythm'],
      },
      {
        id: 'chord-arrangement',
        categoryId: 'music-arrangement',
        title: 'Chord Arrangement',
        subtitle: 'Pemilihan Voicing, Chord Inversions (Slash Chords), & Extensions',
        level: 'Advanced',
        objectives: [
          'Menggunakan Chord Inversions (seperti G/B, C/E) untuk menciptakan garis bas yang halus.',
          'Memperkaya warna chord menggunakan Extensions (add9, sus, 7th, 11th, 13th).',
        ],
        explanation: [
          'Dalam aransemen profesional, cara chord disusun (voicing) sama pentingnya dengan jenis chord itu sendiri. Chord Inversion menempatkan nada ke-3 atau ke-5 sebagai nada bas terendah—contohnya pada progresi C - G/B - Am, nada bas turun berurutan mulus: C -> B -> A.',
          'Selain itu, menambahkan Chord Extensions seperti nada ke-9 (Cadd9 = C-E-G-D) atau ke-7 (Fmaj7) memberi warna atmosferik modern tanpa mengubah fungsi harmonis aslinya. Memisahkan register antar gitaris (satu di open position, satu di triad fret 7–9) juga mencegah suara menjadi keruh (muddy).',
        ],
        formulaOrKeyPoints: [
          '1st Inversion (X/3rd): Bass di nada ke-3 (contoh: G/B, C/E).',
          '2nd Inversion (X/5th): Bass di nada ke-5 (contoh: C/G, D/F#).',
          'Extensions: add9 (triad + 9), 9th (1-3-5-b7-9), Maj7 (1-3-5-7).',
        ],
        practicalExample: {
          title: 'Akor Cadd9 (C - E - G - D5)',
          description: 'Nada D5 di senar tinggi membuat chord C terdengar sangat berkilau.',
          notesLabel: 'C4 + E4 + G4 + D5',
          sampleMidis: [60, 64, 67, 74],
          playAsChord: true,
        },
        visualType: 'chord-triad',
        visualCaption: 'Penumpukan nada triad hingga seventh dan extensions untuk warna voicing modern.',
        chordIds: ['cmaj7', 'fmaj7', 'dsus2', 'am7'],
        guitarApplication:
          'Coba mainkan urutan bass turun yang mulus pada gitar: C (x32010) -> G/B (x20033) -> Am7 (x02010) -> Fmaj7 (xx3210).',
        relatedIds: ['chord-progressions', 'seventh-chords', 'introduction-to-musical-composition'],
      },
      {
        id: 'introduction-to-musical-composition',
        categoryId: 'music-arrangement',
        title: 'Introduction to Musical Composition',
        subtitle: 'Pengembangan Motif Melodi, Songwriting & Analisis Harmoni',
        level: 'Advanced',
        objectives: [
          'Mengolah satu ide melodi pendek (motif) menjadi kalimat panjang lewat Sequence & Repetition.',
          'Menggabungkan melodi, chord progression, dan harmonic analysis menjadi karya orisinal.',
        ],
        explanation: [
          'Komposisi musik adalah puncak integrasi seluruh pemahaman teori dan teknik. Anda tidak perlu menunggu inspirasi rumit: banyak karya hebat lahir dari satu motif 3–4 nada atau progresi 4 chord yang kuat.',
          'Kembangkan motif tersebut menggunakan teknik Repetition (diulang dengan akhir berbeda), Sequence (diulang pada tingkat nada lebih tinggi atau rendah), serta Harmonic Analysis (memahami peran setiap chord seperti Secondary Dominant V7/vi untuk memberi kejutan manis sebelum resolusi).',
        ],
        formulaOrKeyPoints: [
          'Melodic Development: Motif Awal -> Repetition / Transposed Sequence / Variasi Ritmis.',
          'Harmonic Analysis: Catat kunci, angka Romawi, & fungsi tiap chord dalam lagu referensi.',
          'Proses Komposisi: Ide Awal -> Struktur -> Dinamika & Aransemen -> Penyempurnaan.',
        ],
        practicalExample: {
          title: 'Pengembangan Motif dengan Sequence Naik',
          description: 'Motif 3 nada (C-D-E) diulang naik menjadi (D-E-F) lalu (E-F-G).',
          notesLabel: 'C-D-E | D-E-F | E-F-G',
          sampleMidis: [60, 62, 64, 62, 64, 65, 64, 65, 67],
        },
        visualType: 'elements',
        visualCaption: 'Integrasi melodi, harmoni, ritme, dan struktur dalam menciptakan karya orisinal.',
        guitarApplication:
          'Rekam progresi 4 chord buatanmu sendiri dengan ponsel, lalu ciptakan melodi 4 bar di atasnya menggunakan satu motif pendek yang diulang secara sekuens.',
        relatedIds: ['understanding-song-structures', 'chord-arrangement', 'basic-improvisation'],
      },
    ],
  },
]
