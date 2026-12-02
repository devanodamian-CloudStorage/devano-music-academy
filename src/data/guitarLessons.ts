export interface GuitarTopic {
  id: string
  title: string
  summary: string
  content: string[]
  keyPoints: string[]
  practiceTip: string
  chordIds?: string[]
  showTuningReference?: boolean
  showPartsDiagram?: boolean
}

export interface GuitarModule {
  id: string
  number: string
  title: string
  subtitle: string
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  description: string
  topics: GuitarTopic[]
}

export const GUITAR_MODULES: GuitarModule[] = [
  {
    id: 'module-01',
    number: 'MODULE 01',
    title: 'INTRODUCTION TO GUITAR',
    subtitle: 'Mengenal Instrumen, Anatomi, dan Persiapan Bermain',
    level: 'Beginner',
    description:
      'Fondasi paling awal bagi siapa pun yang baru memegang gitar: mulai dari sejarah, jenis gitar, anatomi lengkap, postur tubuh, hingga cara menyetem gitar dengan tepat.',
    topics: [
      {
        id: 'g-m1-1',
        title: 'Pengertian Gitar',
        summary: 'Apa itu gitar dan bagaimana cara kerjanya menghasilkan bunyi.',
        content: [
          'Gitar adalah instrumen musik berdawai (chordophone) yang umumnya memiliki enam senar dan dimainkan dengan cara dipetik (plucking) atau digenjreng (strumming) menggunakan jari maupun pick (plektrum).',
          'Bunyi gitar dihasilkan dari getaran senar yang direntangkan di antara nut dan bridge. Pada gitar akustik, getaran tersebut diperkuat oleh rongga resonansi kayu (soundbox), sedangkan pada gitar elektrik, getaran senar ditangkap oleh pickup magnetik dan diperkuat melalui amplifier.',
        ],
        keyPoints: [
          'Masuk dalam keluarga instrumen chordophone (sumber bunyi dari dawai).',
          'Mampu memainkan melodi tunggal (lead) maupun harmoni/akor sekaligus (rhythm).',
          'Rentang nada standar gitar mencakup lebih dari 3,5 oktaf.',
        ],
        practiceTip: 'Petik satu senar terbuka dan rasakan bagaimana getaran merambat dari senar ke body gitar.',
      },
      {
        id: 'g-m1-2',
        title: 'Sejarah Singkat Gitar',
        summary: 'Evolusi gitar dari instrumen kuno hingga gitar modern.',
        content: [
          'Akar sejarah gitar dapat ditelusuri ke instrumen petik kuno seperti lute dan vihuela di Eropa serta oud di Timur Tengah. Pada abad ke-19, pembuat gitar asal Spanyol, Antonio de Torres Jurado, merancang struktur modern gitar klasik dengan ukuran body lebih besar dan fan bracing yang menjadi standar hingga hari ini.',
          'Memasuki abad ke-20, kebutuhan volume suara yang lebih keras di panggung orkestra dan jazz melahirkan gitar akustik bersenar baja (steel-string) serta gitar elektrik solid-body yang dipelopori oleh tokoh seperti Les Paul dan Leo Fender.',
        ],
        keyPoints: [
          'Antonio de Torres (abad ke-19) membentuk desain gitar klasik modern.',
          'Steel-string acoustic berkembang pesat untuk folk, country, dan pop.',
          'Gitar elektrik solid-body merevolusi musik rock, blues, jazz, hingga metal.',
        ],
        practiceTip: 'Dengarkan perbedaan karakter suara gitar nilon klasik, steel-string akustik, dan gitar elektrik.',
      },
      {
        id: 'g-m1-3',
        title: 'Jenis Gitar Akustik',
        summary: 'Perbedaan gitar klasik (nylon) dan gitar akustik steel-string.',
        content: [
          'Gitar Akustik Klasik menggunakan senar nilon, memiliki neck yang lebih lebar, dan menghasilkan suara yang lembut, hangat, serta bulat. Instrumen ini ideal untuk musik klasik, flamenco, dan fingerstyle lembut.',
          'Gitar Akustik Steel-String (seperti tipe Dreadnought, Concert, atau Jumbo) memakai senar baja yang menghasilkan suara lebih nyaring, terang (bright), dan sustain lebih panjang—sangat populer untuk strumming pop, folk, dan rock akustik.',
        ],
        keyPoints: [
          'Classical Guitar: senar nilon, neck lebar, karakter hangat dan lembut.',
          'Steel-String Acoustic: senar baja, neck lebih ramping, proyeksi suara kuat dan jernih.',
          'Acoustic-Electric: gitar akustik yang dilengkapi preamp/pickup untuk dihubungkan ke sound system.',
        ],
        practiceTip: 'Perhatikan ketegangan senar: senar nilon lebih empuk bagi pemula, sementara steel-string melatih kekuatan jari lebih cepat.',
      },
      {
        id: 'g-m1-4',
        title: 'Jenis Gitar Elektrik',
        summary: 'Solid-body, semi-hollow, dan karakter pickup gitar elektrik.',
        content: [
          'Gitar Elektrik Solid-Body memiliki body kayu pejal tanpa rongga besar sehingga tahan terhadap feedback pada volume tinggi. Contoh ikoniknya adalah model Stratocaster, Telecaster, dan Les Paul.',
          'Gitar Semi-Hollow dan Hollow-Body memiliki ruang resonansi parsial yang memberikan karakter suara lebih hangat dan berkayu (woody), sehingga sangat disukai oleh gitaris jazz dan blues.',
        ],
        keyPoints: [
          'Single-Coil Pickup: suara jernih, tajam, dan artikulatif (khas funk, blues, pop).',
          'Humbucker Pickup: suara lebih tebal, hangat, minim noise (khas rock, jazz, metal).',
          'Membutuhkan amplifier atau audio interface untuk mengeluarkan suara optimal.',
        ],
        practiceTip: 'Cobalah memindahkan posisi pickup selector switch pada gitar elektrik untuk mendengar perubahan tone dari neck ke bridge.',
      },
      {
        id: 'g-m1-5',
        title: 'Bagian-Bagian Gitar',
        summary: 'Mengenal anatomi utama gitar dari headstock hingga bridge.',
        content: [
          'Secara garis besar, gitar terbagi menjadi tiga zona utama: Headstock (kepala gitar), Neck (leher gitar), dan Body (badan gitar).',
          'Setiap bagian memiliki peran mekanis dan akustik yang saling berkaitan untuk menjaga kestabilan nada, kenyamanan tangan, dan kualitas resonansi.',
        ],
        keyPoints: [
          'Headstock & Tuning Pegs (Machine Heads)',
          'Nut & Fretboard (Fingerboard) beserta Fret Wires & Position Inlays',
          'Neck & Neck Joint / Heel',
          'Body, Soundhole (akustik) / Pickups & Knobs (elektrik), Bridge & Saddle',
        ],
        practiceTip: 'Tunjuk setiap bagian pada gitarmu sendiri sambil menyebutkan namanya satu per satu.',
        showPartsDiagram: true,
      },
      {
        id: 'g-m1-6',
        title: 'Fungsi Setiap Bagian Gitar',
        summary: 'Memahami tugas mekanis dan akustik setiap komponen gitar.',
        content: [
          'Tuning Pegs berfungsi mengencangkan atau mengendurkan senar untuk mengatur tinggi-rendah nada (pitch). Nut menahan posisi senar di ujung atas fretboard dan menentukan jarak antar senar.',
          'Fret Wire adalah bilah logam di sepanjang fretboard yang memendekkan panjang getar senar saat ditekan sehingga menghasilkan nada yang berbeda secara presisi. Bridge dan Saddle meneruskan getaran senar ke body gitar (atau menjaga ketinggian aksi senar menuju pickup pada gitar elektrik).',
        ],
        keyPoints: [
          'Truss Rod (di dalam neck): menjaga kelurusan neck terhadap tarikan senar.',
          'Pickup Selector & Potentiometer (Volume/Tone): membentuk karakter suara gitar elektrik.',
          'Strap Pin: pengait sabuk gitar saat bermain sambil berdiri.',
        ],
        practiceTip: 'Jangan pernah memutar truss rod sembarangan; kenali fungsi kontrol volume, tone, dan tuning pegs terlebih dahulu.',
      },
      {
        id: 'g-m1-7',
        title: 'Cara Memegang Gitar',
        summary: 'Postur duduk dan berdiri yang ergonomis agar bebas cedera.',
        content: [
          'Untuk postur kasual (tangan kanan memetik), lekukan bawah body gitar diletakkan di atas paha kanan dengan posisi gitar tegak menempel nyaman ke tubuh—bukan dimiringkan menghadap ke atas agar Anda tidak membungkuk.',
          'Pada postur klasik (terutama dengan footstool), gitar diletakkan di paha kiri sehingga posisi neck sedikit naik sekitar 45 derajat, membuat pergelangan tangan kiri tetap lurus dan rileks.',
        ],
        keyPoints: [
          'Jaga punggung tetap tegak dan bahu rileks, tidak terangkat.',
          'Ibu jari tangan kiri (fretting hand) bertumpu di belakang neck, bukan mencengkeram ke atas secara berlebihan.',
          'Gunakan strap yang disesuaikan tingginya saat berlatih berdiri agar posisi gitar sama nyamannya seperti saat duduk.',
        ],
        practiceTip: 'Berlatihlah di depan cermin selama 2 menit untuk memastikan bahu dan pergelangan tangan tidak tegang.',
      },
      {
        id: 'g-m1-8',
        title: 'Cara Menyetem Gitar',
        summary: 'Panduan menyetem Standard Tuning (E-A-D-G-B-E) secara akurat.',
        content: [
          'Menyetem gitar (tuning) adalah langkah wajib sebelum bermain. Pada Standard Tuning, keenam senar dari yang paling tebal (senar 6) hingga paling tipis (senar 1) disetem ke nada: E2 - A2 - D3 - G3 - B3 - E4.',
          'Anda dapat menyetem menggunakan chromatic/clip-on tuner (paling akurat), referensi nada digital (klik tombol nada di bawah ini), atau metode relatif fret ke-5 (menyamakan senar 6 fret 5 dengan senar 5 terbuka, dst., kecuali senar 3 fret 4 untuk senar 2 terbuka).',
        ],
        keyPoints: [
          'Selalu stem dari nada lebih rendah naik ke nada target (tune up) agar senar tidak mudah kendur.',
          'Gunakan acuan standar A4 = 440 Hz.',
          'Periksa ulang tuning setelah memasang senar baru karena senar baru masih mengalami peregangan.',
        ],
        practiceTip: 'Klik setiap tombol nada Standard Tuning di bawah ini dan samakan pitch senar gitarmu satu per satu.',
        showTuningReference: true,
      },
    ],
  },
  {
    id: 'module-02',
    number: 'MODULE 02',
    title: 'GUITAR FUNDAMENTALS',
    subtitle: 'Teknik Dasar Tangan Kiri, Tangan Kanan, dan Membaca Diagram',
    level: 'Beginner',
    description:
      'Membangun fondasi motorik yang benar: menghafal enam senar, posisi jari yang efisien, teknik memetik, strumming yang stabil, serta membaca diagram chord.',
    topics: [
      {
        id: 'g-m2-1',
        title: 'Mengenal Enam Senar Gitar',
        summary: 'Penomoran senar dari 1 (paling tipis) hingga 6 (paling tebal).',
        content: [
          'Penomoran senar gitar selalu dihitung dari bawah ke atas (dari senar paling tipis ke senar paling tebal). Senar 1 adalah senar paling tipis bernada tinggi (high e), sedangkan Senar 6 adalah senar paling tebal bernada rendah (low E).',
          'Menguasai urutan senar sangat krusial saat membaca chord diagram, tablature (TAB), maupun instruksi permainan.',
        ],
        keyPoints: [
          'Senar 1 (e): Paling tipis, nada tertinggi (E4).',
          'Senar 2 (B), Senar 3 (G), Senar 4 (D), Senar 5 (A).',
          'Senar 6 (E): Paling tebal, nada terendah (E2).',
        ],
        practiceTip: 'Ucapkan urutan E - A - D - G - B - e sambil memetik senar 6 ke senar 1 dengan mata tertutup.',
      },
      {
        id: 'g-m2-2',
        title: 'Standard Tuning',
        summary: 'Mengapa gitar disetem E-A-D-G-B-E dan hubungan interval antar senarnya.',
        content: [
          'Standard Tuning (E - A - D - G - B - e) dirancang agar jari tangan kiri dapat menjangkau tangga nada dan chord secara ergonomis. Hampir semua senar berjarak Perfect 4th (5 fret/semitone), kecuali jarak antara senar 3 (G) dan senar 2 (B) yang berjarak Major 3rd (4 fret/semitone).',
          'Pengecualian interval pada senar G ke B inilah alasan mengapa bentuk chord dan pola scale bergeser 1 fret saat melewati senar ke-2.',
        ],
        keyPoints: [
          'E2 -> A2 (+5 semitone / Perfect 4th)',
          'A2 -> D3 (+5 semitone / Perfect 4th)',
          'D3 -> G3 (+5 semitone / Perfect 4th)',
          'G3 -> B3 (+4 semitone / Major 3rd — pengecualian!)',
          'B3 -> E4 (+5 semitone / Perfect 4th)',
        ],
        practiceTip: 'Bandingkan bunyi fret ke-5 pada senar 6, 5, 4, 2 dengan senar terbuka di bawahnya, dan fret ke-4 pada senar 3.',
        showTuningReference: true,
      },
      {
        id: 'g-m2-3',
        title: 'Posisi Jari',
        summary: 'Penomoran jari tangan kiri (1-2-3-4) dan titik tekan fret yang bersih.',
        content: [
          'Pada tangan kiri (fretting hand), jari diberi nomor: 1 = Telunjuk, 2 = Jari Tengah, 3 = Jari Manis, dan 4 = Kelingking. Ibu jari (T) menopang di belakang neck.',
          'Tekan senar tepat di belakang kawat fret (bukan di tengah ruang fret dan bukan di atas kawatnya) menggunakan ujung jari (fingertip) yang melengkung agar tidak menyentuh dan meredam senar di bawahnya.',
        ],
        keyPoints: [
          'Tekan sedekat mungkin di belakang fret wire untuk suara jernih tanpa fret buzz.',
          'Lengkungan jari yang baik mencegah senar terbuka di sebelahnya menjadi mati (muted).',
          'Gunakan tenaga secukupnya—hindari menekan terlalu keras yang membuat nada menjadi fals (sharp).',
        ],
        practiceTip: 'Lakukan latihan menekan satu nada per fret secara perlahan dan pastikan setiap nada berbunyi bersih tanpa berdengung.',
      },
      {
        id: 'g-m2-4',
        title: 'Teknik Memetik (Plucking & Picking)',
        summary: 'Dasar memetik satu senar dengan pick maupun jari.',
        content: [
          'Saat menggunakan pick (plektrum), pegang pick secara rileks di antara sisi samping jari telunjuk yang ditekuk dan bantalan ibu jari, dengan ujung pick menonjol sekitar 3–5 mm. Gerakkan dari pergelangan tangan, bukan seluruh lengan.',
          'Saat memetik dengan jari (tanpa pick), ibu jari (p) bertugas memetik senar bass 6, 5, dan 4, sedangkan jari telunjuk (i), tengah (m), dan manis (a) masing-masing bertanggung jawab pada senar 3, 2, dan 1.',
        ],
        keyPoints: [
          'Downstroke: gerakan memetik ke arah bawah (lantai).',
          'Upstroke: gerakan memetik ke arah atas (langit-langit).',
          'Jaga sudut pick sedikit miring (pick slanting) agar pick meluncur mulus melewati senar.',
        ],
        practiceTip: 'Latih memetik senar terbuka 6 hingga 1 dengan gerakan down-up yang konsisten menggunakan metronome 60 BPM.',
      },
      {
        id: 'g-m2-5',
        title: 'Teknik Strumming',
        summary: 'Pola genjrengan yang dinamis dan menjaga alur ritme tetap mengalir.',
        content: [
          'Strumming yang baik berasal dari ayunan pergelangan tangan yang lentur seperti mengetuk pintu atau mengibaskan air dari tangan. Tangan kanan harus tetap bergerak naik-turun mengikuti ketukan (pendulum motion) meski pada beberapa ketukan tidak menyentuh senar.',
          'Pola strumming dasar 4/4 yang wajib dikuasai: Down - Down - Up - Up - Down - Up (D - D - U - U - D - U).',
        ],
        keyPoints: [
          'Downstrum memukul senar dari bass ke treble; upstrum sering hanya menyentuh 3–4 senar terbawah.',
          'Pertahankan gerak konstan pergelangan tangan agar tempo tidak melambat atau terburu-buru.',
          'Atur dinamika: ketukan 2 dan 4 dapat diberi aksen sedikit lebih tegas untuk groove yang hidup.',
        ],
        practiceTip: 'Redam semua senar dengan tangan kiri (percussive mute) lalu latih pola D - D - U - U - D - U bersama Digital Metronome.',
      },
      {
        id: 'g-m2-6',
        title: 'Latihan Koordinasi Tangan',
        summary: 'Sinkronisasi tangan kiri dan tangan kanan lewat latihan kromatik 1-2-3-4.',
        content: [
          'Kesalahan umum pemula adalah tangan kanan sudah memetik sebelum jari tangan kiri selesai menekan fret, atau sebaliknya. Latihan kromatik "Spider Exercise" (1-2-3-4) melatih sinkronisasi presisi kedua tangan.',
          'Letakkan jari 1-2-3-4 pada fret 1-2-3-4 (atau mulai di fret 5 agar jaraknya lebih nyaman) di senar 6, petik satu per satu secara bergantian down-up, lalu pindah ke senar 5 hingga senar 1.',
        ],
        keyPoints: [
          'Kecepatan tidak penting di awal; utamakan akurasi bunyi dan ketepatan waktu.',
          'Angkat jari seminimal mungkin dari fretboard (economy of motion).',
          'Lakukan 5 menit setiap kali pemanasan sebelum berlatih lagu.',
        ],
        practiceTip: 'Mulailah di fret 5-6-7-8 pada 60 BPM agar jari lebih nyaman sebelum pindah ke fret 1-2-3-4.',
      },
      {
        id: 'g-m2-7',
        title: 'Membaca Diagram Chord',
        summary: 'Cara membaca grid senar, fret, simbol X, O, nomor jari, dan garis barre.',
        content: [
          'Diagram chord adalah peta vertikal fretboard gitar dilihat dari depan. Garis vertikal mewakili enam senar dari kiri (Senar 6 / Low E) ke kanan (Senar 1 / High e). Garis horizontal mewakili fret.',
          'Simbol "O" di atas nut berarti senar dimainkan terbuka (open string). Simbol "X" berarti senar tidak boleh dibunyikan (muted). Lingkaran berisi angka menunjukkan jari mana yang menekan fret tersebut.',
        ],
        keyPoints: [
          'Garis paling kiri = Senar 6 (E tebal); garis paling kanan = Senar 1 (e tipis).',
          'Angka di dalam titik = Jari 1 (telunjuk), 2 (tengah), 3 (manis), 4 (kelingking).',
          'Garis tebal melintang (atau huruf angka fret di samping, misal "3fr") menunjukkan posisi barre chord.',
        ],
        practiceTip: 'Buka halaman Chord Library dan baca diagram C, G, Am, dan Em sambil mencocokkan posisi jarimu.',
      },
    ],
  },
  {
    id: 'module-03',
    number: 'MODULE 03',
    title: 'GUITAR CHORDS',
    subtitle: 'Memahami Bentuk Chord, Posisi Jari, dan Progresi Harmonis',
    level: 'Beginner',
    description:
      'Kumpulan lengkap jenis chord gitar mulai dari triad mayor/minor, seventh chords, suspended, barre chords hingga bagaimana merangkainya menjadi progresi lagu. Lengkap dengan diagram jari interaktif dan audio preview.',
    topics: [
      {
        id: 'g-m3-1',
        title: 'Major Chords',
        summary: 'Chord mayor dasar yang ceria dan stabil dengan formula 1 - 3 - 5.',
        content: [
          'Major chord dibentuk dari nada Root (1), Major 3rd (3), dan Perfect 5th (5). Karakter suaranya cerah, kokoh, dan menjadi fondasi sebagian besar lagu pop dan folk.',
          'Lima bentuk open major chord utama membentuk sistem CAGED (C, A, G, E, D) yang kelak dapat digeser ke seluruh fretboard.',
        ],
        keyPoints: [
          'Formula: 1 - 3 - 5',
          'Open shapes wajib: C, D, E, G, A.',
          'Pastikan setiap senar yang tidak bertanda X berbunyi jernih.',
        ],
        practiceTip: 'Latih perpindahan C -> G -> D -> A dengan tempo pelan sambil menjaga senar bass tetap akurat.',
        chordIds: ['c-major', 'd-major', 'e-major', 'g-major', 'a-major'],
      },
      {
        id: 'g-m3-2',
        title: 'Minor Chords',
        summary: 'Chord minor berkarakter emosional dengan formula 1 - b3 - 5.',
        content: [
          'Perbedaan tunggal antara Major chord dan Minor chord terletak pada nada ke-3 yang diturunkan setengah nada (minor 3rd / b3). Perubahan satu semitone ini mengubah nuansa dari terang menjadi melankolis atau serius.',
          'Tiga open minor chord utama untuk pemula adalah Am, Em, dan Dm.',
        ],
        keyPoints: [
          'Formula: 1 - b3 - 5',
          'Open shapes wajib: Am, Em, Dm.',
          'Bandingkan bentuk E dengan Em, serta A dengan Am untuk melihat pergeseran 1 semitone nada ke-3.',
        ],
        practiceTip: 'Mainkan E lalu langsung angkat jari telunjuk menjadi Em untuk mendengar kontras Mayor vs Minor.',
        chordIds: ['a-minor', 'e-minor', 'd-minor'],
      },
      {
        id: 'g-m3-3',
        title: 'Dominant Seventh (7)',
        summary: 'Chord dominan berenergi blues/jazz yang menciptakan tarikan resolusi.',
        content: [
          'Dominant Seventh chord menambahkan nada Minor 7th (b7) di atas Major triad (1 - 3 - 5 - b7). Kombinasi interval antara nada ke-3 dan b7 membentuk tritone yang penuh ketegangan musikal dan ingin pulang ke chord root (I).',
          'Sangat identik dengan musik blues 12-bar, rock & roll, funk, dan turnaround jazz.',
        ],
        keyPoints: [
          'Formula: 1 - 3 - 5 - b7',
          'Contoh klasik: G7 menuju C, E7 menuju A, A7 menuju D.',
          'Memberikan warna bluesy dan dorongan harmonis yang kuat.',
        ],
        practiceTip: 'Mainkan G7 selama 4 ketukan lalu selesaikan ke C Major untuk merasakan efek resolusi.',
        chordIds: ['g7', 'c7', 'd7', 'e7', 'a7', 'b7'],
      },
      {
        id: 'g-m3-4',
        title: 'Major Seventh (maj7)',
        summary: 'Chord bernuansa dreamy, hangat, dan elegan dengan formula 1 - 3 - 5 - 7.',
        content: [
          'Major Seventh chord menambahkan nada Major 7th (hanya setengah nada di bawah oktaf root) ke dalam Major triad. Suaranya lembut, atmosferik, dan sangat sering dipakai dalam musik jazz, bossa nova, lo-fi, dan city pop.',
        ],
        keyPoints: [
          'Formula: 1 - 3 - 5 - 7',
          'Cmaj7 dan Fmaj7 bahkan lebih mudah ditekan daripada versi barre-nya.',
          'Cocok sebagai pengganti chord I atau IV untuk nuansa lebih mewah.',
        ],
        practiceTip: 'Coba ganti progresi C - F biasa menjadi Cmaj7 - Fmaj7 dan dengarkan perubahan suasananya.',
        chordIds: ['cmaj7', 'fmaj7', 'gmaj7', 'amaj7', 'dmaj7'],
      },
      {
        id: 'g-m3-5',
        title: 'Minor Seventh (m7)',
        summary: 'Chord minor yang lebih ringan, soulful, dan mengalir (1 - b3 - 5 - b7).',
        content: [
          'Minor Seventh chord memadukan Minor triad dengan nada Minor 7th (b7). Dibandingkan minor triad biasa yang terkadang terasa berat, m7 terdengar lebih hangat, modern, dan mengalir halus pada progresi R&B, soul, dan pop.',
        ],
        keyPoints: [
          'Formula: 1 - b3 - 5 - b7',
          'Am7 dan Em7 memanfaatkan senar terbuka sehingga berbunyi sangat luas.',
          'Sering berfungsi sebagai chord ii7 atau vi7 dalam harmoni modern.',
        ],
        practiceTip: 'Latih progresi Dm7 - G7 - Cmaj7 yang merupakan fondasi harmoni jazz dan pop modern.',
        chordIds: ['am7', 'dm7', 'em7', 'bm7'],
      },
      {
        id: 'g-m3-6',
        title: 'Suspended Chords (sus2 & sus4)',
        summary: 'Chord netral tanpa nada ke-3 yang menghasilkan ketegangan manis.',
        content: [
          'Pada Suspended chord, nada ke-3 dihilangkan dan digantikan oleh nada ke-2 (sus2: 1 - 2 - 5) atau nada ke-4 (sus4: 1 - 4 - 5). Karena tidak memiliki nada ke-3, chord suspended tidak bersifat mayor maupun minor.',
          'Biasanya digunakan untuk menambah gerak melodi di dalam satu chord sebelum kembali ke triad aslinya.',
        ],
        keyPoints: [
          'Sus2: 1 - 2 - 5 (terbuka, berkilau).',
          'Sus4: 1 - 4 - 5 (menahan ketegangan menuju nada ke-3).',
          'Sangat efektif memperkaya pola strumming akustik pada chord D dan A.',
        ],
        practiceTip: 'Mainkan pola D -> Dsus4 -> D -> Dsus2 -> D secara berulang saat melakukan strumming.',
        chordIds: ['dsus2', 'dsus4', 'asus2', 'csus4'],
      },
      {
        id: 'g-m3-7',
        title: 'Barre Chords',
        summary: 'Satu jari telunjuk sebagai pengganti nut untuk memainkan chord di seluruh neck.',
        content: [
          'Barre chord menggunakan jari telunjuk (jari 1) yang menekan beberapa atau seluruh senar pada satu fret secara bersamaan (seperti capo berjalan), sementara jari lainnya membentuk pola E-shape atau A-shape.',
          'Menguasai barre chord membuka akses menuju seluruh 12 nada pada gitar (F, F#, Bb, Cm, Bm, dan lainnya).',
        ],
        keyPoints: [
          'Gunakan sisi samping tulang jari telunjuk yang lebih keras, bukan bagian bantalan empuk yang rata.',
          'Tarik siku sedikit ke arah tubuh dan posisikan ibu jari tepat di belakang telunjuk.',
          'Mulai berlatih bentuk F atau Bm di fret ke-5 dulu (misal A Major barre di fret 5) karena jarak fret lebih sempit.',
        ],
        practiceTip: 'Lakukan teknik "rolling finger" pada telunjuk agar semua senar di bawah barre berbunyi bersih.',
        chordIds: ['f-major', 'b-major', 'b-minor', 'c-minor', 'f-minor', 'g-minor'],
      },
      {
        id: 'g-m3-8',
        title: 'Chord Progression',
        summary: 'Merangkai beberapa chord menjadi alur lagu yang utuh.',
        content: [
          'Chord progression adalah urutan chord yang dimainkan berurutan untuk membangun alur harmoni, ketegangan, dan penyelesaian sebuah lagu.',
          'Salah satu progresi paling populer di dunia musik adalah I - V - vi - IV (pada nada dasar C: C - G - Am - F, atau pada G: G - D - Em - C).',
        ],
        keyPoints: [
          'I - V - vi - IV (Pop Anthem): C - G - Am - F',
          'I - vi - IV - V (Classic 50s): G - Em - C - D',
          'ii - V - I (Jazz Standard): Dm7 - G7 - Cmaj7',
        ],
        practiceTip: 'Latih perpindahan G - D - Em - C dengan 4 ketukan per chord tanpa menghentikan tangan kanan.',
        chordIds: ['c-major', 'g-major', 'a-minor', 'f-major'],
      },
    ],
  },
  {
    id: 'module-04',
    number: 'MODULE 04',
    title: 'GUITAR TECHNIQUES',
    subtitle: 'Ekspresi, Artikulasi, dan Teknik Permainan Gitar Modern',
    level: 'Intermediate',
    description:
      'Mengubah nada-nada biasa menjadi permainan gitar yang ekspresif, dinamis, dan berkarakter melalui teknik picking, legato, ekspresi pitch, hingga arpeggio.',
    topics: [
      {
        id: 'g-m4-1',
        title: 'Alternate Picking',
        summary: 'Teknik memetik bergantian Down-Up secara konsisten untuk kecepatan dan presisi.',
        content: [
          'Alternate picking adalah teknik memetik senar secara bergantian ke bawah (downstroke) dan ke atas (upstroke) secara terus-menerus tanpa memutus pola, baik saat bermain di satu senar maupun berpindah antar senar.',
          'Teknik ini meminimalkan gerakan sia-sia dan menjadi fondasi utama bagi lead guitar maupun riff ritmis cepat.',
        ],
        keyPoints: [
          'Selalu mulai ketukan utama dengan downstroke dan ketukan "and" (upbeat) dengan upstroke.',
          'Gunakan gerakan pergelangan tangan yang kecil dan efisien.',
          'Jaga konsistensi volume antara pukulan down dan up.',
        ],
        practiceTip: 'Latih pola 1-2-3-4 dengan strict alternate picking (D-U-D-U) pada metronome bertahap dari 70 ke 110 BPM.',
      },
      {
        id: 'g-m4-2',
        title: 'Fingerstyle',
        summary: 'Memainkan bass, harmoni, dan melodi secara bersamaan dengan jari.',
        content: [
          'Fingerstyle memungkinkan satu gitar terdengar seperti sebuah band mini karena jari jempol (p) memainkan garis bass yang stabil sementara jari i, m, dan a memetik pola akor dan melodi utama.',
          'Pola klasik seperti Travis Picking memadukan bass bergantian (alternating bass) pada senar 6-4 atau 5-4 dengan melodi sinkopasi pada senar atas.',
        ],
        keyPoints: [
          'Posisi tangan kanan membentuk lengkungan alami di atas soundhole atau pickup.',
          'Jari p mengarah ke depan, sedangkan jari i-m-a menarik ke arah telapak tangan.',
          'Kemandirian ibu jari adalah kunci utama kelancaran fingerstyle.',
        ],
        practiceTip: 'Latih pola p - i - m - a - m - i pada chord Em dan Am hingga mengalir otomatis.',
      },
      {
        id: 'g-m4-3',
        title: 'Hammer-on',
        summary: 'Membunyikan nada lebih tinggi dengan mengetuk fretboard tanpa memetik ulang.',
        content: [
          'Hammer-on adalah teknik legato di mana nada pertama dipetik secara normal, lalu nada kedua yang lebih tinggi pada senar yang sama dibunyikan dengan cara mengetukkan jari tangan kiri secara cepat dan tegas ke fret target.',
          'Dalam notasi TAB, hammer-on ditulis dengan huruf "h", misalnya 5h7.',
        ],
        keyPoints: [
          'Kekuatan ketukan datang dari jari yang turun cepat seperti palu kecil, bukan dari dorongan lengan.',
          'Pastikan jari mendarat tepat di belakang kawat fret.',
          'Volume nada hasil hammer-on harus seimbang dengan nada yang dipetik.',
        ],
        practiceTip: 'Pada senar 3, petik fret 5 dengan jari 1 lalu lakukan hammer-on tegas ke fret 7 dengan jari 3.',
      },
      {
        id: 'g-m4-4',
        title: 'Pull-off',
        summary: 'Membunyikan nada lebih rendah dengan menarik senar oleh jari tangan kiri.',
        content: [
          'Pull-off adalah kebalikan dari hammer-on. Kedua jari sudah bersiap di fretboard (nada tinggi dan nada target yang lebih rendah). Setelah nada tinggi dipetik, jari atas ditarik sedikit ke bawah (seperti mencubit lembut senar) sehingga nada di bawahnya ikut berbunyi jelas.',
          'Dalam notasi TAB, pull-off ditulis dengan huruf "p", misalnya 7p5.',
        ],
        keyPoints: [
          'Jangan sekadar mengangkat jari ke atas—lakukan sedikit tarikan ke arah bawah agar senar kembali bergetar.',
          'Jari yang menahan nada lebih rendah harus sudah menempel kokoh sebelum pull-off dilakukan.',
        ],
        practiceTip: 'Gabungkan hammer-on dan pull-off (5h7p5) dalam satu petikan awal untuk melatih kelancaran legato.',
      },
      {
        id: 'g-m4-5',
        title: 'Slide',
        summary: 'Menggeser jari di sepanjang senar dari satu fret ke fret lain tanpa melepas tekanan.',
        content: [
          'Slide menciptakan transisi nada yang mulus (glissando) dengan cara memetik nada awal lalu menggeser jari sepanjang senar menuju fret tujuan sambil mempertahankan tekanan agar senar tetap berbunyi.',
          'Terdapat Legato Slide (nada tujuan tidak dipetik ulang) dan Shift Slide (nada tujuan kembali dipetik saat tiba).',
        ],
        keyPoints: [
          'Arahkan pandangan mata ke fret tujuan sebelum jari bergerak agar berhenti akurat.',
          'Kurangi sedikit tekanan saat meluncur namun tetap jaga kontak senar dengan fret.',
        ],
        practiceTip: 'Latih slide dari fret 5 ke fret 7 dan ke fret 9 pada senar G sambil menyanyikan nadanya.',
      },
      {
        id: 'g-m4-6',
        title: 'Bend',
        summary: 'Mendorong atau menarik senar untuk menaikkan pitch secara ekspresif.',
        content: [
          'String bending adalah salah satu teknik paling ikonik pada gitar untuk meniru ekspresi vokal manusia. Dengan mendorong senar ke atas (senar 1–3) atau menarik ke bawah (senar 4–6), tegangan senar bertambah sehingga nadanya naik.',
          'Jenis bend paling umum adalah Half-step bend (naik 1 fret) dan Full-step bend (naik 2 fret).',
        ],
        keyPoints: [
          'Selalu bantu jari utama dengan 1–2 jari di belakangnya sebagai penopang kekuatan.',
          'Sumber tenaga berasal dari rotasi pergelangan tangan (seperti memutar kenop pintu), bukan meluruskan jari.',
          'Gunakan telinga untuk memastikan puncak bend mencapai nada target secara in-tune!',
        ],
        practiceTip: 'Petik dulu fret 9 senar 3 sebagai acuan nada, lalu lakukan full bend pada fret 7 hingga pitch-nya tepat sama dengan fret 9.',
      },
      {
        id: 'g-m4-7',
        title: 'Vibrato',
        summary: 'Osilasi pitch halus yang memberi nyawa dan sustain pada nada panjang.',
        content: [
          'Vibrato adalah variasi naik-turun nada yang cepat, teratur, dan halus pada satu nada yang ditahan. Vibrato yang baik membuat suara gitar terdengar bernyanyi dan profesional.',
          'Bentuk paling efektif adalah Wrist Vibrato (rotasi pergelangan tangan mendorong senar sedikit naik lalu kembali ke posisi netral berulang-ulang).',
        ],
        keyPoints: [
          'Kontrol lebar (depth) dan kecepatan (speed) vibrato sesuai tempo lagu.',
          'Pastikan nada selalu kembali ke titik pitch netral agar tidak terdengar fals.',
        ],
        practiceTip: 'Tahan nada pada fret 7 senar 3 selama 4 ketukan, mulailah menambahkan vibrato secara perlahan di ketukan ke-2.',
      },
      {
        id: 'g-m4-8',
        title: 'Palm Muting',
        summary: 'Meredam senar di dekat bridge untuk menghasilkan suara ritmis yang ketat dan punchy.',
        content: [
          'Palm muting dilakukan dengan meletakkan sisi luar telapak tangan kanan (bagian bawah jari kelingking) secara ringan tepat di atas bridge saddle tempat senar bertumpu.',
          'Teknik ini menghasilkan karakter suara yang perkusif, fokus pada low-end, dan menjadi tulang punggung permainan rock, punk, metal, maupun pop modern.',
        ],
        keyPoints: [
          'Jika posisi tangan terlalu maju ke soundhole/neck, nada akan mati total.',
          'Jika terlalu mundur ke belakang bridge, tidak terjadi peredaman.',
          'Kombinasikan pukulan palm mute dan open strum untuk menciptakan groove dinamis.',
        ],
        practiceTip: 'Mainkan power chord E5 dengan pola 7 ketukan palm-muted dan 1 ketukan terbuka penuh.',
      },
      {
        id: 'g-m4-9',
        title: 'Arpeggio',
        summary: 'Memetik nada-nada penyusun chord satu per satu secara berurutan.',
        content: [
          'Berasal dari kata Italia "arpeggiare" (memainkan seperti harpa), arpeggio berarti menguraikan nada-nada dalam sebuah chord secara berurutan alih-alih membunyikannya serempak.',
          'Arpeggio digunakan baik untuk pengiring balada yang lembut maupun untuk solo melodi yang mengikuti perubahan chord (chord-tone soloing).',
        ],
        keyPoints: [
          'Biarkan setiap nada tetap berdering (let ring) saat memainkan arpeggio pengiring.',
          'Untuk arpeggio melodi tunggal, redam senar sebelumnya agar nada terdengar jernih dan terpisah.',
        ],
        practiceTip: 'Pegang chord Cmaj7 lalu petik senar 5 - 4 - 3 - 2 - 1 - 2 - 3 - 4 secara merata.',
      },
    ],
  },
  {
    id: 'module-05',
    number: 'MODULE 05',
    title: 'GUITAR PRACTICE',
    subtitle: 'Rutinitas Latihan Terstruktur untuk Kemajuan Nyata',
    level: 'Intermediate',
    description:
      'Kumpulan latihan praktis harian untuk mengasah kecepatan pindah chord, ketepatan tempo bersama metronome, akurasi picking, strumming, penguasaan scale, dan koordinasi tangan.',
    topics: [
      {
        id: 'g-m5-1',
        title: 'Latihan Pergantian Chord',
        summary: 'Metode 1-Minute Chord Changes dan teknik Anchor Finger.',
        content: [
          'Kunci perpindahan chord yang cepat adalah melatih otot untuk membentuk posisi seluruh jari secara serempak (bukan meletakkan jari satu per satu) dan memanfaatkan "anchor finger"—jari yang tetap berada di tempat yang sama di antara dua chord.',
          'Contohnya, saat berpindah dari C ke Am, jari 1 (senar B fret 1) dan jari 2 (senar D fret 2) tidak perlu diangkat sama sekali.',
        ],
        keyPoints: [
          'Teknik 1-Minute Changes: hitung berapa kali perpindahan bersih dalam 60 detik dan catat peningkatannya.',
          'Visualisasikan bentuk chord berikutnya sebelum jari berpindah.',
          'Manfaatkan guide finger (jari yang bergeser di senar yang sama) seperti jari 3 pada D ke G.',
        ],
        practiceTip: 'Lakukan 1-Minute Changes antara G <-> C dan Am <-> F setiap hari selama 5 menit.',
      },
      {
        id: 'g-m5-2',
        title: 'Latihan Ketepatan Tempo',
        summary: 'Membangun internal clock dengan Digital Metronome dan subdivisi ketukan.',
        content: [
          'Gitaris yang hebat selalu bermain bersama tempo yang solid. Berlatih tanpa metronome sering membuat kita memperlambat bagian sulit dan mempercepat bagian mudah tanpa sadar.',
          'Gunakan Digital Metronome untuk melatih not seperempat (1 pukulan per klik), not seperdelapan (2 pukulan per klik: 1-and-2-and), hingga not seperenambelas (4 pukulan per klik).',
        ],
        keyPoints: [
          'Latih juga bermain dengan klik hanya pada ketukan 2 dan 4 (backbeat feel) untuk melatih groove internal.',
          'Jika tempo terasa kacau, turunkan BPM sebesar 15–20% hingga terkontrol penuh.',
        ],
        practiceTip: 'Buka Interactive Tools > Digital Metronome di 70 BPM dan mainkan chord progresi dengan strumming presisi.',
      },
      {
        id: 'g-m5-3',
        title: 'Latihan Picking',
        summary: 'Pola string-skipping dan alternate picking untuk akurasi tangan kanan.',
        content: [
          'Latihan picking yang efektif melatih dua hal: konsistensi pukulan down-up pada satu senar (tremolo control) dan akurasi perpindahan lintas senar (string crossing & string skipping).',
        ],
        keyPoints: [
          'Latihan 1: 4 pukulan alternate picking di setiap senar dari senar 6 ke senar 1.',
          'Latihan 2: String skipping (senar 6 -> senar 4 -> senar 5 -> senar 3) agar tangan kanan hafal jarak antar senar tanpa melihat.',
        ],
        practiceTip: 'Usahakan mata tetap melihat ke fretboard atau partitur, bukan ke tangan kanan saat berlatih picking.',
      },
      {
        id: 'g-m5-4',
        title: 'Latihan Strumming',
        summary: 'Menguasai aksen, muted strums, dan perubahan pola ritmis.',
        content: [
          'Agar permainan ritmis tidak terdengar datar seperti mesin, latih pengendalian aksen (memukul lebih keras di ketukan 2 dan 4) serta memasukkan "chuck/percussive mute" di antara strumming terbuka.',
        ],
        keyPoints: [
          'Pola Pop Dasar: D - D - U - U - D - U',
          'Pola Groove dengan Mute: D - X(mute) - U - U - X(mute) - U',
          'Latih dinamika dari pelan (piano) perlahan naik ke keras (forte) dalam 4 bar.',
        ],
        practiceTip: 'Rekam suara strumming Anda dengan ponsel selama 30 detik dan dengarkan apakah temponya stabil.',
      },
      {
        id: 'g-m5-5',
        title: 'Latihan Scale',
        summary: 'Mengubah hafalan pola scale menjadi frasa musik yang nyata.',
        content: [
          'Banyak pelajar gitar hanya memainkan scale naik-turun dari nada terendah ke tertinggi. Agar scale menjadi musik, latihlah dalam pola sekuens (seperti kelompok 3 nada atau 4 nada) dan akhiri setiap frasa pada nada penyusun chord yang sedang berbunyi.',
        ],
        keyPoints: [
          'Mulai dengan A Minor Pentatonic Position 1 (fret 5–8) dan C Major Scale.',
          'Mainkan pola naik-turun dalam urutan interval 3rds (1-3, 2-4, 3-5, dst.).',
          'Gunakan Scale Explorer untuk memvisualisasikan posisi nada di seluruh fretboard.',
        ],
        practiceTip: 'Nyalakan Scale Explorer di A Minor Pentatonic lalu latih membunyikan nada-nada root (A) sambil berimprovisasi 2 senar saja.',
      },
      {
        id: 'g-m5-6',
        title: 'Latihan Koordinasi Tangan',
        summary: 'Rutinitas 15 menit harian menggabungkan pemanasan, teknik, dan musikalitas.',
        content: [
          'Konsistensi 15–20 menit setiap hari jauh lebih efektif daripada berlatih 3 jam sekali seminggu. Susun sesi latihan agar mencakup pemanasan fisik, pengembangan teknik, teori/ear training, dan penerapan ke lagu nyata.',
        ],
        keyPoints: [
          'Menit 1–4: Pemanasan kromatik & peregangan ringan (1-2-3-4).',
          'Menit 5–9: Latihan pergantian chord / teknik fokus minggu ini (misal hammer-on atau barre).',
          'Menit 10–15: Mainkan scale atau progresi lagu bersama metronome.',
        ],
        practiceTip: 'Tandai setiap topik yang telah kamu praktikkan dengan tombol "Tandai Selesai" untuk memantau progres belajarmu.',
      },
    ],
  },
]

export const ALL_GUITAR_TOPIC_IDS = GUITAR_MODULES.flatMap((m) =>
  m.topics.map((t) => t.id),
)
