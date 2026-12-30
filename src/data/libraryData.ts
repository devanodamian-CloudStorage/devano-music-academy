export interface LibraryArticle {
  id: string;
  title: string;
  category: 'Guitar' | 'Music Theory' | 'Arrangement' | 'Live Experience';
  featured?: boolean;
  readTime: string;
  summary: string;
  content: string[];
  relatedIds: string[];
}

export const libraryArticles: LibraryArticle[] = [
  {
    id: 'lib-triad-fretboard',
    title: 'Memahami Triad: Cara Tercepat Menguasai Seluruh Fretboard Gitar',
    category: 'Music Theory',
    featured: true,
    readTime: '4 min read',
    summary: 'Mengapa memahami 3 nada dasar (1-3-5) jauh lebih efektif daripada sekadar menghafal ratusan bentuk chord.',
    content: [
      'Banyak pemain gitar pemula merasa kewalahan karena mencoba menghafal puluhan diagram chord tanpa memahami nada apa yang sebenarnya mereka tekan.',
      'Kuncinya ada pada Triad—chord tiga nada yang terdiri dari Root (1), Third (3), dan Fifth (5). Dengan mengetahui letak ketiga nada ini di senar 1, 2, dan 3, Anda bisa memainkan chord yang sama di berbagai posisi neck.',
      'Selain membuat permainan ritme lebih rapi, penguasaan triad juga membantu Anda menciptakan melodi improvisasi yang selalu selaras dengan perubahan chord.'
    ],
    relatedIds: ['lib-rhythm-dynamics', 'lib-pentatonic-expressive'],
  },
  {
    id: 'lib-rhythm-dynamics',
    title: 'Kekuatan Dinamika dan Ruang Bernapas dalam Permainan Gitar Akustik',
    category: 'Guitar',
    featured: true,
    readTime: '3 min read',
    summary: 'Teknik yang baik bukan hanya tentang kecepatan jari, tetapi bagaimana Anda mengontrol volume dan emosi.',
    content: [
      'Saat tampil secara live, terutama dalam format akustik yang intim, dinamika adalah senjata utama seorang gitaris.',
      'Memetik dengan lembut pada bagian verse lalu membangun intensitas strumming di bagian chorus menciptakan kontras emosional yang langsung dirasakan pendengar.',
      'Cobalah berlatih satu progresi chord sederhana dengan tiga level volume berbeda: sangat pelan, sedang, dan penuh.'
    ],
    relatedIds: ['lib-triad-fretboard', 'lib-stage-preparation'],
  },
  {
    id: 'lib-pentatonic-expressive',
    title: 'Membuat Minor Pentatonic Terdengar Lebih Musikal',
    category: 'Guitar',
    readTime: '4 min read',
    summary: 'Tiga cara sederhana mengubah tangga nada pentatonik yang kaku menjadi kalimat melodi yang hidup.',
    content: [
      'Tangga nada Minor Pentatonic sangat mudah dihafal, namun sering terdengar seperti latihan naik-turun jika dimainkan tanpa frasa.',
      'Pertama, gunakan teknik Call and Response—mainkan satu motif pendek lalu beri jeda sebelum menjawabnya. Kedua, tambahkan vibrato dan bending halus pada nada-nada panjang.',
      'Ketiga, selalu perhatikan chord yang sedang berbunyi dan akhiri kalimat melodi Anda pada salah satu nada penyusun chord tersebut.'
    ],
    relatedIds: ['lib-triad-fretboard', 'lib-song-arrangement'],
  },
  {
    id: 'lib-song-arrangement',
    title: 'Menata Aransemen Lagu Agar Tidak Monoton',
    category: 'Arrangement',
    readTime: '5 min read',
    summary: 'Panduan praktis membedakan tekstur Verse, Chorus, dan Bridge menggunakan voicing chord dan ritme.',
    content: [
      'Lagu dengan 4 chord yang diulang-ulang tetap bisa terdengar menarik jika aransemennya dinamis.',
      'Anda dapat membedakan register nada: gunakan open chord atau petikan di register rendah pada Verse, lalu gunakan voicing yang lebih terbuka atau strumming lebih lebar pada Chorus.',
      'Di bagian Bridge, coba ubah pola ritme atau gunakan chord minor relatif untuk memberi jeda emosional sebelum kembali ke puncak lagu.'
    ],
    relatedIds: ['lib-rhythm-dynamics', 'lib-pentatonic-expressive'],
  },
  {
    id: 'lib-stage-preparation',
    title: 'Catatan Persiapan Sebelum Tampil di Panggung Live',
    category: 'Live Experience',
    readTime: '3 min read',
    summary: 'Refleksi praktis dari pengalaman tampil di lingkungan sekolah hingga suasana live music.',
    content: [
      'Kesiapan di atas panggung dimulai jauh sebelum acara berlangsung. Pastikan gitar sudah disetem dengan akurat dan kondisi senar masih nyaman.',
      'Saat adrenalin naik, kecenderungan terbesar musisi adalah mempercepat tempo. Tarik napas, dengarkan ketukan awal dengan tenang, dan nikmati interaksi musikal bersama penonton.',
      'Setiap panggung—baik besar maupun kecil—adalah ruang belajar terbaik untuk mengasah kepekaan musikal.'
    ],
    relatedIds: ['lib-rhythm-dynamics'],
  },
];
