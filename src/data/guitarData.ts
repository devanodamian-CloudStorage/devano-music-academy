export interface GuitarLesson {
  id: string;
  title: string;
  explanation: string;
  visualDiagram: string;
  example: string;
  practice: string;
}

export interface GuitarModule {
  id: string;
  number: string;
  title: string;
  level: string;
  summary: string;
  lessons: GuitarLesson[];
}

export const guitarModules: GuitarModule[] = [
  {
    id: 'module-01',
    number: 'MODULE 01',
    title: 'INTRODUCTION TO GUITAR',
    level: 'Beginner',
    summary: 'Mengenal instrumen gitar dari sejarah, anatomi, fungsi bagian, postur bermain, hingga cara menyetem.',
    lessons: [
      {
        id: 'm1-pengertian-sejarah',
        title: 'Pengertian & Sejarah Gitar',
        explanation:
          'Gitar adalah alat musik petik berdawai (chordophone) yang menghasilkan suara melalui getaran senar yang diperkuat oleh kotak resonansi (akustik) atau pickup elektromagnetik (elektrik). Berakar dari instrumen kuno seperti Oud dan Lute, gitar modern berkembang di Spanyol pada abad ke-19 melalui karya Antonio de Torres.',
        visualDiagram: '[Headstock] === [Neck / Fretboard] === (Body / Soundhole) === [Bridge]',
        example: 'Gitar klasik menggunakan senar nilon untuk suara hangat; gitar akustik steel-string menghasilkan proyeksi lebih lantang untuk street performance.',
        practice: 'Amati perbedaan karakter suara antara petikan dekat bridge (lebih tajam/bright) dan dekat soundhole/neck (lebih bulat/warm).',
      },
      {
        id: 'm1-jenis-bagian',
        title: 'Jenis Gitar, Bagian & Fungsinya',
        explanation:
          'Tiga jenis utama: Gitar Klasik (nilon, neck lebar), Gitar Akustik Steel-String (folk/dreadnought, cocok untuk strumming & fingerstyle), dan Gitar Elektrik (solid/hollow body dengan pickup). Bagian utama: Headstock & Tuning Pegs (mengatur tegangan senar), Nut (penahan senar di ujung fretboard), Fretboard & Fretwires (menentukan tinggi nada), Soundhole/Pickups (proyeksi/penangkap suara), dan Bridge (jangkar senar ke body).',
        visualDiagram: 'Tuning Pegs -> Nut -> Fret 1..20 -> Soundhole / Pickups -> Saddle -> Bridge',
        example: 'Memutar tuning peg berlawanan arah jarum jam umumnya menaikkan nada (mengencangkan senar) pada gitar standar.',
        practice: 'Sebutkan dan sentuh setiap bagian gitar Anda sambil memahami fungsinya sebelum mulai bermain.',
      },
      {
        id: 'm1-postur-tuning',
        title: 'Cara Memegang Gitar & Menyetem (Tuning)',
        explanation:
          'Posisi duduk santai dengan punggung tegak; letakkan lekukan body gitar di paha kanan (untuk pemain tangan kanan), leher gitar sedikit mengarah ke atas (15-30 derajat). Ibu jari tangan kiri berada di belakang neck sebagai tumpuan, bukan menggenggam penuh. Standard tuning dari senar paling tebal (6) ke paling tipis (1) adalah E - A - D - G - B - E.',
        visualDiagram: 'Senar 6 (E2) | 5 (A2) | 4 (D3) | 3 (G3) | 2 (B3) | 1 (E4)',
        example: 'Gunakan tuner digital atau teknik 5th-fret tuning: tekan senar 6 fret 5 untuk menyamakan nada dengan senar 5 open (A).',
        practice: 'Latih menyetem gitar dari kondisi sedikit kendur hingga tepat di E-A-D-G-B-E menggunakan telinga dan tuner.',
      },
    ],
  },
  {
    id: 'module-02',
    number: 'MODULE 02',
    title: 'GUITAR FUNDAMENTALS',
    level: 'Beginner',
    summary: 'Fondasi teknis: 6 senar, posisi jari kiri, teknik memetik, pola strumming, dan membaca chord diagram.',
    lessons: [
      {
        id: 'm2-senar-jari',
        title: 'Enam Senar, Standard Tuning & Posisi Jari',
        explanation:
          'Penomoran senar dimulai dari bawah (paling tipis = 1) ke atas (paling tebal = 6). Penomoran jari tangan kiri: 1 = Telunjuk, 2 = Tengah, 3 = Manis, 4 = Kelingking. Tekan senar tepat di belakang besi fret (bukan di atas besinya) menggunakan ujung jari agar suara jernih tanpa buzz.',
        visualDiagram: 'Jari: [1: Telunjuk] [2: Tengah] [3: Manis] [4: Kelingking] | Posisi: Tepat di belakang fret',
        example: 'Latihan 1-2-3-4 di senar 1 dari fret 1 sampai fret 4 secara berurutan.',
        practice: 'Lakukan spider walk (1-2-3-4) naik dari senar 1 ke senar 6 dengan tempo lambat dan konsisten.',
      },
      {
        id: 'm2-petik-strumming',
        title: 'Teknik Memetik & Strumming',
        explanation:
          'Memetik dapat dilakukan dengan jari (fingerpicking: p-i-m-a) atau menggunakan pick (plectrum). Untuk strumming, gerakkan pergelangan tangan secara rileks seperti mengibaskan air, bukan mengayunkan seluruh lengan secara kaku. Pola strumming dasar 4/4: Down - Down - Up - Up - Down - Up.',
        visualDiagram: 'Ketukan 4/4: 1 (D)  2 (D)  & (U)  [3]  & (U)  4 (D)  & (U)',
        example: 'Mainkan pola D - D - U - U - D - U pada chord Em tanpa mengubah chord selama 2 menit.',
        practice: 'Gunakan metronome di 70 BPM dan jaga ayunan tangan kanan tetap bergerak konstan (down-up) meski tidak mengenai senar.',
      },
      {
        id: 'm2-chord-diagram',
        title: 'Membaca Chord Diagram',
        explanation:
          'Chord diagram adalah peta vertikal fretboard. Garis vertikal mewakili 6 senar (kiri = senar 6/E rendah, kanan = senar 1/E tinggi). Garis horizontal mewakili fret. Titik hitam menunjukkan posisi jari, "O" berarti senar dibunyikan terbuka (open), dan "X" berarti senar tidak dibunyikan (muted).',
        visualDiagram: 'E A D G B e\nX 3 2 0 1 0  -> Chord C Major (Senar 6 muted, 5 fret 3, 4 fret 2, 3 open, 2 fret 1, 1 open)',
        example: 'Chord Em: 0 2 2 0 0 0 (semua senar dibunyikan, jari 2 di senar 5 fret 2, jari 3 di senar 4 fret 2).',
        practice: 'Baca dan bentuk chord C, G, Am, dan Em hanya dengan melihat angka tab/diagramnya.',
      },
    ],
  },
  {
    id: 'module-03',
    number: 'MODULE 03',
    title: 'GUITAR CHORDS',
    level: 'Intermediate',
    summary: 'Menguasai keluarga chord: Major, Minor, 7th, Suspended, Barre Chords, hingga progresi lagu.',
    lessons: [
      {
        id: 'm3-major-minor',
        title: 'Major & Minor Chords',
        explanation:
          'Chord Major terdengar cerah, stabil, dan tegas (dibentuk dari nada 1 - 3 - 5). Chord Minor terdengar melankolis, dalam, dan emosional (1 - b3 - 5). Perbedaan satu setengah nada (half step) pada nada ke-3 mengubah seluruh nuansa emosional chord.',
        visualDiagram: 'C Major: X-3-2-0-1-0 (C-E-G) | A Minor: X-0-2-2-1-0 (A-C-E)',
        example: 'Bandingkan suara E Major (0-2-2-1-0-0) dengan E Minor (0-2-2-0-0-0) dengan melepas jari telunjuk.',
        practice: 'Latih perpindahan G - Em - C - D dengan 4 ketukan per chord secara bersih.',
      },
      {
        id: 'm3-seventh-sus',
        title: 'Dominant 7, Major 7, Minor 7 & Suspended Chords',
        explanation:
          'Chord 7th menambahkan warna harmonis: Dominant 7 (1-3-5-b7) memberi ketegangan bluesy/resolusi; Major 7 (1-3-5-7) memberi nuansa jazzy/dreamy; Minor 7 (1-b3-5-b7) terasa hangat dan soulful. Suspended chords (sus2 / sus4) mengganti nada ke-3 dengan nada ke-2 atau ke-4 sehingga terasa menggantung.',
        visualDiagram: 'Cmaj7: X-3-2-0-0-0 | Am7: X-0-2-0-1-0 | G7: 3-2-0-0-0-1 | Dsus4: X-X-0-2-3-3',
        example: 'Gunakan Dsus4 -> D -> Dsus2 untuk menciptakan melodi halus di dalam strumming akustik.',
        practice: 'Mainkan progresi Cmaj7 - Am7 - Dm7 - G7 untuk merasakan warna harmoni 7th.',
      },
      {
        id: 'm3-barre-progression',
        title: 'Barre Chords & Chord Progression',
        explanation:
          'Barre chord menggunakan jari telunjuk untuk menekan beberapa senar sekaligus sebagai pengganti nut (movable shape). Bentuk dasar yang paling sering digunakan adalah bentuk E-shape (root di senar 6) dan A-shape (root di senar 5). Dengan menguasainya, Anda bisa memainkan semua chord di sepanjang fretboard.',
        visualDiagram: 'F Major (E-shape fret 1): 1-3-3-2-1-1 | Bm (A-shape fret 2): X-2-4-4-3-2',
        example: 'Progresi I - V - vi - IV di nada dasar C: C - G - Am - F.',
        practice: 'Latih F Major barre chord dengan memiringkan sedikit sisi samping jari telunjuk agar tekanan lebih merata.',
      },
    ],
  },
  {
    id: 'module-04',
    number: 'MODULE 04',
    title: 'GUITAR TECHNIQUES',
    level: 'Intermediate - Advanced',
    summary: 'Teknik ekspresif: Alternate Picking, Fingerstyle, Legato, Bending, Vibrato, Palm Muting, dan Arpeggio.',
    lessons: [
      {
        id: 'm4-picking-fingerstyle',
        title: 'Alternate Picking & Fingerstyle',
        explanation:
          'Alternate picking adalah teknik memetik dengan arah bergantian secara ketat (Down-Up-Down-Up) untuk kecepatan dan akurasi ritmis. Fingerstyle menggunakan jari tangan kanan (p=ibu jari untuk bass senar 4-6, i/m/a untuk senar 1-3) guna memainkan melodi dan harmoni secara bersamaan.',
        visualDiagram: 'Alternate: v ^ v ^ | Fingerstyle: p (bass) - i (G) - m (B) - a (e)',
        example: 'Petik pola p - i - m - a - m - i pada chord Am dan C untuk iringan balada akustik.',
        practice: 'Mainkan tangga nada C Major menggunakan alternate picking ketat di 80-100 BPM.',
      },
      {
        id: 'm4-legato-expression',
        title: 'Hammer-on, Pull-off, Slide, Bend & Vibrato',
        explanation:
          'Hammer-on memukul senar dengan jari kiri untuk membunyikan nada lebih tinggi tanpa memetik ulang; Pull-off menarik senar sedikit ke bawah untuk nada lebih rendah. Slide menggeser jari antar fret. Bend mendorong/menarik senar untuk menaikkan pitch, dan Vibrato menggetarkan nada agar terdengar hidup seperti vokal.',
        visualDiagram: 'Hammer: 5h7 | Pull-off: 7p5 | Slide: 5/7 | Bend: 7b9 | Vibrato: 7~~~',
        example: 'Kombinasikan slide dari fret 5 ke 7 di senar 3 diikuti vibrato yang stabil.',
        practice: 'Latih full-step bend di senar 2 fret 7 hingga nadanya tepat sama dengan fret 9.',
      },
      {
        id: 'm4-palm-arpeggio',
        title: 'Palm Muting & Arpeggio',
        explanation:
          'Palm muting dilakukan dengan menempelkan sisi telapak tangan kanan secara ringan di atas bridge saddle untuk menghasilkan suara perkusif yang terkontrol (ciri khas rock/indie). Arpeggio adalah memainkan nada-nada penyusun chord satu per satu secara berurutan.',
        visualDiagram: 'Palm Mute (PM): Telapak tangan di Bridge | Arpeggio: 1 - 3 - 5 - 8',
        example: 'Gunakan palm mute pada downstroke cepat untuk membangun dinamika verse sebelum masuk ke chorus yang terbuka.',
        practice: 'Mainkan arpeggio Em - C - G - D dengan dinamika lembut lalu tingkatkan volume secara bertahap.',
      },
    ],
  },
  {
    id: 'module-05',
    number: 'MODULE 05',
    title: 'GUITAR PRACTICE',
    level: 'All Levels',
    summary: 'Rutinitas latihan terstruktur: perpindahan chord, ritme, koordinasi jari, dan latihan tangga nada.',
    lessons: [
      {
        id: 'm5-chord-rhythm',
        title: 'Chord Switching & Rhythm Practice',
        explanation:
          'Kunci perpindahan chord yang cepat adalah efisiensi gerak: jari tidak perlu terangkat terlalu tinggi dan selalu cari "anchor finger" (jari yang tetap di tempat yang sama). Latihan ritme melatih ketepatan waktu internal (internal clock) menggunakan ketukan kaki dan metronome.',
        visualDiagram: '1-Minute Change Drill: Hitung berapa kali perpindahan bersih G <-> C dalam 60 detik.',
        example: 'Saat berpindah dari C ke Am, jari telunjuk dan jari tengah hampir tidak perlu bergerak.',
        practice: 'Targetkan minimal 30 perpindahan bersih per menit sebelum menaikkan tempo.',
      },
      {
        id: 'm5-scale-coordination',
        title: 'Picking, Strumming, Scale & Finger Coordination',
        explanation:
          'Gabungkan latihan teknik dalam sesi 20 menit harian: 5 menit pemanasan spider exercise, 5 menit latihan scale (Pentatonic/Major) dengan metronome, 5 menit chord switching & strumming dynamics, dan 5 menit eksplorasi bebas atau memainkan lagu.',
        visualDiagram: '20-Min Routine: [5m Warmup] -> [5m Scales] -> [5m Rhythm] -> [5m Jamming]',
        example: 'Mainkan A Minor Pentatonic posisi 1 naik dan turun dengan tempo 75 BPM (eighth notes).',
        practice: 'Rekam permainan Anda seminggu sekali untuk mengevaluasi kejernihan nada dan kestabilan tempo.',
      },
    ],
  },
];
