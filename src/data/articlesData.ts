export type ArticleCategory =
  | 'Guitar Fundamentals'
  | 'Music Theory'
  | 'Chords & Harmony'
  | 'Practice & Technique'
  | 'Music Journey & Stage'

export interface LibraryArticle {
  slug: string
  title: string
  category: ArticleCategory
  readTime: string
  publishedLabel: string
  featured: boolean
  excerpt: string
  author: string
  tags: string[]
  paragraphs: string[]
  keyTakeaways: string[]
  relatedSlugs: string[]
}

export const LIBRARY_ARTICLES: LibraryArticle[] = [
  {
    slug: 'memahami-triad-sebelum-menghafal-ratusan-chord',
    title: 'Pentingnya Memahami Triad Sebelum Menghafal Ratusan Shape Chord',
    category: 'Chords & Harmony',
    readTime: '4 menit baca',
    publishedLabel: 'Featured Essay',
    featured: true,
    author: 'Devano Damian Herdy',
    tags: ['Triads', 'Guitar Chords', 'Music Theory'],
    excerpt:
      'Mengapa menguasai 3 nada dasar (1 - 3 - 5) jauh lebih membebaskan permainan gitarmu daripada sekadar menghafal diagram jari.',
    paragraphs: [
      'Banyak pelajar gitar pemula merasa kewalahan saat melihat buku chord berisi ratusan posisi jari yang berbeda. Padahal di balik semua variasi bentuk tersebut, fondasi utamanya sangat sederhana: sebagian besar chord dasar hanyalah susunan tiga nada yang disebut Triad — Root (1), Third (3), dan Fifth (5).',
      'Ambil contoh chord C Major (C - E - G). Baik Anda memainkannya di open position (x32010), barre chord fret ke-3 (x35553), maupun triad ringkas di senar 1-2-3 fret ke-8, nada penyusunnya tetap sama. Yang berubah hanyalah register oktaf dan warna suaranya.',
      'Ketika Anda memahami hubungan interval antara 1, 3, dan 5, mengubah Major menjadi Minor cukup dengan menurunkan nada ke-3 sebanyak satu fret (1 - b3 - 5). Dari sinilah kreativitas mengiringi lagu dan menyusun aransemen mulai terbuka lebar.',
    ],
    keyTakeaways: [
      'Triad hanya terdiri dari 3 nada inti: Root (1), 3rd, dan 5th.',
      'Menurunkan nada ke-3 sebesar 1 semitone (1 fret) mengubah Major menjadi Minor.',
      'Mempelajari triad di senar 1-2-3 dan 2-3-4 membuat suara gitar lebih rapi saat bermain bersama band.',
    ],
    relatedSlugs: [
      'mengapa-jarak-senar-3-dan-2-berbeda',
      'cara-memilih-chord-diatonik-yang-cocok',
    ],
  },
  {
    slug: 'mengapa-jarak-senar-3-dan-2-berbeda',
    title: 'Mengapa Jarak Senar 3 (G) dan Senar 2 (B) pada Gitar Berbeda?',
    category: 'Guitar Fundamentals',
    readTime: '4 menit baca',
    publishedLabel: 'Featured Essay',
    featured: true,
    author: 'Devano Damian Herdy',
    tags: ['Standard Tuning', 'Fretboard', 'Intervals'],
    excerpt:
      'Mengungkap rahasia di balik Standard Tuning E-A-D-G-B-E dan alasan mengapa bentuk scale selalu bergeser 1 fret di senar B.',
    paragraphs: [
      'Jika Anda pernah menyetem gitar dengan metode fret ke-5, Anda pasti menyadari satu keunikan: untuk menyetem senar 5, 4, 3, dan 1, Anda menekan fret ke-5 senar di atasnya. Namun khusus untuk menyetem Senar 2 (B), Anda menekan fret ke-4 pada Senar 3 (G).',
      'Alasannya terletak pada struktur interval Standard Tuning. Jarak dari E ke A, A ke D, D ke G, dan B ke E semuanya berjarak Perfect 4th (5 semitone). Hanya jarak dari G ke B yang berjarak Major 3rd (4 semitone).',
      'Keunikan ini bukan tanpa alasan: tanpa pergeseran Major 3rd tersebut, bentuk open chord gitar seperti C, G, D, dan E akan terasa sangat meregang dan sulit dijangkau oleh jari manusia. Memahami pergeseran 1 fret ini membuat Anda tidak bingung saat memindahkan pola octave atau scale melintasi Senar 2.',
    ],
    keyTakeaways: [
      'Semua pasangan senar berdekatan berjarak Perfect 4th (5 fret), kecuali G ke B (Major 3rd / 4 fret).',
      'Pergeseran ini membuat bentuk chord terbuka nyaman dimainkan oleh tangan.',
      'Setiap pola melodi yang melintas dari senar G ke senar B perlu bergeser 1 fret ke arah body.',
    ],
    relatedSlugs: [
      'memahami-triad-sebelum-menghafal-ratusan-chord',
      'panduan-latihan-15-menit-untuk-pemula',
    ],
  },
  {
    slug: 'cara-memilih-chord-diatonik-yang-cocok',
    title: 'Cara Mengetahui Chord Apa Saja yang Cocok Bersama dalam Satu Kunci',
    category: 'Music Theory',
    readTime: '5 menit baca',
    publishedLabel: 'Latest Article',
    featured: true,
    author: 'Devano Damian Herdy',
    tags: ['Diatonic Chords', 'Songwriting', 'Circle of Fifths'],
    excerpt:
      'Berhenti menebak-nebak chord secara acak—gunakan pola I - ii - iii - IV - V - vi - vii° untuk memetakan harmoni lagu.',
    paragraphs: [
      'Salah satu pertanyaan yang paling sering muncul saat seseorang mulai menulis lagu atau mengulik lagu lewat pendengaran adalah: "Jika nada dasarnya G Major, chord apa saja yang terdengar nyambung dipakai bersama?"',
      'Jawabannya ada pada konsep Diatonic Chords. Dengan mengambil 7 nada dalam satu tangga nada mayor dan membangun triad dari tiap derajatnya, kualitas chord yang terbentuk selalu mengikuti satu pola baku: I (Major), ii (minor), iii (minor), IV (Major), V (Major), vi (minor), dan vii° (diminished).',
      'Mari terapkan pada kunci G Major (G - A - B - C - D - E - F#). Seketika Anda mendapatkan keluarga chord: G, Am, Bm, C, D, Em, dan F#dim. Pola ini berlaku universal di seluruh 12 kunci musik.',
    ],
    keyTakeaways: [
      'Pola diatonik mayor selalu tetap: I - ii - iii - IV - V - vi - vii°.',
      'Chord utama paling sering dipakai adalah I, IV, V (Major) dan vi (Relative Minor).',
      'Mengenal angka Romawi memudahkanmu melakukan transposisi ke nada dasar vokal mana pun.',
    ],
    relatedSlugs: [
      'memahami-triad-sebelum-menghafal-ratusan-chord',
      'membedakan-minor-pentatonic-dan-blues-scale',
    ],
  },
  {
    slug: 'panduan-latihan-15-menit-untuk-pemula',
    title: 'Rutinitas Latihan Gitar 15 Menit yang Efektif untuk Pelajar Sibuk',
    category: 'Practice & Technique',
    readTime: '4 menit baca',
    publishedLabel: 'Latest Article',
    featured: false,
    author: 'Devano Damian Herdy',
    tags: ['Guitar Practice', 'Metronome', 'Beginner'],
    excerpt:
      'Konsistensi singkat setiap hari jauh lebih berdampak pada memori otot jari dibanding latihan maraton seminggu sekali.',
    paragraphs: [
      'Sebagai pelajar, membagi waktu antara tugas sekolah dan latihan musik bisa menjadi tantangan. Kabar baiknya, otak dan otot jari belajar paling baik melalui repetisi harian yang terfokus selama 15 hingga 20 menit.',
      'Bagilah 15 menit tersebut menjadi tiga blok: 4 menit pemanasan kromatik (1-2-3-4) pada tempo lambat agar sinkronisasi tangan rapi; 5 menit latihan fokus (misalnya 1-Minute Chord Changes antara dua chord yang masih tersendat); dan 6 menit aplikasi langsung dengan metronome atau memetik lagu yang Anda sukai.',
      'Jangan lupa akhiri dengan mencatat progresmu. Ketika perubahan kecil dilakukan secara konsisten, transisi chord yang awalnya terasa kaku perlahan akan terasa alami.',
    ],
    keyTakeaways: [
      '15 menit setiap hari mengalahkan 2 jam latihan sekaligus di akhir pekan.',
      'Selalu sisipkan latihan bersama metronome untuk membangun stabilitas tempo.',
      'Utamakan bunyi bersih tanpa fret buzz di tempo pelan sebelum menaikkan BPM.',
    ],
    relatedSlugs: [
      'mengapa-jarak-senar-3-dan-2-berbeda',
      'catatan-persiapan-tampil-di-panggung-sekolah',
    ],
  },
  {
    slug: 'membedakan-minor-pentatonic-dan-blues-scale',
    title: 'Dari Minor Pentatonic ke Blues Scale: Kekuatan Satu Blue Note',
    category: 'Music Theory',
    readTime: '4 menit baca',
    publishedLabel: 'Latest Article',
    featured: false,
    author: 'Devano Damian Herdy',
    tags: ['Pentatonic', 'Blues Scale', 'Improvisation'],
    excerpt:
      'Bagaimana menambahkan satu nada kromatik (b5) dapat langsung mengubah karakter solo gitarmu menjadi jauh lebih soulful.',
    paragraphs: [
      'Minor Pentatonic (1 - b3 - 4 - 5 - b7) adalah jembatan tercepat menuju improvisasi gitar karena lima nadanya mudah dihafal dan hampir tidak pernah terdengar sumbang. Namun kadang pemain pemula merasa frasa pentatonic terdengar terlalu "kotak" atau repetitif.',
      'Solusi paling klasik adalah menyisipkan nada b5 (Blue Note) di antara nada ke-4 dan ke-5. Pada A Minor Pentatonic (A - C - D - E - G), nada tersebut adalah Eb. Hasilnya adalah A Blues Scale.',
      'Tip penting: perlakukan Blue Note sebagai nada jembatan (passing note) melalui slide cepat atau pull-off menuju D atau E agar ketegangannya terasa manis dan tepat sasaran.',
    ],
    keyTakeaways: [
      'Minor Pentatonic = 1 - b3 - 4 - 5 - b7; Blues Scale = 1 - b3 - 4 - b5 - 5 - b7.',
      'Gunakan Blue Note sebagai nada lewat atau aksen slide, bukan nada berhenti panjang.',
      'Padukan dengan vibrato ringan di nada Root untuk phrasing yang lebih hidup.',
    ],
    relatedSlugs: [
      'cara-memilih-chord-diatonik-yang-cocok',
      'memahami-triad-sebelum-menghafal-ratusan-chord',
    ],
  },
  {
    slug: 'catatan-persiapan-tampil-di-panggung-sekolah',
    title: 'Catatan Persiapan Sebelum Naik ke Panggung Pertunjukan Sekolah',
    category: 'Music Journey & Stage',
    readTime: '3 menit baca',
    publishedLabel: 'Journal Reflection',
    featured: false,
    author: 'Devano Damian Herdy',
    tags: ['Live Performance', 'Stage Mindset', 'Experience'],
    excerpt:
      'Refleksi singkat dari pengalaman panggung tentang menjaga ketenangan tempo, komunikasi musikal, dan persiapan teknis.',
    paragraphs: [
      'Tampil di atas panggung—seperti pengalaman di acara sekolah Spectashow Moklet ke-34 maupun Antareja Season 4—memberikan pelajaran yang tidak selalu ditemukan di ruang latihan pribadi. Di panggung, adrenalin naik dan suasana terasa jauh lebih cepat.',
      'Hal pertama yang paling membantu adalah memastikan gitar sudah disetem dengan teliti sebelum giliran tampil tiba, serta menjaga komunikasi mata dengan pemain lain agar tempo awal lagu tidak terburu-buru.',
      'Ketika kesalahan kecil terjadi di tengah lagu, jangan berhenti atau panik—teruskan alur ritmenya bersama tim. Penonton jauh lebih merasakan energi kebersamaan dan penghayatan musik daripada satu nada yang meleset.',
    ],
    keyTakeaways: [
      'Pastikan tuning gitar rapi sebelum soundcheck maupun naik panggung.',
      'Jaga tempo tenang di 4 bar pertama saat adrenalin sedang tinggi.',
      'Prioritaskan kekompakan ritme dan komunikasi antar pemain di panggung.',
    ],
    relatedSlugs: [
      'panduan-latihan-15-menit-untuk-pemula',
      'memahami-triad-sebelum-menghafal-ratusan-chord',
    ],
  },
]
