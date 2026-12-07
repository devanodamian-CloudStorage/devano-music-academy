export interface TheoryTopic {
  id: string;
  title: string;
  pengertian: string;
  penjelasan: string;
  rumus: string;
  ilustrasi: string;
  contoh: string;
  penerapanGitar: string;
  kesimpulan: string;
  latihan: string;
}

export interface TheorySection {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  topics: TheoryTopic[];
}

export const theorySections: TheorySection[] = [
  {
    id: 'basic-theory',
    code: '01',
    title: 'BASIC MUSIC THEORY',
    subtitle: 'Elemen fundamental yang membentuk setiap karya musik.',
    topics: [
      {
        id: 'bt-elemen',
        title: 'Pengertian Musik, Melodi, Harmoni & Ritme',
        pengertian: 'Musik adalah seni menyusun suara dalam waktu melalui elemen melodi, harmoni, dan ritme untuk menyampaikan ekspresi.',
        penjelasan: 'Melodi adalah rangkaian nada tunggal yang bergerak naik-turun secara horizontal. Harmoni adalah bunyi dua nada atau lebih yang dibunyikan bersamaan (vertikal). Ritme adalah pola durasi bunyi dan diam dalam waktu.',
        rumus: 'Musik = Melodi (Horizontal) + Harmoni (Vertikal) + Ritme (Waktu)',
        ilustrasi: 'Melodi: [C -> D -> E -> G] | Harmoni: [C + E + G] | Ritme: | 1  2  3  4 |',
        contoh: 'Saat bernyanyi sambil menggenjreng gitar: suara vokal adalah melodi, chord gitar adalah harmoni, dan pola strumming adalah ritme.',
        penerapanGitar: 'Mainkan chord C (harmoni) dengan pola strumming 4/4 (ritme) sambil memetik senar 2 fret 1-3-1 sebagai isian (melodi).',
        kesimpulan: 'Ketiga elemen ini bekerja bersama; memahami perannya membuat permainan gitar lebih musikal.',
        latihan: 'Dengarkan satu lagu favorit Anda dan identifikasi mana bagian melodi utama, harmoni pengiring, dan pola ritmenya.',
      },
      {
        id: 'bt-tempo-dinamika',
        title: 'Tempo, Dinamika, Timbre & Notasi Musik',
        pengertian: 'Tempo adalah kecepatan ketukan (BPM), dinamika adalah keras-lembutnya suara, timbre adalah warna suara khas instrumen, dan notasi adalah sistem penulisan musik.',
        penjelasan: 'Tempo diukur dalam Beats Per Minute (BPM). Dinamika (seperti piano/lembut hingga forte/keras) memberi emosi. Timbre membedakan suara gitar akustik dari gitar elektrik meski memainkan nada yang sama.',
        rumus: 'Tempo (BPM) + Dinamika (pp -> ff) + Timbre (Karakter Suara)',
        ilustrasi: '60 BPM (Lambat/Ballad) <--- 100 BPM (Sedang) ---> 140+ BPM (Cepat/Rock)',
        contoh: 'Memetik pelan di verse (piano) lalu strumming penuh di chorus (forte) menciptakan kontras emosional.',
        penerapanGitar: 'Gunakan pick di dekat bridge untuk timbre tajam, atau jari di dekat neck untuk timbre hangat.',
        kesimpulan: 'Penguasaan dinamika dan tempo sering kali lebih penting daripada sekadar kecepatan jari.',
        latihan: 'Mainkan satu chord progression dengan 3 level volume berbeda: sangat pelan, sedang, dan lantang.',
      },
    ],
  },
  {
    id: 'musical-notes',
    code: '02',
    title: 'MUSICAL NOTES',
    subtitle: '12 nada kromatik, accidental, enharmonic, dan jarak antar nada.',
    topics: [
      {
        id: 'mn-12-nada',
        title: '12 Nada, Natural, Sharp (#), Flat (b) & Enharmonic',
        pengertian: 'Musik Barat menggunakan 12 nada dalam satu oktaf: 7 nada natural (A, B, C, D, E, F, G) dan 5 nada kromatik di antaranya.',
        penjelasan: 'Sharp (#) menaikkan nada setengah langkah (1 fret). Flat (b) menurunkan nada setengah langkah. Enharmonic adalah dua nama berbeda untuk nada yang sama (misalnya C# sama dengan Db).',
        rumus: 'A - A#/Bb - B - C - C#/Db - D - D#/Eb - E - F - F#/Gb - G - G#/Ab',
        ilustrasi: 'Perhatikan: Tidak ada nada di antara B-C dan E-F (jaraknya langsung 1 fret).',
        contoh: 'Fret 1 senar 6 adalah F, fret 2 adalah F# (atau Gb), fret 3 adalah G.',
        penerapanGitar: 'Setiap 1 fret pada gitar mewakili jarak 1 semitone (setengah nada).',
        kesimpulan: 'Menghafal 12 nada dan posisi natural di senar 6 dan 5 adalah kunci membaca seluruh fretboard.',
        latihan: 'Sebutkan nama nada dari fret 0 hingga fret 12 pada senar 6 (E) dan senar 5 (A).',
      },
      {
        id: 'mn-interval',
        title: 'Interval, Semitone & Whole Tone',
        pengertian: 'Interval adalah jarak pitch antara dua nada. Semitone (half step) adalah jarak terkecil (1 fret), sedangkan Whole tone (whole step) adalah 2 semitone (2 fret).',
        penjelasan: 'Interval menentukan karakter melodi dan chord. Contoh: dari C ke E berjarak 4 semitone (Major 3rd), sedangkan dari C ke Eb berjarak 3 semitone (Minor 3rd).',
        rumus: '1 Semitone = 1 Fret | 1 Whole Tone = 2 Fret',
        ilustrasi: 'E -> F = 1 Semitone (1 fret) | C -> D = 1 Whole Tone (2 fret)',
        contoh: 'Jarak dari fret 3 ke fret 5 pada senar yang sama adalah 1 Whole Tone.',
        penerapanGitar: 'Gunakan pemahaman interval untuk menemukan nada yang sama di senar berbeda atau membangun melodi tanpa tersesat.',
        kesimpulan: 'Interval adalah bahasa dasar untuk memahami scale dan chord.',
        latihan: 'Mainkan nada C (senar 5 fret 3), lalu temukan nada yang berjarak 1 whole tone di atasnya (D).',
      },
    ],
  },
  {
    id: 'musical-scales',
    code: '03',
    title: 'MUSICAL SCALES',
    subtitle: 'Tangga nada Major, Minor, Pentatonic, Blues, dan Modal.',
    topics: [
      {
        id: 'ms-major-minor',
        title: 'Major Scale & Natural/Harmonic/Melodic Minor',
        pengertian: 'Scale (tangga nada) adalah kumpulan nada yang disusun berdasarkan pola interval tertentu dari nada dasar (root).',
        penjelasan: 'Major Scale berpola W-W-H-W-W-W-H (cerah). Natural Minor berpola W-H-W-W-H-W-W (sedih/serius). Harmonic Minor menaikkan nada ke-7 untuk nuansa dramatis/klasik. Melodic Minor menaikkan nada ke-6 dan ke-7 saat naik.',
        rumus: 'Major: W-W-H-W-W-W-H | Natural Minor: W-H-W-W-H-W-W',
        ilustrasi: 'C Major: C - D - E - F - G - A - B - C | A Minor: A - B - C - D - E - F - G - A',
        contoh: 'C Major dan A Natural Minor memiliki nada yang sama persis, hanya berbeda nada pusatnya (Relative Minor).',
        penerapanGitar: 'Pelajari box pattern Major Scale di fret 7-10 untuk nada dasar C.',
        kesimpulan: 'Major dan Minor adalah fondasi dari hampir seluruh musik modern.',
        latihan: 'Mainkan C Major Scale naik dan turun di satu senar (senar 2 mulai fret 1) untuk merasakan jarak W dan H.',
      },
      {
        id: 'ms-pentatonic-blues-modal',
        title: 'Pentatonic, Blues Scale & Modal Scales',
        pengertian: 'Pentatonic adalah tangga nada 5 nada yang sangat aman untuk improvisasi. Blues scale menambahkan 1 "blue note" (b5). Modal scales adalah variasi warna dari Major scale dengan memulai dari derajat yang berbeda.',
        penjelasan: 'Minor Pentatonic (1 - b3 - 4 - 5 - b7) adalah senjata utama gitaris rock, indie, dan street blues. Modes seperti Dorian (minor jazzy) atau Mixolydian (rock/funk) memberi warna unik.',
        rumus: 'Minor Pentatonic: 1 - b3 - 4 - 5 - b7 | Blues: 1 - b3 - 4 - b5 - 5 - b7',
        ilustrasi: 'A Minor Pentatonic: A - C - D - E - G',
        contoh: 'Tambahkan nada Eb (b5) di antara D dan E pada A Minor Pentatonic untuk mendapatkan nuansa Blues.',
        penerapanGitar: 'Gunakan A Minor Pentatonic posisi 1 (fret 5-8) di atas backing track chord Am - F - G.',
        kesimpulan: 'Pentatonic memudahkan ekspresi cepat, sementara Modes memperkaya warna komposisi.',
        latihan: 'Improvisasi 4 bar hanya menggunakan 3 nada dari A Minor Pentatonic (A, C, D) dengan fokus pada ritme.',
      },
    ],
  },
  {
    id: 'chord-theory',
    code: '04',
    title: 'CHORD THEORY',
    subtitle: 'Triads, Seventh Chords, Inversions, dan Extensions.',
    topics: [
      {
        id: 'ct-triads',
        title: 'Triads: Major, Minor, Diminished & Augmented',
        pengertian: 'Triad adalah chord dasar yang terdiri dari 3 nada: Root (1), Third (3), dan Fifth (5).',
        penjelasan: 'Major (1-3-5) stabil; Minor (1-b3-5) melankolis; Diminished (1-b3-b5) tegang dan gelap; Augmented (1-3-#5) terasa mengambang dan misterius.',
        rumus: 'Maj: 1-3-5 | Min: 1-b3-5 | Dim: 1-b3-b5 | Aug: 1-3-#5',
        ilustrasi: 'C Maj: C-E-G | C Min: C-Eb-G | C Dim: C-Eb-Gb | C Aug: C-E-G#',
        contoh: 'Dalam tangga nada C Major, chord ke-7 adalah B Diminished (B - D - F).',
        penerapanGitar: 'Mainkan triad di senar 1, 2, dan 3 untuk permainan ritme indie yang ringan dan tidak menutupi bass.',
        kesimpulan: 'Memahami triad membantu Anda membentuk chord di mana saja di fretboard.',
        latihan: 'Temukan bentuk triad C Major (C-E-G) di senar 1-2-3 pada fret 5.',
      },
      {
        id: 'ct-7th-inversions',
        title: 'Seventh Chords, Inversions & Extensions',
        pengertian: 'Seventh chords menambah nada ke-7 di atas triad. Inversions (inversi) mengubah nada bass chord (bukan root). Extensions menambah nada di atas oktaf (9, 11, 13).',
        penjelasan: 'Contoh inversi: C/G berarti chord C Major dengan nada G sebagai bass terendah. Extensions seperti Cadd9 menambahkan nada D untuk suara modern yang terbuka.',
        rumus: 'Maj7: 1-3-5-7 | Dom7: 1-3-5-b7 | Min7: 1-b3-5-b7 | Add9: 1-3-5-9',
        ilustrasi: 'C/E (First Inversion) -> Bass di E | C/G (Second Inversion) -> Bass di G',
        contoh: 'Progresi C - G/B - Am menghasilkan gerakan bass turun yang halus (C -> B -> A).',
        penerapanGitar: 'Coba mainkan Cadd9 (X-3-2-0-3-3) sebagai variasi dari C Major biasa.',
        kesimpulan: 'Inversi dan extensions membuat progresi chord sederhana terdengar jauh lebih berkelas.',
        latihan: 'Mainkan progresi G - D/F# - Em7 - Cadd9.',
      },
    ],
  },
  {
    id: 'harmony',
    code: '05',
    title: 'HARMONY',
    subtitle: 'Diatonic chords, Circle of Fifths, Key Signature & Modulation.',
    topics: [
      {
        id: 'ha-diatonic-progression',
        title: 'Diatonic Chords, Chord Progression & Harmonic Function',
        pengertian: 'Diatonic chords adalah keluarga chord yang terbentuk secara alami dari nada-nada di dalam satu tangga nada.',
        penjelasan: 'Dalam Major key, urutannya selalu: I (Major), ii (minor), iii (minor), IV (Major), V (Major), vi (minor), vii° (diminished). Fungsi harmonis terbagi menjadi Tonic (rumah/stabil: I, vi), Subdominant (bergerak: IV, ii), dan Dominant (tegang/ingin pulang: V, vii°).',
        rumus: 'I - ii - iii - IV - V - vi - vii°',
        ilustrasi: 'Key of C: C - Dm - Em - F - G - Am - Bdim',
        contoh: 'Progresi klasik I - IV - V - I di C adalah C - F - G - C.',
        penerapanGitar: 'Gunakan rumus ini untuk menebak chord lagu hanya dengan mengetahui nada dasarnya.',
        kesimpulan: 'Harmoni adalah tentang menciptakan ketegangan (tension) dan penyelesaian (release).',
        latihan: 'Tuliskan 7 diatonic chords untuk nada dasar G Major (G, Am, Bm, C, D, Em, F#dim).',
      },
      {
        id: 'ha-circle-modulation',
        title: 'Circle of Fifths, Key Signature, Tonality & Modulation',
        pengertian: 'Circle of Fifths adalah peta visual hubungan antar 12 tangga nada berdasarkan jarak fifth (5 nada). Modulation adalah perpindahan nada dasar di tengah lagu.',
        penjelasan: 'Bergerak searah jarum jam menambah 1 sharp (#) setiap langkah (C -> G -> D -> A...). Bergerak berlawanan arah menambah 1 flat (b). Modulation sering digunakan di bagian bridge atau chorus akhir untuk mengangkat energi lagu.',
        rumus: 'Searah Jarum Jam (+1 #): C -> G (1#) -> D (2#) -> A (3#) -> E (4#)',
        ilustrasi: 'C (0#) --(+5th)--> G (1#: F#) --(+5th)--> D (2#: F#, C#)',
        contoh: 'Berpindah dari C Major ke D Major (naik 1 nada penuh) di chorus terakhir memberikan dorongan emosional.',
        penerapanGitar: 'Gunakan capo atau pindahkan posisi barre chord ke atas 2 fret untuk modulasi langsung.',
        kesimpulan: 'Circle of Fifths adalah kompas utama bagi setiap penulis lagu dan arranger.',
        latihan: 'Hafalkan urutan 4 key pertama searah jarum jam: C, G, D, A.',
      },
    ],
  },
  {
    id: 'advanced-theory',
    code: '06',
    title: 'ADVANCED THEORY',
    subtitle: 'Arrangement, Improvisation, Songwriting & Composition.',
    topics: [
      {
        id: 'at-improvisation-melody',
        title: 'Improvisation & Melodic Development',
        pengertian: 'Improvisasi adalah menciptakan melodi secara spontan di atas progresi chord. Melodic development adalah cara mengembangkan satu ide motif pendek menjadi kalimat musik yang utuh.',
        penjelasan: 'Jangan hanya bermain cepat; gunakan teknik Call & Response (tanya-jawab), pengulangan ritmis, dan target chord tones (mendarat di nada 1, 3, atau 5 dari chord yang sedang berbunyi).',
        rumus: 'Motif Pendek -> Variasi Ritme -> Resolusi ke Chord Tone',
        ilustrasi: 'Bar 1 (Tanya): Naik ke nada ke-5 | Bar 2 (Jawab): Turun mendarat di Root',
        contoh: 'Saat chord berpindah ke G, akhiri frasa melodi Anda di nada G, B, atau D.',
        penerapanGitar: 'Latih improvisasi dengan memberi jeda bernapas (space) setiap 2 bar.',
        kesimpulan: 'Melodi yang baik selalu memiliki cerita, ruang bernapas, dan arah yang jelas.',
        latihan: 'Buat satu motif 4 nada dan ulangi dengan mengubah nada terakhirnya mengikuti perpindahan chord.',
      },
      {
        id: 'at-songwriting-arrangement',
        title: 'Songwriting, Arrangement, Harmonic Analysis & Composition',
        pengertian: 'Songwriting adalah proses menulis lirik dan melodi; Arrangement adalah menata instrumen dan dinamika lagu; Composition adalah merancang struktur musik secara menyeluruh.',
        penjelasan: 'Struktur lagu populer: Intro - Verse - Pre-Chorus - Chorus - Bridge - Outro. Harmonic analysis membantu kita memahami mengapa sebuah progresi terdengar menyentuh (misalnya penggunaan borrowed chord seperti iv minor di tangga nada Major).',
        rumus: 'Struktur: Intro -> Verse (Cerita) -> Chorus (Inti Emosi) -> Bridge (Kontras)',
        ilustrasi: 'Borrowed Chord: C - F - Fm - C (Fm dipinjam dari C Minor untuk rasa melankolis kuat)',
        contoh: 'Banyak lagu indie menggunakan dinamika kontras: gitar akustik tunggal di Verse, lalu masuk drum & bass di Chorus.',
        penerapanGitar: 'Coba buat progresi 4 chord untuk Verse dan bedakan pola strumming atau voicing chord-nya di Chorus.',
        kesimpulan: 'Teori musik bukan aturan yang membatasi, melainkan alat untuk mewujudkan ide musikal Anda.',
        latihan: 'Susun progresi 4 bar untuk Verse dan 4 bar berbeda untuk Chorus menggunakan diatonic chords.',
      },
    ],
  },
];
